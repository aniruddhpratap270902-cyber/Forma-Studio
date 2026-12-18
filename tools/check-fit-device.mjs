import {readFile,writeFile,mkdir,access} from 'node:fs/promises';
import {build} from 'esbuild';
import {setTimeout as delay} from 'node:timers/promises';
import {cups,shapes} from '../viewer/bust-fit.js';
const [dir,mode='sample',port='19246']=process.argv.slice(2);
await mkdir(dir,{recursive:true});
// Only the debug session receives this camera harness. Never persist the test fits.
const inspect=mode==='tear-inspect-bundle';
const pelvisCapture=mode==='tear-pelvis-bundle';
const detailCapture=mode==='tear-detail-bundle'||pelvisCapture;
const release=mode==='tear-release-bundle'||detailCapture;
const tear=mode==='tear-bundle'||mode==='tear'||inspect||release;
const hook=`
${pelvisCapture?"import {applyLimb} from './limb-motion';":''}
window.fitAudit=async function(bustShape,cupLabel,size,outfit=0,nippleType,view='front'){
  if(!avatar||first||busy)return null;
  renderer.setAnimationLoop(null);
  const start=performance.now();
  ${tear?`lab.detach();
  for(const saved of lab.saved.values())saved.template?.dispose();
  lab.saved.clear();`:''}
  Object.assign(profile(),{bustShape,cupLabel,outfit});
  if(nippleType)profile().nippleType=nippleType;
  await update(true);
  if(el('status').textContent)throw Error(el('status').textContent);
  const h=avatar.metrics().height;
  ${tear?`
  ${inspect?`const body=avatar.bodySurface.mesh;
  window.inspectionSurface??=new T.MeshStandardMaterial({color:0x78abb8,roughness:.92});
  body.material=window.inspectionSurface;
  renderer.shadowMap.enabled=false;`:''}
  lab.attach(model+'/'+outfit,true);
  const session=lab.session,c=session.cloth;
  let id=-1,best=Infinity;
  for(let i=0;i<c.free.length;i++){
    const d=Math.hypot(c.pos[3*i]-.087,c.pos[3*i+1]-${pelvisCapture ? .48 : .699}*h,
      c.pos[3*i+2]-${pelvisCapture ? .14 : .31});
    if(c.free[i]&&d<best){best=d;id=i;}
  }
  const corner=c.faces.indexOf(id),weights=[0,0,0];weights[corner%3]=1;
  const pull=[c.pos[id*3]+.27,c.pos[id*3+1]-.17,c.pos[id*3+2]+.21];
  c.handles.set(1,{id,face:Math.floor(corner/3),weights,target:pull});
  for(let i=0;i<34;i++)c.step();
  for(let i=0;i<10;i++)c.step();
  if(!c.damage||!c.lips.length)throw Error('No split');
  c.handles.clear();
  ${release?`const highest=c.free.reduce((best,free,i)=>
    !free && (best<0 || c.pos[3*i+1]>c.pos[3*best+1]) ? i : best,-1);
  if(highest<0)throw Error('No retained shirt attachments');
  const shirt=c.panel[c.origin[highest]];
  for(let pulls=0;pulls<c.initialFree.length;pulls++){
    const pin=c.free.findIndex((free,i)=>!free && c.panel[c.origin[i]]===shirt);
    if(pin<0)break;
    const corner=c.faces.indexOf(pin),weights=[0,0,0];
    if(corner<0)throw Error('Missing shoulder face');
    weights[corner%3]=1;
    const start=Array.from(c.pos.subarray(3*pin,3*pin+3));
    c.handles.set(1,{id:pin,face:Math.floor(corner/3),weights,start,
      target:[start[0]+.25,start[1]-.1,start[2]+.40]});
    for(let i=0;i<30&&!c.free[pin];i++)c.step();
    c.handles.clear();
    if(!c.free[pin])throw Error('Shoulder pull did not release the shirt');
  }
  if(c.attached.some((attached,i)=>attached && c.panel[c.origin[i]]===shirt))
    throw Error('Shirt remains attached');
  for(let i=0;i<360;i++)c.step();
  const remaining=c.origin.filter(origin=>c.panel[origin]===shirt).length;
  const height=c.origin.reduce((sum,origin,i)=>c.panel[origin]===shirt?sum+c.pos[3*i+1]:sum,0);
  if(height/remaining>.10)throw Error('Released shirt did not fall');
  `:''}
  session.sync();
  ${inspect?'session.mesh.visible=false;':''}
  `:''}
  const shot=camera.clone();shot.aspect=${detailCapture?'16/9':'1'};shot.updateProjectionMatrix();
  const target=nippleType ? avatar.bodySurface.mesh.geometry.userData.papillaCenters[1].clone() :
    new T.Vector3(0,h*.69,.068);
  ${pelvisCapture?`
  const mesh=avatar.bodySurface.mesh;
  const detail=mesh.geometry.attributes.skinDetailCoord;
  const rear=view==='rear';
  let nearest=-1, nearestError=Infinity;
  for(let i=0;i<detail.count;i++){
    const error=Math.hypot(detail.getX(i),rear?detail.getZ(i):detail.getY(i)-.55);
    if(error<nearestError){nearestError=error;nearest=i;}
  }
  if(nearest<0||nearestError>.08)throw Error('Pelvic surface landmark unavailable');
  applyLimb(interaction.limbs.LeftLeg,[8,32,1,10]);
  applyLimb(interaction.limbs.RightLeg,[7,32,-1,10]);
  interaction.awake=true;interaction.tick(.016);avatar.group.updateMatrixWorld(true);
  mesh.getVertexPosition(nearest,target).applyMatrix4(mesh.matrixWorld);
  `:''}
  const fitted=performance.now();
  const views=${pelvisCapture?'[[rear ? Math.PI-.12 : .12,-.56]]':detailCapture?'[[.55,-.04]]':`nippleType ? [[0,0],[.65,0],[1.1,0],[.65,-.28]] :
    Array.from({length:8},(_,i)=>[i*Math.PI/4,0])`};
  if(!${detailCapture} && !nippleType && (cupLabel==='L'||${tear}))views.push([0,.42],[.8,.42],[0,-.38],[-.8,-.38]);
  const tileWidth=size,tileHeight=${detailCapture?'Math.round(size*9/16)':'size'};
  const columns=${detailCapture?'1':'4'}, rows=views.length/columns;
  renderer.setPixelRatio(1);renderer.setSize(tileWidth*columns,tileHeight*rows,false);
  renderer.setScissorTest(true);
  for(const [i,[yaw,pitch]] of views.entries()){
    const distance=${pelvisCapture?'.31':`nippleType ? ${detailCapture?'.32':'.19'} : ${tear?.68:.79}*h`};
    shot.position.setFromSphericalCoords(distance,Math.PI/2-pitch,yaw).add(target);
    const x=i%columns*tileWidth,y=(rows-1-Math.floor(i/columns))*tileHeight;
    renderer.setViewport(x,y,tileWidth,tileHeight);renderer.setScissor(x,y,tileWidth,tileHeight);
    shot.lookAt(target);renderer.render(scene,shot);
  }
  if(renderer.getContext().isContextLost())throw Error('Lost WebGL context');
  const image=renderer.domElement.toDataURL(${detailCapture?"'image/png'":"'image/jpeg'"},.92).split(',')[1];
  window.fitTimes=[fitted-start,performance.now()-fitted];
  return image;
};
`;
if(mode==='bundle'||mode==='tear-bundle'||inspect||release){
  const source=await readFile('viewer/studio.js','utf8');
  const js=(await build({stdin:{contents:source+hook,resolveDir:'viewer'},bundle:true,minify:true,target:'chrome100',write:false})).outputFiles[0].contents;
  await writeFile(dir+'/test.js',js);
  process.exit(0);
}
const pages=await (await fetch('http://127.0.0.1:'+port+'/json/list')).json();
const ws=new WebSocket(pages.find(p=>p.url==='https://studio.forma.invalid/index.html').webSocketDebuggerUrl);
await new Promise(resolve=>ws.onopen=resolve);
let seq=0;
const pending=new Map();
function send(method,params={}){
  return new Promise((resolve,reject)=>{
    pending.set(++seq,m=>m.error?reject(Error(m.error.message)):resolve(m.result));
    ws.send(JSON.stringify({id:seq,method,params}));
  });
}
async function evaluate(expression){
  const m=await send('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true});
  if(m.exceptionDetails)throw Error(JSON.stringify(m.exceptionDetails));
  return m.result.value;
}
ws.onmessage=e=>{
  const m=JSON.parse(e.data);
  if(pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}

};
try{

  await send('Page.reload',{ignoreCache:true});
  await delay(1800);
  for(let i=0;i<90;i++){
    if(await evaluate("!!window.fitAudit && !!document.querySelector('canvas') && document.getElementById('status')?.textContent===''"))break;
    if(i===89)throw Error(await evaluate("document.getElementById('status')?.textContent||'Harness unavailable'"));
    await delay(500);
  }

  await evaluate("navigator.wakeLock?.request('screen').then(s=>{window.auditLock=s}).catch(()=>{})");
  const combos=mode==='all'?Object.keys(shapes).flatMap(shape=>[...cups].reverse().map(cup=>[shape,cup,0])):[['Balanced','L',0],['Balanced','C',0],['Balanced','L',4]];
  for(const [shape,cup,outfit] of combos){
    const file=dir+'/'+shape+'-'+cup+'-'+outfit+'.jpg';
    if(await access(file).then(()=>true,()=>false))continue;
    let result;
    for(let n=0;n<30&&!result;n++){
      result=await evaluate('window.fitAudit('+JSON.stringify(shape)+','+JSON.stringify(cup)+','+(mode==='all'?160:300)+','+outfit+')');
      if(!result)await delay(400);
    }
    if(!result)throw Error('Render unavailable');
    await writeFile(file,Buffer.from(result,'base64'));console.log(new Date().toISOString(),file);
  }
}finally{
  await send('Page.reload');ws.close();
}
