import * as T from 'three';

// A fibre-direction lobe per scene light, inside Three's shadowed lighting pass.
export function hairMaterial(map){
  const material=new T.MeshLambertMaterial({map,vertexColors:true,alphaTest:.27,side:T.DoubleSide});
  material.onBeforeCompile=shader=>{
    const direct=T.ShaderChunk.lights_lambert_pars_fragment.replace(
      'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );',
      `vec3 dpdx = dFdx(-vViewPosition), dpdy = dFdy(-vViewPosition);
       vec3 longitudinal = dpdy*dFdx(vMapUv.x)-dpdx*dFdy(vMapUv.x);
       float norm2 = dot(longitudinal,longitudinal);
       vec3 tangent = longitudinal * inversesqrt(max(norm2,1e-24));
       vec3 h = directLight.direction + geometryViewDir;
       h *= inversesqrt(max(dot(h,h),1e-8));
       float th = dot(tangent,h);
       float fibre = step(1e-21,norm2);
       float primary = pow(max(0.0,1.0-th*th),32.0);
       float shifted = th - .15*dot(geometryNormal,h);
       float secondary = pow(max(0.0,1.0-shifted*shifted),12.0);
       float back = max(0.0,-dot(geometryNormal,directLight.direction));
       reflectedLight.directDiffuse += (irradiance + directLight.color*.18*back*fibre)
         * BRDF_Lambert(material.diffuseColor);
       reflectedLight.directDiffuse += directLight.color*fibre*(.35+.65*dotNL)
         * (vec3(.056,.048,.042)*primary + .18*material.diffuseColor*secondary);`);
    shader.fragmentShader=shader.fragmentShader.replace('#include <lights_lambert_pars_fragment>',direct);
  };
  material.customProgramCacheKey=()=>'forma-fibre-lighting-v1';
  return material;
}
