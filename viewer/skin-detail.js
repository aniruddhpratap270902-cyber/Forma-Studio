import { MathUtils } from 'three';

// Sagittal landmarks from the pubis, across the perineum, to the gluteal cleft.
const centerline = [4347,4370,4372,6431,4374,4376,4267,4259,4250,4241,4232,4223,4215,4205];

// MakeHuman centerline landmarks. Re-evaluate them in shaped rest space so
// the detail stays in place across morphs, skin UV seams and skeletal poses.
export function pelvicCoordinates(positions, gender) {
  let distance=0;
  const path=centerline.map((vertex,i) => {
    const j=vertex*3, previous=centerline[Math.max(0,i-1)]*3;
    const y=positions[j+1], z=positions[j+2];
    distance+=Math.hypot(y-positions[previous+1],z-positions[previous+2]);
    return {y,z,distance};
  });
  const front=path[1], perineum=path[4], rear=path[7], bakedSpot=path[11];
  const span=Math.max(.035,perineum.distance-front.distance);
  return (x,y,z,detail)=>{
    const lateral=x/(span*.34);
    if(Math.abs(lateral)>3.8 || y<perineum.y-.06 || y>path.at(-1).y+.04){
      return detail.set(Math.sign(x)*5,4,4,0);
    }
    let best=Infinity, arc=0;
    for(let k=1;k<path.length;k++){
      const a=path[k-1], b=path[k], dy=b.y-a.y, dz=b.z-a.z;
      const t=MathUtils.clamp(((y-a.y)*dy+(z-a.z)*dz)/Math.max(1e-8,dy*dy+dz*dz),0,1);
      const error=(y-a.y-t*dy)**2+(z-a.z-t*dz)**2;
      if(error<best){best=error;arc=MathUtils.lerp(a.distance,b.distance,t);}
    }
    const frontArc=(arc-front.distance)/span, rearArc=(arc-rear.distance)/Math.max(.018,span*.31);
    const oldDistance=((arc-bakedSpot.distance)/.042)**2+(lateral/1.30)**2;
    const oldMask=Math.exp(-oldDistance)*Math.exp(-best/.0012);
    const outward=Math.abs(lateral)+Math.max(0,Math.sqrt(best)-.023)*83;
    return detail.set(Math.sign(x)*outward, gender<.5?frontArc:4, rearArc, oldMask);
  };
}

export function updatePelvicPose(target, limbs) {
  const left=limbs.LeftLeg, right=limbs.RightLeg;
  const angle=(leg,i,range)=>MathUtils.clamp((leg.angles[i]-leg.restAngles[i])/range,-.4,1);
  target.set(angle(left,1,40),angle(right,1,40),angle(left,0,90),angle(right,0,90));
}

export function applySkinDetail(shader,pelvicPose) {
  shader.uniforms.pelvicPose=pelvicPose;
  shader.vertexShader = `attribute vec4 skinDetailCoord;
attribute vec3 papillaCoord;
varying vec4 skinDetail;
varying vec3 papillaSurface;
` + shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    skinDetail = skinDetailCoord;
    papillaSurface = papillaCoord;`);
  shader.fragmentShader = `varying vec4 skinDetail;
varying vec3 papillaSurface;
uniform vec4 pelvicPose;
float formaFold(vec2 p) { return exp(-dot(p, p)); }
float formaSkinHash(vec3 p) {
  p = fract(p * 0.1031);
  p += dot(p, p.yzx + 33.33);
  return fract((p.x + p.y) * p.z);
}
` + shader.fragmentShader
    .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      // Pigmentation and fine folds over the modeled exterior contours.
      float hipPull = mix(pelvicPose.y, pelvicPose.x, smoothstep(-0.74, 0.74, skinDetail.x));
      float hipFlex = mix(pelvicPose.w, pelvicPose.z, smoothstep(-0.74, 0.74, skinDetail.x));
      float x = skinDetail.x;
      float s = skinDetail.y;
      float skinZone = (1.0 - smoothstep(1.2, 2.45, abs(x))) *
        max(1.0 - smoothstep(0.58, 1.17, abs(s - 0.49)),
            1.0 - smoothstep(0.83, 2.30, abs(skinDetail.z)));
      float fade = 1.0 - smoothstep(1.22, 1.76, abs(x));
      // Skin grain sampled in rest space follows the same points through pose
      // and morphs. Fade frequencies as they approach a pixel.
      vec3 grain = touchPoint * 2700.0;
      float grainAA = 1.0 - smoothstep(0.25, 1.08, length(fwidth(grain)));
      vec3 cell = floor(grain);
      float seed = formaSkinHash(cell);
      vec3 offset = fract(grain) - (0.37 + 0.25 * vec3(seed,fract(seed*9.5),fract(seed*5.7)));
      float pore = (1.0-smoothstep(0.08,0.30,length(offset))) * grainAA;
      diffuseColor.rgb *= 1.0 - 0.047 * pore;
      float relief = -0.000025 * pore;
      vec2 papilla = papillaSurface.xy;
      float radius = length(papilla);
      float papillaDetail = papillaSurface.z * (1.0 - smoothstep(0.015, 0.030, radius));
      vec2 ridge = papilla * 400.0;
      vec2 glandCell = floor(ridge);
      float fleck = formaSkinHash(vec3(glandCell, 0.8));
      vec2 bump = fract(ridge) - (0.24 + 0.52*vec2(fleck,fract(fleck*8.4)));
      float soft = 1.0 - smoothstep(0.33, 1.08, length(fwidth(ridge)));
      float glands = papillaDetail * soft * (1.0-smoothstep(0.08,0.28,length(bump))) *
        smoothstep(0.72,0.95,fleck) * smoothstep(0.007,0.012,radius);
      relief += 0.00014*glands;
      roughnessFactor = mix(roughnessFactor, 0.69 - 0.08*glands, papillaDetail*0.69);
      #ifdef USE_MAP
        vec2 uvDx = dFdx(vMapUv), uvDy = dFdy(vMapUv);
        if (papillaSurface.z > 0.01) {
          // The atlas includes a fixed painted tip and its shadow. Sample
          // adjacent skin and rebuild the pigment over the selected geometry.
          bool leftChart = vMapUv.x < 0.38;
          vec2 atlasCenter = vec2(leftChart ? 665.0 : 894.0, 613.0) / 2048.0;
          float side = leftChart ? -1.0 : 1.0;
          vec3 tone = 0.54 * textureGrad(map, atlasCenter + vec2(0.0, -0.032), uvDx, uvDy).rgb
                    + 0.46 * textureGrad(map, atlasCenter + vec2(0.032 * side, 0.004), uvDx, uvDy).rgb;
          float contour = radius + 0.0007 * sin(papilla.y * 380.0) * cos(papilla.x * 350.0);
          float pigment = 1.0 - smoothstep(0.016, 0.041, contour);
          vec3 livePigment = tone * diffuse * mix(vec3(1.0), vec3(0.50, 0.28, 0.26), pigment);
          float replace = papillaSurface.z * (1.0-smoothstep(0.041,0.060,radius));
          diffuseColor.rgb = mix(diffuseColor.rgb, livePigment, replace);
          diffuseColor.rgb *= 1.0 - 0.040*pore + 0.055*glands;
        }
        if (skinDetail.w > 0.005) {
          float backSide = vMapUv.x < 0.37 ? 1.0 : -1.0;
          vec3 neighbor = textureGrad(map, vMapUv + vec2(backSide * 0.036, 0.006), uvDx, uvDy).rgb * diffuse;
          diffuseColor.rgb = mix(diffuseColor.rgb, neighbor * vec3(0.98, 0.88, 0.84), smoothstep(0.08, 0.64, skinDetail.w));
        }
        if (fade > 0.0 && s > -0.31 && s < 1.34) {
          fade *= smoothstep(-0.31, -0.12, s) * (1.0 - smoothstep(1.14, 1.34, s));
          float contour = clamp(s, 0.0, 1.0) * PI;
          float side = abs(x + 0.025 * sin(s * 9.0));
          float inner = formaFold(vec2((side - 0.25 * sin(contour)) / 0.10, (s - 0.49) / 0.31));
          float vestibule = formaFold(vec2(x / 0.27, (s - 0.50) / 0.39));
          float urethra = formaFold(vec2((x + 0.015) / 0.047, (s - 0.41) / 0.034));
          float opening = formaFold(vec2(x / (0.145 + 0.011 * hipPull), (s - 0.74) / 0.117));
          relief += fade * (0.00025 * inner - 0.00032 * urethra);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.95, 0.54, 0.59), fade * (0.48 * inner + 0.60 * vestibule));
          diffuseColor.rgb *= 1.0 - fade * (0.24 * opening + 0.13 * urethra);
        }
        float rearY = skinDetail.z;
        if (abs(x) < 1.45 && abs(rearY) < 1.34) {
          vec2 crease = vec2(x, rearY * 1.16);
          float r = length(crease);
          float angle = atan(crease.y, crease.x + 0.00001);
          float rim = formaFold(vec2((r - 0.31) / 0.19, 0.0));
          float slit = formaFold(vec2(x / (0.142 + 0.012 * hipFlex), rearY / 0.218));
          float folds = 0.55 + 0.45 * cos(7.0 * angle + 0.5 * sin(3.0 * angle));
          float local = 1.0 - smoothstep(0.55, 1.24, r);
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.82, 0.65, 0.62), local * (0.55 * slit + 0.31 * rim));
          relief += local * 0.00035 * rim * folds;
        }
      #endif
      roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.74), skinZone);
      vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));
    `)
    .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      material.specularColor *= 1.0 - 0.59 * skinZone;
      material.specularColorBlended *= 1.0 - 0.59 * skinZone;
      material.specularF90 *= 1.0 - 0.62 * skinZone;
    `)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal = normalize(mix(normal, formaSkinNormal, 0.55 * papillaDetail));
      // Screen-space height derivatives, evaluated before the light loop.
      vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
      vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
      float det = dot(sx, r1) * faceDirection;
      vec3 gradient = sign(det) * (reliefGradient.x * r1 + reliefGradient.y * r2);
      if (dot(gradient, gradient) > 1e-20) {
        vec3 slope = gradient / max(abs(det), 1e-10);
        slope *= min(1.0, 0.48 / max(length(slope), 1e-8));
        normal = normalize(normal - slope);
        formaSkinNormal = normalize(formaSkinNormal - 0.40 * slope);
      }
    `);
}
