import { Color, ShaderChunk } from 'three';

// The pore normal drives surface reflections. Diffuse light uses a smoother
// normal and a wider red lobe to approximate shallow scattering in skin.
const skinLights = ShaderChunk.lights_physical_pars_fragment.replace(
  'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );',
  `float smoothNL = dot( formaSkinNormal, directLight.direction );
  float poreNL = dot( geometryNormal, directLight.direction );
  // Yuna: shorter blue/green mean free path, longer red one (dermal scatter).
  vec3 skinNL = mix( vec3( smoothNL ), vec3( poreNL ), mix( vec3( 0.12, 0.30, 0.51 ), vec3( 0.08, 0.26, 0.46 ), formaYuna ) );
  vec3 wrap = mix( vec3( 0.37, 0.18, 0.08 ), vec3( 0.46, 0.22, 0.10 ), formaYuna );
  vec3 wrapped = pow( clamp( ( skinNL + wrap ) / ( 1.0 + wrap ), 0.0, 1.0 ), 1.0 + wrap );
  wrapped *= ( 2.0 + wrap ) / ( 2.0 * ( 1.0 + wrap ) );
  reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseContribution );
  // Forward transmission through thin tissue (ears, alae, eyelids).
  float back = clamp( dot( -formaSkinNormal, directLight.direction ) * 0.6 + 0.4, 0.0, 1.0 );
  reflectedLight.directDiffuse += formaThin * back * back * vec3( 1.0, 0.36, 0.22 ) * directLight.color * BRDF_Lambert( material.diffuseContribution ) * 0.85;`
);

// All three skins share the same rotated MakeHuman face chart. Work in
// reference texels so expressions, skinning and lower texture LODs stay aligned.
const complexion = `
  #ifdef USE_MAP
  if (yunaSkin < 0.5) {
    // Keep microtexture from the underlying albedo, with a softer
    // peach undertone continuous over the face, ears, neck and body.
    if(softIvory>0.5){
      vec3 base=diffuseColor.rgb;
      diffuseColor.rgb=mix(base,vec3(1.,.61,.446),.51);
    }
    vec2 face = vMapUv.yx * 2048.0 - vec2(1058.,1716.);
    vec2 grainUv = vMapUv * 11.84;
    face.x = abs(face.x);
    if (face.x < 245. && abs(face.y) < 240.) {
      float cheek = formaSpot(face, vec2(116.,77.), vec2(70.,51.));
      float orbit = formaSpot(face, vec2(78.,-4.), vec2(57.,32.));
      float lowerLid = formaSpot(face, vec2(74.,22.), vec2(43.,12.));
      float nose = formaSpot(face, vec2(0.,75.), vec2(38.,33.));
      float lip = formaSpot(face, vec2(0.,148.), vec2(46.,21.));
      float crease = formaSpot(face, vec2(0.,144.), vec2(45.,4.));
      float hairline = formaSpot(face, vec2(0.,-152.), vec2(168.,45.));
      float temple = formaSpot(face, vec2(173.,-18.), vec2(49.,115.));
      vec3 tint = vec3(1.) - vec3(.06,.22,.18)*(cheek + .6*nose)
        - vec3(.16,.24,.27)*orbit - vec3(.08,.11,.08)*lowerLid
        - vec3(.12,.46,.39)*lip - vec3(.32)*crease
        - vec3(.26,.32,.35)*(hairline + temple);
      // Sample the existing pore map in UV space, fading detail at distance.
      #ifdef USE_NORMALMAP
        float grain = texture2D(normalMap, grainUv).r - .5;
        tint += grain * vec3(.19,.28,.24) * formaSpot(face, vec2(0.,30.), vec2(175.,160.));
      #endif
      if(softIvory>0.5){
        float flush=formaSpot(face,vec2(117.,57.),vec2(57.,38.));
        float mouth=formaSpot(face,vec2(0.,148.),vec2(47.,23.));
        vec3 ivoryTint=vec3(1.)-vec3(.01,.19,.11)*flush
          -vec3(.15,.26,.23)*orbit-vec3(.03,.09,.07)*nose
          -vec3(.13,.14,.13)*(hairline+temple);
        diffuseColor.rgb*=ivoryTint;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.59,.061,.081),smoothstep(.18,.72,mouth)*.92);
        diffuseColor.rgb*=1.-.52*crease;
        float liner=formaSpot(face,vec2(78.,-6.),vec2(42.,9.));
        diffuseColor.rgb*=1.-.58*liner;
      }else{
        diffuseColor.rgb *= max(tint, vec3(.22));
      }
    }
  }
  #endif
`;

export function applySkinLighting(shader,softIvory={value:0},yunaSkin={value:0},yunaDetail={value:null},hairTint={value:new Color(0)}) {
  Object.assign(shader.uniforms,{softIvory,yunaSkin,yunaDetail,hairTint});
  shader.fragmentShader='uniform float softIvory;\nuniform float yunaSkin;\nuniform sampler2D yunaDetail;\nuniform vec3 hairTint;\nvarying float vHairCover;\n'+shader.fragmentShader;
  // Scalp under a fitted groom (hair.js scalpCover); zero everywhere else.
  shader.vertexShader='attribute float hairCover;\nvarying float vHairCover;\n'+
    shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHairCover = hairCover;');
  // Yuna's authored detail map: roughness, meso relief and tissue thickness.
  shader.fragmentShader=shader.fragmentShader
    .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
      vec4 yunaD = vec4(.62,.5,1.,1.);
      #ifdef USE_MAP
        if (yunaSkin > 0.5) yunaD = texture2D(yunaDetail, vMapUv);
      #endif
      roughnessFactor = mix(roughnessFactor, yunaD.r, yunaSkin);
      formaYuna = yunaSkin;
      formaThin = yunaSkin * (1.0 - yunaD.b);`)
    .replace('vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));',`
      #ifdef USE_MAP
        float texelFootprint = length(fwidth(vMapUv * 2048.0));
        relief += yunaSkin * (yunaD.g - 0.5) * 0.00032 * (1.0 - smoothstep(1.5, 4.0, texelFootprint));
      #endif
      vec2 reliefGradient = vec2(dFdx(relief), dFdy(relief));`);
  shader.fragmentShader = shader.fragmentShader
    .replace('void main() {', `float formaSpot(vec2 p, vec2 center, vec2 size) {
      vec2 d = (p-center)/size;
      return exp(-dot(d,d)) * (1.-smoothstep(205.,239.,max(p.x,abs(p.y))));
    }
    void main() {`)
    .replace('#include <map_fragment>', '#include <map_fragment>\n' + complexion +
      'diffuseColor.rgb = mix(diffuseColor.rgb, hairTint, 0.88 * vHairCover);\n')
    .replace('#include <lights_physical_pars_fragment>', 'vec3 formaSkinNormal;\nfloat formaYuna = 0.0;\nfloat formaThin = 0.0;\n' + skinLights)
    .replace('#include <opaque_fragment>', `if(softIvory>0.5){
      // A soft diffuse fill keeps the shadowed cheek and neck connected.
      outgoingLight+=.095*diffuseColor.rgb;
    }
    #include <opaque_fragment>`)
    .replace('#include <normal_fragment_maps>', 'formaSkinNormal = nonPerturbedNormal;\n#include <normal_fragment_maps>');
}

export function applyEyeLighting(shader) {
  shader.fragmentShader = shader.fragmentShader
    .replace('#include <color_fragment>', `#include <color_fragment>
      #ifdef USE_MAP
        // Iris centers in the packaged MakeHuman eye atlas, with V increasing down.
        vec2 irisCenter = vMapUv.x < 0.5 ? vec2( 0.292, 0.704 ) : vec2( 0.707, 0.295 );
        vec2 eyeOffset = vMapUv - irisCenter;
        float iris = 1.0 - smoothstep( 0.105, 0.119, length( eyeOffset ) );
        diffuseColor.rgb *= mix( vec3( .72, .68, .65 ), vec3( .47, .40, .33 ), iris );
      #endif`)
    .replace('#include <opaque_fragment>', `#ifdef USE_MAP
        float lidOcclusion = 0.46 * ( 1.0 - smoothstep( -0.090, 0.038, eyeOffset.y ) );
        outgoingLight *= 1.0 - lidOcclusion;
        // A small, soft window reflection on the curved cornea.
        vec3 reflected = reflect(-normalize(vViewPosition), normal);
        float glint = smoothstep(.985, .999, dot(reflected, normalize(vec3(.46,.56,.72))));
        outgoingLight += vec3(.95,.96,1.) * glint * iris * (1.-lidOcclusion);
      #endif
      #include <opaque_fragment>`);
}
