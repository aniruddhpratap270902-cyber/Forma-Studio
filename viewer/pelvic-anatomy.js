import {CatmullRomCurve3, MathUtils, Vector3} from 'three';

const centerline = [4347,4370,4372,6431,4374,4376,4267,4259,4250,4241,4232,4223,4215,4205];
const steps=4;
export const vestibuleLandmarks = {hood:.16,meatus:.42,introitus:.72};

// Develop a local chart along the curved surface of the pelvis. Arc length
// preserves the anatomical ordering as the body is reshaped.
export function pelvicCoordinates(positions, gender) {
  const curve=new CatmullRomCurve3(centerline.map(id=>
    new Vector3(0,positions[id*3+1],positions[id*3+2])));
  let distance=0;
  const points=curve.getPoints((centerline.length-1)*steps);
  const path=points.map(({y,z},i)=>{
    distance+=i?points[i].distanceTo(points[i-1]):0;
    return {y,z,distance};
  });
  const front=path[steps], perineum=path[4*steps], rear=path[7*steps], bakedSpot=path[11*steps];
  const span=Math.max(.035,perineum.distance-front.distance);
  return (x,y,z,detail)=>{
    const lateral=x/(span*.34);
    if(Math.abs(lateral)>3.8 || y<perineum.y-.06 || y>path.at(-1).y+.04){
      return detail.set(Math.sign(x)*5,4,4,0);
    }
    let best=Infinity, arc=0;
    for(let k=1;k<path.length;k++){
      const a=path[k-1], b=path[k], dy=b.y-a.y, dz=b.z-a.z;
      const t=MathUtils.clamp(((y-a.y)*dy+(z-a.z)*dz)/Math.max(1e-9,dy*dy+dz*dz),0,1);
      const error=(y-a.y-t*dy)**2+(z-a.z-t*dz)**2;
      if(error<best){best=error;arc=MathUtils.lerp(a.distance,b.distance,t);}
    }
    const frontArc=(arc-front.distance)/span;
    const rearArc=(arc-rear.distance)/Math.max(.018,span*.31);
    const oldDistance=((arc-bakedSpot.distance)/.042)**2+(lateral/1.30)**2;
    const oldMask=Math.exp(-oldDistance-best/.0012);
    const outward=Math.abs(lateral)+Math.max(0,Math.sqrt(best)-.023)*83;
    return detail.set(Math.sign(x)*outward, gender<.5?frontArc:4, rearArc, oldMask);
  };
}

const smooth=MathUtils.smoothstep;
const bell=(x,y)=>Math.exp(-(x*x+y*y));

// A continuous closed exterior, including the surfaces that turn into each
// shallow recess. The collision mesh follows the same folds as the skin.
export function pelvicRelief({x,y:s,z}) {
  const t=MathUtils.clamp(s,0,1);
  const arch=Math.sin(Math.PI*t);
  const taper=smooth(s,-.28,.03)*(1-smooth(s,.95,1.23));
  const side=Math.abs(x+.018*Math.sin(s*6.4));
  const majora=bell((side-.56*arch)/.27,(s-.48)/.43);
  const innerWidth=.11+.035*arch;
  const ruffle=(.016*Math.sin(27*s+1.6*Math.sign(x))+.013*Math.sin(14*s))*arch;
  const minora=bell((side-(.10+.18*arch+ruffle))/innerWidth,(s-.50)/.35);
  const hood=bell((side-.07)/.19,(s-vestibuleLandmarks.hood)/.103);
  const glans=bell(x/.084,(s-.24)/.061);
  const vestibule=bell(x/(.23+.06*arch),(s-.53)/.30);
  const meatus=bell(x/.058,(s-vestibuleLandmarks.meatus)/.047);
  const opening=bell(x/.148,(s-vestibuleLandmarks.introitus)/.124);
  const front=(1-smooth(side,.94,1.52))*taper*
    (.0044*majora+.0040*minora+.0023*hood+.00085*glans-
      .0023*vestibule-.0012*meatus-.0052*opening);

  const r=Math.hypot(x,z*1.16), angle=Math.atan2(z*1.16,x);
  const slit=bell((x-.018*Math.sin(5*z))/.117,z/.256);
  const verge=bell((r-.251)/.151,0);
  const pleat=(.62+.38*Math.cos(8*angle+.52*Math.sin(3*angle)+2.3*r))**2;
  const fold=verge*pleat*(1-smooth(r,.59,.96));
  const rear=(1-smooth(r,.65,1.22))*(.00075*verge+.00125*fold-.0048*slit);
  return front+rear;
}
