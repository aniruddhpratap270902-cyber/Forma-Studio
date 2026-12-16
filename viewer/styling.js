import * as T from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const shades = {
  'Rosewood':'#995760', 'Dusty rose':'#bd727b', 'Peach nude':'#ca907e', 'Terracotta':'#ac604b',
  'Coral':'#de7769', 'Ruby':'#b92b48', 'Classic red':'#c33338', 'Berry':'#8e385c',
  'Plum':'#722f53', 'Cocoa':'#845347', 'Mauve':'#ac7089', 'Burgundy':'#78253a'
};
export const styling = {
  earrings:['Earrings','Pearl studs','Gold hoops','Emerald drops','Jhumkas','Double hoops','Pearl chandeliers','Crystal huggies','Ruby flowers'],
  nose:['Nose piercing','Gold nose stud','Crystal stud','Nostril hoop','Beaded nath','Double nostril hoop','Floral nose pin','Septum horseshoe'],
  helix:['Helix piercing','Silver helix hoop','Twin cuffs','Pearl helix stud','Crystal cluster','Beaded helix hoop'],
  eyebrow:['Eyebrow piercing','Silver curved bar','Ruby curved bar','Gold brow hoop','Crystal brow pair'],
  lipstick:['Lipstick',...Object.keys(shades)],
  necklace:['Necklace','Gold pendant','Pearl strand','Silver choker','Ruby collar','Layered gold','Emerald collar','Pearl lariat'],
  bindi:['Bindi','Kumkum dot','Maroon teardrop','Crystal bindi','Gold halo','Triple kumkum','Pearl crescent'],
  piercing:['Navel piercing','Silver barbell','Ruby barbell','Gold hoop','Captive bead ring','Twin gem drop','Pearl dangle','Crystal flower'],
  waistChain:['Belly chain','Fine gold','Silver beads','Double chain','Ruby stations','Pearl festoon','Triple gold'],
  bracelets:['Bracelets','Gold bangles','Pearl bracelet','Silver cuff','Crystal tennis bracelet','Emerald beads','Mixed bangles','Ruby stations'],
  anklets:['Anklets','Silver chain','Gold bells','Pearl anklet','Double anklet','Ruby bead chain','Crystal stations']
};

const finishes = {
  gold:[0xe4b15e,.91,.24],silver:[0xdde1e6,.94,.21],pearl:[0xffede1,.18,.21],
  emerald:[0x167959,.30,.14],ruby:[0xa22946,.32,.17],crystal:[0xe6f6fb,.38,.12],
  kumkum:[0xa42328,0,.8],maroon:[0x6b1f31,0,.62]
};
const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
const up=v(0,1,0), forward=v(0,0,1);
// Seam-split vertices of the packaged MakeHuman body: earlobes, glabella and navel.
const anchors={lobes:[13030,5828], forehead:236, navel:4670};

export function fitJewelry(avatar, selected={}) {
  if(!Object.keys(styling).some(key=>key!=='lipstick' && selected[key]))return;
  const body=avatar.bodySurface.mesh, attr=body.geometry.attributes;
  const skeleton=body.skeleton, parts=new Map(), group=new T.Group();
  const at=i=>v().fromBufferAttribute(attr.position,i);
  const bonePoint=name=>{
    const bone=skeleton.bones.findIndex(b=>b.name.endsWith(':'+name));
    return v().setFromMatrixPosition(skeleton.boneInverses[bone].clone().invert());
  };
  // Probe the fitted rest meshes, even when a user changes jewelry in a bent pose.
  const probeMat=new T.MeshBasicMaterial({side:T.DoubleSide});
  const skin=new T.Mesh(body.geometry,probeMat);
  const clothes=avatar.group.children.filter(m=>m.name.startsWith('clothes-')&&!m.userData.softPass)
    .map(m=>new T.Mesh(m.geometry,probeMat));
  const ray=new T.Raycaster();
  function add(geo,finish,support){
    const p=geo.attributes.position, indices=new Uint16Array(p.count*4), weights=new Float32Array(p.count*4);
    const point=v();
    for(let i=0;i<p.count;i++){
      let vertex=support;
      if(Array.isArray(support)){
        point.fromBufferAttribute(p,i);
        let nearest=Infinity;
        for(const s of support){
          const d=point.distanceToSquared(s.point);
          if(d<nearest){nearest=d;vertex=s.vertex;}
        }
      }
      for(let k=0;k<4;k++){
        indices[i*4+k]=attr.skinIndex.getComponent(vertex,k);
        weights[i*4+k]=attr.skinWeight.getComponent(vertex,k);
      }
    }
    if(typeof support==='number')geo.userData.anchor=support;

    geo.setAttribute('skinIndex',new T.Uint16BufferAttribute(indices,4));
    geo.setAttribute('skinWeight',new T.Float32BufferAttribute(weights,4));
    if(!parts.has(finish))parts.set(finish,[]);
    parts.get(finish).push(geo);
  }
  function bead(point,r,finish,support,scale=[1,1,1]){
    add(new T.SphereGeometry(r,16,12).scale(...scale).translate(...point.toArray()),finish,support);
  }
  function hoop(point,r,wire,finish,support,angle=0){
    add(new T.TorusGeometry(r,wire,8,40).rotateY(angle).translate(...point.toArray()),finish,support);
  }
  function tube(points,r,finish,support,closed=false){
    const curve=new T.CatmullRomCurve3(points,closed);
    add(new T.TubeGeometry(curve,closed?96:16,r,8,closed),finish,support);
    return curve;
  }
  function collar(center,axis,drop,finish,wire,{beads,spacing=.009,radius=.003,pendant,overClothes=false}={}){
    const right=v().crossVectors(axis,forward).normalize(),front=v().crossVectors(right,axis).normalize();
    const samples=[];
    for(let i=0;i<48;i++){
      const a=2*Math.PI*i/48, c=Math.cos(a);
      const dir=front.clone().multiplyScalar(c).addScaledVector(right,Math.sin(a));
      const origin=center.clone().addScaledVector(axis,-drop*Math.max(0,c)**2);
      ray.set(origin,dir);
      const hit=ray.intersectObject(skin,false)[0];
      if(!hit)continue;
      let dist=hit.distance;
      if(overClothes){
        const layer=ray.intersectObjects(clothes,false).find(h=>h.distance>=dist && h.distance<dist+.035);
        if(layer)dist=layer.distance;
      }
      const vertex=[hit.face.a,hit.face.b,hit.face.c].sort((a,b)=>at(a).distanceToSquared(hit.point)-at(b).distanceToSquared(hit.point))[0];
      samples.push({point:origin.addScaledVector(dir,dist+Math.max(wire,radius*(beads?1:0))+.0009),vertex});
    }
    if(samples.length<12)return;
    const curve=tube(samples.map(s=>s.point),wire,finish,samples,true);
    if(beads){
      const count=Math.max(8,Math.round(curve.getLength()/spacing));
      for(let i=0;i<count;i++)bead(curve.getPointAt(i/count),radius,beads,samples);
    }
    if(pendant){
      const {point,vertex}=samples[0];
      hoop(point.clone().add(v(0,-.003,.001)),.003,.00085,'gold',vertex);
      bead(point.clone().add(v(0,-.013,.003)),.007,'gold',vertex,[.88,1.5,.52]);
      bead(point.clone().add(v(0,-.013,.006)),.0055,'emerald',vertex,[.85,1.45,.4]);
    }
  }

  function flower(p,vertex,r,finish){
    bead(p,r*.55,'gold',vertex);
    for(let i=0;i<5;i++){
      const a=i*2*Math.PI/5;
      bead(p.clone().add(v(r*Math.cos(a),r*Math.sin(a),.0003)),r*.54,finish,vertex);
    }
  }
  function captive(p,vertex,r,finish,stone,angle){
    const center=p.clone().add(v(0,-r,0));
    hoop(center,r,.0009,finish,vertex,angle);
    bead(center.clone().add(v(0,-r,0)),.0018,stone,vertex);
  }
  function normalAt(vertex){
    return v().fromBufferAttribute(attr.normal,vertex).normalize();
  }
  // Place the wire through the attachment along the local skin normal.
  function fittedRing(p,vertex,r,wire,finish,stone){
    const outward=normalAt(vertex);
    const vertical=up.clone().addScaledVector(outward,-outward.y).normalize();
    const center=p.clone().addScaledVector(vertical,-r*.91).addScaledVector(outward,r*.41);
    const frame=new T.Matrix4().makeBasis(outward,vertical,v().crossVectors(outward,vertical));
    add(new T.TorusGeometry(r,wire,10,48).applyMatrix4(frame).translate(...center.toArray()),finish,vertex);
    if(stone)bead(center.clone().addScaledVector(vertical,-r),wire*2.2,stone,vertex);
  }
  function setStud(p,vertex,r,stone){
    const normal=normalAt(vertex);
    const orient=new T.Quaternion().setFromUnitVectors(forward,normal);
    const rim=new T.TorusGeometry(r*.86,r*.17,8,28).applyQuaternion(orient);
    add(rim.translate(...p.toArray()),'silver',vertex);
    const tip=p.clone().addScaledVector(normal,r*.28);
    const crown=new T.SphereGeometry(r,stone==='crystal'||stone==='ruby'?8:20,8)
      .scale(1,1,.72).applyQuaternion(orient);
    add(crown.translate(...tip.toArray()),stone,vertex);
  }
  function surfacePoint(vertex,offset){
    const n=normalAt(vertex),point=at(vertex).add(offset);
    ray.set(point.clone().addScaledVector(n,.015),n.clone().negate());
    const hit=ray.intersectObject(skin,false)[0];
    return hit && hit.distance<.03 ? hit.point : point;
  }
  // Stable surface landmarks on the studio topology follow the nose wing,
  // columella, upper ear rim and lateral brow through each identity sculpt.
  if(selected.nose){
    const choice=selected.nose,septum=choice==='Septum horseshoe';
    const vertex=septum?326:7645,p=at(vertex);

    if(septum){
      const center=p.clone().add(v(0,-.003,0));
      const arc=new T.TorusGeometry(.005,.0009,8,36,Math.PI*1.62).rotateZ(-.31*Math.PI);
      add(arc.translate(...center.toArray()),'silver',vertex);
      for(const a of [-.31*Math.PI,1.31*Math.PI])bead(center.clone().add(v(.005*Math.cos(a),.005*Math.sin(a),0)),.0016,'silver',vertex);
    }else if(choice==='Floral nose pin')flower(p,vertex,.002,'ruby');
    else if(choice.includes('stud'))setStud(p,vertex,.0023,choice==='Crystal stud'?'crystal':'gold');
    else {
      const r=choice==='Beaded nath' ? .012 : .005;
      fittedRing(p,vertex,r,.00075,'gold',choice==='Beaded nath'?'pearl':null);
      if(choice==='Double nostril hoop')fittedRing(surfacePoint(vertex,v(.002,0,-.002)),vertex,r,.00075,'gold');
      if(choice==='Beaded nath')for(const x of [-.004,.004])bead(p.clone().add(v(x,-2*r+.001,-x*.5)),.002,'ruby',vertex);
    }
  }
  if(selected.helix){
    const vertex=13180,p=at(vertex),choice=selected.helix;
    if(choice==='Pearl helix stud')bead(p,.003,'pearl',vertex);
    else if(choice==='Crystal cluster')flower(p,vertex,.002,'crystal');
    else {
      fittedRing(p,vertex,.0045,.00085,'silver',choice==='Beaded helix hoop'?'ruby':null);
      if(choice==='Twin cuffs')fittedRing(surfacePoint(vertex,v(0,-.009,.001)),vertex,.0045,.001,'gold');
    }
  }
  if(selected.eyebrow){
    const vertex=7331,p=at(vertex),choice=selected.eyebrow;
    if(choice==='Gold brow hoop')fittedRing(p,vertex,.004,.00085,'gold');
    else {
      const stone=choice==='Ruby curved bar'?'ruby':choice==='Crystal brow pair'?'crystal':'silver';
      for(const sign of [-1,1])setStud(surfacePoint(vertex,v(.0015*sign,.004+.0036*sign,0)),vertex,.0019,stone);
    }
  }
  if(selected.earrings)for(const [i,vertex] of anchors.lobes.entries()){
    const sign=i===0?1:-1, p=at(vertex).add(v(sign*.001,0,.001));
    switch(selected.earrings){
      case 'Pearl studs': bead(p,.0048,'pearl',vertex);break;
      case 'Gold hoops': hoop(p.clone().add(v(sign*.003,-.012,0)),.0125,.0016,'gold',vertex,sign*.75);break;
      case 'Emerald drops':
        bead(p,.0032,'gold',vertex);hoop(p.clone().add(v(0,-.007,0)),.004,.001,'gold',vertex);
        bead(p.clone().add(v(0,-.018,0)),.0065,'emerald',vertex,[.8,1.45,.7]);break;
      case 'Double hoops':
        for(const r of [.008,.013])hoop(p.clone().add(v(0,-r,0)),r,.0012,'gold',vertex,sign*.65);break;
      case 'Pearl chandeliers':
        hoop(p.clone().add(v(0,-.008,0)),.008,.001,'gold',vertex);
        for(const x of [-.006,0,.006])bead(p.clone().add(v(x,-.021+Math.abs(x),0)),.0034,'pearl',vertex);
        break;
      case 'Crystal huggies': captive(p,vertex,.005,'silver','crystal',sign*.7);break;
      case 'Ruby flowers': flower(p,vertex,.004,'ruby');break;
      case 'Jhumkas': {
        bead(p,.004,'ruby',vertex);
        const bell=p.clone().add(v(sign*.002,-.018,0));
        hoop(p.clone().add(v(0,-.007,0)),.0045,.001,'gold',vertex);
        add(new T.SphereGeometry(.009,24,12,0,Math.PI*2,0,Math.PI/2).translate(...bell.toArray()),'gold',vertex);
        for(let j=0;j<10;j++)bead(bell.clone().add(v(.0085*Math.cos(j*Math.PI/5),-.001,.0085*Math.sin(j*Math.PI/5))),.0022,'pearl',vertex);
        break;
      }
    }
  }
  const brow=anchors.forehead, browPoint=at(brow), browNormal=v().fromBufferAttribute(attr.normal,brow);
  if(selected.bindi){
    if(selected.bindi==='Gold halo')hoop(browPoint.clone().addScaledVector(browNormal,.001),.0048,.0009,'gold',brow);
    if(selected.bindi==='Triple kumkum')for(const dy of [.007,.012])bead(browPoint.clone().add(v(0,dy,0)),.0023,'kumkum',brow,[1,1,.5]);
    if(selected.bindi==='Pearl crescent')for(let j=-3;j<=3;j++)bead(browPoint.clone().add(v(j*.0017,-.006+.0004*j*j,.001)),.0012,'pearl',brow);
    const gem=selected.bindi==='Crystal bindi',drop=selected.bindi==='Maroon teardrop';
    const geo=drop?new T.LatheGeometry([new T.Vector2(0,-.0045),new T.Vector2(.0027,-.003),new T.Vector2(.0031,-.001),new T.Vector2(.0022,.0017),new T.Vector2(0,.006)],20)
      :new T.SphereGeometry(gem ? .0034 : .004,24,12);
    geo.scale(1,1,gem ? .43 : .18).applyQuaternion(new T.Quaternion().setFromUnitVectors(forward,browNormal));
    add(geo.translate(...browPoint.clone().addScaledVector(browNormal,.0006).toArray()),gem?'crystal':drop?'maroon':'kumkum',brow);
  }
  const navel=at(anchors.navel);
  if(selected.piercing){
    const p=surfacePoint(anchors.navel,v(0,.004,0));
    if(selected.piercing==='Gold hoop')fittedRing(p,anchors.navel,.006,.0012,'gold');
    else if(selected.piercing==='Captive bead ring')fittedRing(p,anchors.navel,.006,.001,'silver','ruby');
    else {
      const upper=surfacePoint(anchors.navel,v(0,.009,0)),lower=navel.clone();
      tube([upper,p.clone().addScaledVector(normalAt(anchors.navel),-.003),lower],.001,'silver',anchors.navel);
      setStud(upper,anchors.navel,.0024,'silver');setStud(lower,anchors.navel,.0043,selected.piercing==='Ruby barbell'?'ruby':'silver');
      if(selected.piercing==='Twin gem drop'||selected.piercing==='Pearl dangle'){
        hoop(lower.clone().add(v(0,-.006,0)),.0035,.0009,'gold',anchors.navel);
        bead(lower.clone().add(v(0,-.012,0)),.0037,selected.piercing==='Pearl dangle'?'pearl':'emerald',anchors.navel,[.85,1.2,.85]);
      }
      if(selected.piercing==='Crystal flower')flower(lower.clone().add(v(0,-.003,.003)),anchors.navel,.0028,'crystal');
    }
  }
  if(selected.necklace){
    const neck=bonePoint('Neck').add(v(0,.036,.008));
    const accent={'Ruby collar':'ruby','Emerald collar':'emerald','Pearl lariat':'pearl'}[selected.necklace];
    if(accent||selected.necklace==='Layered gold'){
      collar(neck,up,.053,'gold',.0012,{beads:accent,radius:.0032,spacing:.012,overClothes:true});
      if(['Layered gold','Pearl lariat'].includes(selected.necklace))collar(neck,up,.091,'gold',.0011,{pendant:true,overClothes:true});
    }else{
    const pendant=selected.necklace==='Gold pendant',pearls=selected.necklace==='Pearl strand';
    collar(bonePoint('Neck').add(v(0,.036,.008)),up,pendant ? .080 : pearls ? .052 : .016,
      pendant?'gold':'silver',pendant ? .0014 : pearls ? .0009 : .0023,{beads:pearls?'pearl':null,pendant,overClothes:true});
    }
  }
  if(selected.waistChain){
    const center=bonePoint('Spine');center.y=navel.y+.023;
    const silver=selected.waistChain==='Silver beads';
    collar(center,up,.021,silver?'silver':'gold',.0014,{beads:({'Ruby stations':'ruby','Pearl festoon':'pearl'})[selected.waistChain]??(silver?'silver':null),spacing:.018,radius:.0025});
    if(['Double chain','Pearl festoon','Triple gold'].includes(selected.waistChain))collar(center,up,.037,'gold',.0012);
    if(selected.waistChain==='Triple gold')collar(center,up,.055,'gold',.0011);
  }
  for(const side of ['Left','Right']){
    if(selected.bracelets){
      const hand=bonePoint(side+'Hand'),axis=bonePoint(side+'ForeArm').sub(hand).normalize();
      const center=hand.addScaledVector(axis,.018);
      const pearls=selected.bracelets==='Pearl bracelet',cuff=selected.bracelets==='Silver cuff';
      collar(center,axis,0,cuff?'silver':'gold',cuff ? .004 : .0018,{beads:({'Crystal tennis bracelet':'crystal','Emerald beads':'emerald','Ruby stations':'ruby'})[selected.bracelets]??(pearls?'pearl':null),spacing:selected.bracelets==='Ruby stations' ? .016 : .008,radius:.0038});
      if(selected.bracelets==='Mixed bangles')collar(center.clone().addScaledVector(axis,.008),axis,0,'silver',.003);
      if(selected.bracelets==='Gold bangles')collar(center.addScaledVector(axis,.007),axis,0,'gold',.0024);
    }
    if(selected.anklets){
      const pearl=selected.anklets==='Pearl anklet',bells=selected.anklets==='Gold bells';
      collar(bonePoint(side+'Foot').add(v(0,.034,0)),up,.004,bells?'gold':'silver',.0014,
        {beads:({'Ruby bead chain':'ruby','Crystal stations':'crystal'})[selected.anklets]??(pearl?'pearl':bells?'gold':null),spacing:pearl ? .009 : .022,radius:pearl ? .003 : .0037});
      if(selected.anklets==='Double anklet')collar(bonePoint(side+'Foot').add(v(0,.042,0)),up,.002,'gold',.0014);
    }
  }
  probeMat.dispose();
  for(const [finish,geos] of parts){
    const [color,metalness,roughness]=finishes[finish];
    const material=new T.MeshStandardMaterial({color,metalness,roughness,flatShading:['ruby','emerald','crystal'].includes(finish),side:T.DoubleSide});
    const geometry=mergeGeometries(geos);
    // Rigid facial ornaments translate with their attachment point as it morphs.

    // Generate a morph buffer only for finishes containing a moving anchor.

    const morphs=body.geometry.morphAttributes.position??[];

    if(morphs.some(m=>geos.some(g=>{

      const i=g.userData.anchor;

      return i!==undefined&&(m.getX(i)||m.getY(i)||m.getZ(i));

    }))){

      geometry.morphTargetsRelative=true;

      geometry.morphAttributes.position=morphs.map(m=>{

        const values=new Float32Array(geometry.attributes.position.count*3);

        let offset=0;

        for(const g of geos){

          const count=g.attributes.position.count,i=g.userData.anchor;

          if(i!==undefined){

            const x=m.getX(i),y=m.getY(i),z=m.getZ(i);

            for(let k=offset;k<offset+count*3;k+=3){values[k]=x;values[k+1]=y;values[k+2]=z;}

          }

          offset+=count*3;

        }

        return new T.BufferAttribute(values,3);

      });

    }

    for(const g of geos)g.dispose();
    const mesh=new T.SkinnedMesh(geometry,material);
    if(geometry.morphAttributes.position)mesh.morphTargetInfluences=body.morphTargetInfluences;

    mesh.bind(skeleton,body.bindMatrix);
    mesh.frustumCulled=false;mesh.castShadow=mesh.receiveShadow=true;
    mesh.raycast=()=>{};group.add(mesh);
  }
  group.name='Jewelry';avatar.group.add(group);
  return ()=>{group.removeFromParent();for(const mesh of group.children){mesh.geometry.dispose();mesh.material.dispose();}};
}
