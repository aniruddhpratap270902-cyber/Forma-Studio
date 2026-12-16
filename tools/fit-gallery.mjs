import {writeFile,readFile} from 'node:fs/promises';
import {cups,shapes} from '../viewer/bust-fit.js';
const root=process.argv[2]??'build/final-device';
const embedded=process.argv.includes('--embed');
const names=Object.keys(shapes);
const data={};
if(embedded){
  for(const shape of names)for(const cup of cups){
    const key=shape+'-'+cup+'-0.jpg';
    data[key]='data:image/jpeg;base64,'+(await readFile(root+'/'+key)).toString('base64');
  }
}
const html=`<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Forma Studio · Fit comparison</title>
<style>
*{box-sizing:border-box}body{margin:0;background:#f6f4ee;color:#233c31;font:15px system-ui}
main{max-width:1400px;margin:auto;padding:24px}h1{font:36px Georgia;margin:12px 0}small{font-size:11px;letter-spacing:2px;font-weight:700}
p{color:#526458;line-height:1.55}select,button{font:inherit;color:inherit;background:white;border:1px solid #bfcac0;border-radius:8px;padding:9px 12px}
button{cursor:pointer}label{display:grid;gap:6px}section{display:grid;grid-template-columns:1fr 1fr;gap:18px}article{min-width:0}
header{display:flex;align-items:end;gap:10px;margin:12px 0;flex-wrap:wrap}
img{width:100%;display:block;border-radius:8px}canvas{width:100%;display:block;background:black}
#angle{display:flex;gap:6px;flex-wrap:wrap}button[aria-pressed=true]{background:#294a3a;color:white}
@media(max-width:760px){section{grid-template-columns:1fr}main{padding:14px}}
</style>
<main><small>FORMA STUDIO &nbsp; / &nbsp; TECNO KL4h</small>
<h1>Fit comparison</h1><p>Everyday shirt · 11 shapes · 18 UK cup labels · 198 fits. These are device renders on the same avatar. Cup labels describe relative changes on this model.</p>
<div id="angle"></div><section></section>
<p>Each sheet starts at the front and turns 45° per frame. The second row starts at the back. L includes a third row with two views from above and two from below. The camera and clothing stay fixed between fits. Images are small so they can be compared across the full range.</p></main>
<script>
const names=${JSON.stringify(names)},cups=${JSON.stringify(cups)},data=${JSON.stringify(data)};
let angle=-1;
const views=['All views','Front','45°','90°','135°','Back','225°','270°','315°'];
const panels=[];
for(const initial of ['C','L']){
 const panel=document.createElement('article'),header=document.createElement('header');
 document.querySelector('section').append(panel);panel.append(header);
 function select(title,values,selected){
  const label=document.createElement('label'),s=document.createElement('select');
  label.append(title,s);header.append(label);
  for(const v of values)s.add(new Option(v,v));
  s.value=selected;s.onchange=load;return s;
 }
 const shape=select('Breast shape',names,names[0]),cup=select('Cup',cups,initial);
 const image=new Image(),canvas=document.createElement('canvas');
 panel.append(image,canvas);
 function show(){
  canvas.style.display=angle<0?'none':'block';image.style.display=angle<0?'block':'none';
  if(angle<0||!image.naturalWidth)return;
  const n=image.naturalWidth/4;canvas.width=canvas.height=n;
  canvas.getContext('2d').drawImage(image,angle%4*n,Math.floor(angle/4)*n,n,n,0,0,n,n);
 }
 function load(){
  const key=shape.value+'-'+cup.value+'-0.jpg';
  image.alt=shape.value+' '+cup.value;image.src=data[key]||key;
 }
 panels.push(show);image.onload=show;load();show();
}
for(const [i,name] of views.entries()){
 const b=document.createElement('button');b.textContent=name;
 b.setAttribute('aria-pressed',i===0);
 b.onclick=()=>{angle=i-1;for(const el of b.parentElement.children)el.setAttribute('aria-pressed',el===b);panels.forEach(show=>show())};
 document.getElementById('angle').append(b);
}
</script></html>`;
await writeFile(root+'/comparison.html',html);
