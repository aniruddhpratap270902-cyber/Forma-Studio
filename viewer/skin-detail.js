import { MathUtils } from 'three';

import {vestibuleLandmarks} from './pelvic-anatomy';

export function updatePelvicPose(target, limbs) {
  const left=limbs.LeftLeg, right=limbs.RightLeg;
  const angle=(leg,i,range)=>MathUtils.clamp((leg.angles[i]-leg.restAngles[i])/range,-.4,1);
  target.set(angle(left,1,40),angle(right,1,40),angle(left,0,90),angle(right,0,90));
}

export function applySkinDetail(shader,pelvicPose,yunaSkin={value:0}) {
  shader.uniforms.pelvicPose=pelvicPose;
  shader.uniforms.yunaPores=yunaSkin;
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
uniform float yunaPores;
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
      vec3 pelvicFootprint = fwidth(skinDetail.xyz);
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
      // Yuna: sparse pores of varied size instead of one per grain cell.
      float poreSize = 0.6 + 0.8 * fract(seed * 3.1);
      pore = mix(pore, (1.0-smoothstep(0.05*poreSize,0.22*poreSize,length(offset))) * grainAA
        * step(0.55, fract(seed * 13.7)), yunaPores);
      diffuseColor.rgb *= 1.0 - 0.047 * pore;
      float relief = -0.000025 * pore;
      vec2 papilla = papillaSurface.xy;
      float radius = length(papilla);
      float papillaDetail = papillaSurface.z * (1.0 - smoothstep(0.022, 0.036, radius));
      float areolaLighting = papillaSurface.z * (1.0-smoothstep(0.041,0.080,radius));
      vec2 ridge = papilla * 400.0;
      vec2 glandCell = floor(ridge);
      float fleck = formaSkinHash(vec3(glandCell, 0.8));
      vec2 bump = fract(ridge) - (0.24 + 0.52*vec2(fleck,fract(fleck*8.4)));
      float soft = 1.0 - smoothstep(0.33, 1.08, length(fwidth(ridge)));
      float glandRadius = mix(0.19,0.34,fract(fleck*17.2));
      float glands = papillaDetail * soft * (1.0-smoothstep(0.05,glandRadius,length(bump))) *
        smoothstep(0.71,0.96,fleck) * smoothstep(0.008,0.014,radius);
      float angle = atan(papilla.y, papilla.x + 0.000001);
      float fineFold = cos(15.0*angle + 0.7*sin(5.0*angle) + 510.0*radius);
      float foldAA = 1.0-smoothstep(0.0002,0.0012,length(fwidth(papilla)));
      float rimFold = papillaSurface.z * foldAA * fineFold *
        smoothstep(0.0015,0.0035,radius) * (1.0-smoothstep(0.006,0.011,radius));
      relief += 0.00013*glands + 0.000012*rimFold;
      roughnessFactor = mix(roughnessFactor,max(roughnessFactor,0.77),areolaLighting*0.72);
      roughnessFactor = mix(roughnessFactor, 0.72 - 0.09*glands, papillaDetail*0.48);
      #ifdef USE_MAP
        vec2 uvDx = dFdx(vMapUv), uvDy = dFdy(vMapUv);
        if (papillaSurface.z > 0.0) {
          // The atlas includes a fixed painted tip and its shadow. Sample
          // adjacent skin and rebuild the pigment over the selected geometry.
          // Select by anatomical side. The old UV-coordinate threshold
          // could cross the pigment mask and switch samples mid-breast.
          bool leftChart = touchPoint.x < 0.0;
          vec2 atlasCenter = vec2(leftChart ? 665.0 : 894.0, 613.0) / 2048.0;
          float side = leftChart ? -1.0 : 1.0;
          vec3 tone = 0.54 * textureGrad(map, atlasCenter + vec2(0.0, -0.032), uvDx, uvDy).rgb
                    + 0.46 * textureGrad(map, atlasCenter + vec2(0.032 * side, 0.004), uvDx, uvDy).rgb;
          float contour = length(papilla*vec2(1.0,1.10)) +
            0.0012 * sin(papilla.y*270.0) * cos(papilla.x*203.0);
          float variation = 0.045*sin(papilla.y*295.0+0.6*cos(papilla.x*341.0)) +
            0.027*sin(papilla.x*698.0-papilla.y*362.0)*soft;
          float pigment = (1.0-smoothstep(0.013,0.033,contour)) * (0.92 + variation);
          float central = 1.0-smoothstep(0.003,0.011,radius);
          vec3 color = mix(vec3(1.0),vec3(0.52,0.34,0.34),pigment);
          vec3 livePigment = tone * diffuse * color * (1.0 - 0.12*central + 0.035*rimFold);
          float replace = papillaSurface.z * (1.0-smoothstep(0.044,0.075,radius));
          diffuseColor.rgb = mix(diffuseColor.rgb, livePigment, replace);
          diffuseColor.rgb *= 1.0 - 0.040*pore + 0.055*glands;
        }
        if (skinDetail.w > 0.0) {
          // Both UV islands receive the same reconstruction through the
          // gluteal cleft, so no seam appears when the body is posed.
          vec3 surrounding = 0.5 * (textureGrad(map, vec2(.178,.495),uvDx,uvDy).rgb +
            textureGrad(map,vec2(.583,.495),uvDx,uvDy).rgb) * diffuse;
          float restore = smoothstep(.05,.72,skinDetail.w);
          diffuseColor.rgb = mix(diffuseColor.rgb,surrounding * vec3(.98,.93,.89),restore*.90);
        }
        if (fade > 0.0 && s > -0.31 && s < 1.34) {
          fade *= smoothstep(-0.31, -0.12, s) * (1.0 - smoothstep(1.14, 1.34, s));
          float contour = clamp(s, 0.0, 1.0) * PI;
          float side = abs(x + 0.018 * sin(s * 6.4));
          float inner = formaFold(vec2((side-(.10+.18*sin(contour)))/.14,(s-.50)/.35));
          float vestibule = formaFold(vec2(x/.29,(s-.53)/.33));
          float hood = formaFold(vec2(x/.17,(s-${vestibuleLandmarks.hood})/.11));
          float urethra = formaFold(vec2(x/.055,(s-${vestibuleLandmarks.meatus})/.040));
          float opening = formaFold(vec2(x/(.148+.017*hipPull),(s-${vestibuleLandmarks.introitus})/.128));
          float foldAA = 1.0-smoothstep(.014,.057,length(pelvicFootprint.xy));
          float striae = cos(147.0*s+8.0*x+0.95*sin(28.0*s));
          relief += fade * foldAA * (.000073 * inner * striae + .000044 * hood * cos(22.0*x));
          // Replace baked hair only through the inner folds and vestibule.
          // Keep the original atlas on the mons and outer skin.
          float uncovered = (1.0-smoothstep(.36,.72,side)) *
            smoothstep(-.055,.14,s) * (1.0-smoothstep(.93,1.15,s));
          if (uncovered > 0.0) {
            vec3 bareSkin = 0.5 * (textureGrad(map,vec2(.315,.603),uvDx,uvDy).rgb +
              textureGrad(map,vec2(.445,.603),uvDx,uvDy).rgb) * diffuse;
            diffuseColor.rgb = mix(diffuseColor.rgb,bareSkin,uncovered);
          }
          float pigment = clamp(fade*(.43*inner+.47*vestibule+.12*hood),0.0,.84);
          diffuseColor.rgb *= mix(vec3(1.0),vec3(.89,.64,.63),pigment);
          diffuseColor.rgb *= 1.0 - fade*(.35*opening+.23*urethra-.022*foldAA*inner*striae);
          roughnessFactor = mix(roughnessFactor,.66,fade*vestibule*.34);
        }
        float rearY = skinDetail.z;
        if (abs(x) < 1.46 && abs(rearY) < 1.46) {
          vec2 crease = vec2(x,rearY*1.16);
          float r = length(crease);
          float angle = atan(crease.y, crease.x + 0.00001);
          float verge = formaFold(vec2((r-.251)/.19,0.0));
          float slit = formaFold(vec2((x-.018*sin(5.0*rearY))/(.117+.012*hipFlex),rearY/.256));
          float radial = cos(16.0*angle+.9*sin(5.0*angle)+3.8*r);
          float foldAA = 1.0-smoothstep(.022,.093,length(pelvicFootprint.xz));
          float local = 1.0-smoothstep(.53,1.36,r);
          diffuseColor.rgb *= mix(vec3(1.0),vec3(.78,.64,.60),local * (.39*verge+.24*slit));
          diffuseColor.rgb *= 1.0-local*(.37*slit-.021*foldAA*radial*verge);
          relief += local * .000059 * verge * radial * foldAA * smoothstep(.11,.18,r);
        }
      #endif
      roughnessFactor = mix(roughnessFactor, max(roughnessFactor, 0.74), skinZone);
      vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));
    `)
    .replace('#include <lights_physical_fragment>', `#include <lights_physical_fragment>
      float specularBlend = max(0.59 * skinZone, 0.44 * areolaLighting);
      material.specularColor *= 1.0 - specularBlend;
      material.specularColorBlended *= 1.0 - specularBlend;
      material.specularF90 *= 1.0 - max(0.62 * skinZone, 0.38 * areolaLighting);
    `)
    .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      normal = normalize(mix(normal, formaSkinNormal, 0.35 * areolaLighting + 0.20 * papillaDetail));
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
