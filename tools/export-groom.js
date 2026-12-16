import fs from 'node:fs/promises';
import { createHash } from 'node:crypto';
import * as T from 'three';
import { HumanAvatar, loadHumanPackage } from '../viewer/vendor/human/runtime';
import { fitHair } from '../viewer/hair';
import { hairStyles } from '../viewer/hair-catalog';

// Export the same guides the viewer fits. Curve points are in body bind-space metres.
const args=process.argv.slice(2);const filename=args.pop(),style=args.join(' ');
if(!(Object.hasOwn(hairStyles,style)||style==='--scalp-uv')||!filename)throw Error('Supply a catalogue style name and an output JSON filename.');
const pkg=await loadHumanPackage('app/src/main/assets/human',{
  fetch:async url=>Uint8Array.from(await fs.readFile(url)).buffer,loadTexture:async()=>new T.Texture()
});
const avatar=new HumanAvatar(pkg);
if(style==='--scalp-uv'){
  await avatar.setConfig({});
  const surface=avatar.bodySurface, attributes=surface.mesh.geometry.attributes;
  const joint=Array.from({length:attributes.position.count},(_,i)=>attributes.skinIndex.getX(i));
  await fs.writeFile(filename,JSON.stringify({p:[...attributes.position.array],uv:[...attributes.uv.array],
    tri:[...surface.indices],joint,bones:avatar.bones.map(b=>b.name)}));
  avatar.dispose();
}else{
await avatar.setConfig({gender:0,hair:null});
const topology=avatar.bodySurface.indices;
const curves=[];
const groom=fitHair(avatar,hairStyles[style],'#4e362c',({centers,unit,center,binding,pin,free,widths})=>{
  curves.push({points:centers.map(p=>p.clone().multiplyScalar(unit).add(center).toArray()),
    halfWidths:widths,free,pinnedFraction:pin,root:binding?{vertices:binding.indices,weights:binding.weights}:null});
});
const topologyHash=createHash('sha256').update(Buffer.from(new Uint32Array(topology).buffer)).digest('hex');
await fs.writeFile(filename,JSON.stringify({version:1,style,units:'metres',topologyHash,curves}));
groom?.dispose();avatar.dispose();
console.log(curves.length+' curves exported');
}
