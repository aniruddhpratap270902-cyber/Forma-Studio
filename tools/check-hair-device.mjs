import {writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
const [port,serial]=process.argv.slice(2);
const [page]=await (await fetch('http://localhost:'+port+'/json/list')).json();
const ws=new WebSocket(page.webSocketDebuggerUrl), pending=new Map();
await new Promise(resolve=>ws.onopen=resolve);
let seq=0;
ws.onmessage=e=>{const m=JSON.parse(e.data);if(pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}};
async function evaluate(expression){
  const msg=await new Promise(resolve=>{
    pending.set(++seq,resolve);
    ws.send(JSON.stringify({id:seq,method:'Runtime.evaluate',params:{expression,returnByValue:true,awaitPromise:true}}));
  });
  if(msg.error||msg.result.exceptionDetails)throw Error(JSON.stringify(msg));
  return msg.result.result.value;
}
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
const adb=process.env.LOCALAPPDATA+'/Android/Sdk/platform-tools/adb.exe';
for(let retry=0;retry<120;retry++){
  if(await evaluate("!!document.querySelector('canvas') && document.getElementById('status')?.textContent==='' && document.visibilityState==='visible'"))break;
  if(retry===119)throw Error('Viewer did not become ready and visible');
  await delay(500);
}
await evaluate("document.querySelector('[data-tab=hair]').click()");
const selected=await evaluate("options.querySelector('select').value");
const select=name=>evaluate("(()=>{const s=options.querySelector('select');s.value="+JSON.stringify(name)+";s.dispatchEvent(new Event('change'))})()");
try{
  await evaluate("if(document.getElementById('focus').textContent.includes('Close-up'))document.getElementById('focus').click()");
  for(const name of ['French bob','Straight hair','Tight curls','High ponytail','Gajra bun']){
    await select(name);await delay(850);
    const status=await evaluate("document.getElementById('status').textContent");
    if(status)throw Error(status);
    await writeFile('validation/hair/device-'+name+'.png',execFileSync(adb,['-s',serial,'exec-out','screencap','-p'],{maxBuffer:10000000}));
  }
  for(const name of ['French bob','Gajra bun']){
    await select(name);
    const timing=await evaluate(`(async()=>{
      const spin=document.getElementById('spin'),times=[];
      if(spin.getAttribute('aria-pressed')!=='true')spin.click();
      let prev=performance.now();
      for(let i=0;i<180;i++){
        const now=await new Promise(requestAnimationFrame);
        if(i>=80)times.push(now-prev);
        prev=now;
      }
      spin.click();times.sort((a,b)=>a-b);
      return {samples:times.length,median:times[50],p95:times[95]};
    })()`);
    console.log(name,'turntable WebView rAF milliseconds',timing);
  }
const names=await evaluate("Array.from(options.querySelector('select').options,o=>o.value)");
const run=async name=>{
  await select(name);
  await evaluate("new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>requestAnimationFrame(r))))");
};
await run('French bob');
await evaluate(`(()=>{
 const gl=document.querySelector('canvas').getContext('webgl2');
 window.restoreHairAudit=[];
 window.hairAudit={Buffer:0,Texture:0,Program:0,VertexArray:0};
 for(const kind of Object.keys(hairAudit)){
   for(const [prefix,n] of [['create',1],['delete',-1]]){
     const key=prefix+kind,original=gl[key];
     restoreHairAudit.push(()=>{gl[key]=original});
     gl[key]=function(...args){const result=original.apply(this,args);hairAudit[kind]+=n;return result};
   }
 }
 return true;
})()`);
  for(let i=0;i<100;i++){
    const name=names[i%names.length];
    await run(name);
    if(i%20===19)console.log(i+1,'selections');
  }
  await evaluate(`(()=>{for(const name of ['Straight hair','High ponytail','Straight hair','French bob']){
    const s=options.querySelector('select');s.value=name;s.dispatchEvent(new Event('change'));
  }})()`);
  await delay(1000);
  console.log('Selected style after rapid switching',await evaluate("[options.querySelector('select').value,document.getElementById('status').textContent,hairAudit]"));


  await evaluate('restoreHairAudit.forEach(restore=>restore())');
} finally{await select(selected);ws.close();}
