import { ShaderChunk } from 'three';

// The pore normal drives surface reflections. Diffuse light uses a smoother
// normal and a wider red lobe to approximate shallow scattering in skin.
const skinLights = ShaderChunk.lights_physical_pars_fragment.replace(
  'reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );',
  `float smoothNL = dot( formaSkinNormal, directLight.direction );
  float poreNL = dot( geometryNormal, directLight.direction );
  vec3 skinNL = mix( vec3( smoothNL ), vec3( poreNL ), vec3( 0.12, 0.30, 0.51 ) );
  vec3 wrap = vec3( 0.37, 0.18, 0.08 );
  vec3 wrapped = pow( clamp( ( skinNL + wrap ) / ( 1.0 + wrap ), 0.0, 1.0 ), 1.0 + wrap );
  wrapped *= ( 2.0 + wrap ) / ( 2.0 * ( 1.0 + wrap ) );
  reflectedLight.directDiffuse += wrapped * directLight.color * BRDF_Lambert( material.diffuseContribution );`
);

// All three skins share the same rotated MakeHuman face chart. Work in
// reference texels so expressions, skinning and lower texture LODs stay aligned.
const complexion = `
  #ifdef USE_MAP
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
      diffuseColor.rgb *= max(tint, vec3(.22));
    }
  #endif
`;

export function applySkinLighting(shader) {
  shader.fragmentShader = shader.fragmentShader
    .replace('void main() {', `float formaSpot(vec2 p, vec2 center, vec2 size) {
      vec2 d = (p-center)/size;
      return exp(-dot(d,d)) * (1.-smoothstep(205.,239.,max(p.x,abs(p.y))));
    }
    void main() {`)
    .replace('#include <map_fragment>', '#include <map_fragment>\n' + complexion)
    .replace('#include <lights_physical_pars_fragment>', 'vec3 formaSkinNormal;\n' + skinLights)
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
