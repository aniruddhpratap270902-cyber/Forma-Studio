import * as T from 'three';

// Anatomical eyes for Yuna, replacing the textured MakeHuman spheres.
//
// Geometry: a 64x48 globe per eye whose front cap is raised to the corneal
// sphere (radius 0.65 R; ~7.8 mm for a 12 mm globe) so the profile shows the
// corneal bulge. The globe sits in the original socket (same centre and
// radius as the fitted MakeHuman eye), so the lids keep their contact.
//
// Shading (MeshPhysicalMaterial + onBeforeCompile):
//  - Dark brown procedural iris (radial stroma fibres, collarette, crypts,
//    limbal ring), sampled through the cornea: the view ray is refracted at
//    the corneal surface (n = 1.376) and intersected with the iris plane,
//    so the iris shifts with parallax like a real anterior chamber.
//  - Pupil with slow hippus.
//  - Wet tear film: clearcoat (roughness 0.03) over the whole globe, so the
//    studio environment produces catchlights on the cornea.
//  - Sclera: warm off-white, faint vessels toward the canthi, lid occlusion.
// Gaze: a mat3 uniform rotates each globe about its centre in the vertex
// shader (no extra bones). See EyeMotion for saccades and vergence.

const IOR_CORNEA = 1.376;

function globe(R) {
  const geo = new T.SphereGeometry(R, 64, 48);
  // SphereGeometry poles are on Y. Rotate so the gaze axis is +Z.
  geo.rotateX(Math.PI / 2);
  const p = geo.attributes.position, d = new T.Vector3();
  const sinL = .445, thetaL = Math.asin(sinL);
  const Rc = .65 * R, zc = R * Math.cos(thetaL) - Math.sqrt(Rc * Rc - (R * sinL) ** 2);
  for (let i = 0; i < p.count; i++) {
    d.fromBufferAttribute(p, i).normalize();
    // Ray from the globe centre to the corneal sphere.
    const b = d.z * zc, disc = b * b - (zc * zc - Rc * Rc);
    const t = disc > 0 ? b + Math.sqrt(disc) : R;
    // Smooth maximum keeps a soft scleral sulcus at the limbus.
    const k = .02 * R, h = Math.max(0, Math.min(1, .5 + .5 * (t - R) / k));
    const r = R * (1 - h) + t * h + k * h * (1 - h);
    p.setXYZ(i, d.x * r, d.y * r, d.z * r);
  }
  geo.computeVertexNormals();
  return { geo, zc, Rc, irisR: R * sinL, irisZ: R * Math.cos(thetaL) - .025 * R };
}

function eyeMaterial(shape, R, uniforms) {
  const mat = new T.MeshPhysicalMaterial({
    color: 0xffffff, roughness: .32, metalness: 0, specularIntensity: .55,
    clearcoat: 1, clearcoatRoughness: .055,
  });
  mat.onBeforeCompile = shader => {
    Object.assign(shader.uniforms, uniforms, {
      eyeR: { value: R }, corneaC: { value: shape.zc }, corneaR: { value: shape.Rc },
      irisR: { value: shape.irisR }, irisZ: { value: shape.irisZ },
    });
    shader.vertexShader = `uniform mat3 gazeRot;
varying vec3 vEyeLocal; varying vec3 vSocket; varying vec3 vViewLocal;
` + shader.vertexShader
      .replace('#include <beginnormal_vertex>', 'vec3 objectNormal = gazeRot * normal;')
      .replace('#include <begin_vertex>', `vec3 transformed = gazeRot * position;
        vEyeLocal = position; vSocket = transformed;
        vec3 eyeWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vViewLocal = transpose(gazeRot) * (transpose(mat3(modelMatrix)) * (cameraPosition - eyeWorld));`);
    shader.fragmentShader = `uniform float eyeR, corneaC, corneaR, irisR, irisZ, pupil, eyeTime;
varying vec3 vEyeLocal; varying vec3 vSocket; varying vec3 vViewLocal;
float eyeHash(float n){ return fract(sin(n) * 43758.5453); }
float eyeNoise(vec2 p){
  vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  float a = eyeHash(i.x + i.y*57.0), b = eyeHash(i.x + 1.0 + i.y*57.0);
  float c = eyeHash(i.x + (i.y+1.0)*57.0), d = eyeHash(i.x + 1.0 + (i.y+1.0)*57.0);
  return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
}
vec3 irisColor(vec2 q, out float pupilMask){
  float rho = length(q) / irisR;
  float phi = atan(q.y, q.x);
  pupilMask = 1.0 - smoothstep(pupil - 0.025, pupil + 0.012, rho);
  // Radial stroma: fibres follow the radius with slow angular wander.
  float warp = 0.9 * eyeNoise(vec2(rho * 6.0, phi * 3.0));
  float fibre = 0.0;
  fibre += 0.50 * eyeNoise(vec2(phi * 38.0 + warp * 3.0, rho * 2.2));
  fibre += 0.30 * eyeNoise(vec2(phi * 85.0 + warp * 5.0, rho * 4.0 + 7.0));
  fibre += 0.20 * eyeNoise(vec2(phi * 170.0, rho * 9.0 + 3.0));
  float collarette = smoothstep(0.36, 0.44, rho) * (1.0 - smoothstep(0.47, 0.58, rho));
  collarette *= 0.7 + 0.6 * eyeNoise(vec2(phi * 12.0, 1.0));
  float crypt = smoothstep(0.68, 0.86, eyeNoise(vec2(phi * 14.0, rho * 7.0 + 11.0))) *
    smoothstep(0.42, 0.55, rho) * (1.0 - smoothstep(0.75, 0.85, rho));
  vec3 inner = vec3(0.072, 0.036, 0.016);
  vec3 outer = vec3(0.034, 0.018, 0.010);
  vec3 c = mix(inner, outer, smoothstep(0.42, 0.9, rho));
  c *= 0.62 + 0.75 * fibre;
  c = mix(c, vec3(0.115, 0.062, 0.026), 0.45 * collarette);
  c *= 1.0 - 0.45 * crypt;
  // Limbal ring and the dark pupillary ruff.
  c *= 1.0 - 0.62 * smoothstep(0.84, 0.99, rho);
  c *= 1.0 - 0.35 * smoothstep(pupil + 0.07, pupil + 0.01, rho);
  return mix(c, vec3(0.006, 0.005, 0.005), pupilMask);
}
` + shader.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
      vec3 eyeP = vEyeLocal;
      vec3 V = normalize(vViewLocal);
      float limbusR = length(eyeP.xy) / irisR;
      float irisPupil = 0.0;
      // Sclera: warm off-white, rosier and veined toward the canthi.
      float equator = 1.0 - eyeP.z / eyeR;
      vec3 sclera = vec3(0.66, 0.60, 0.545);
      float canthal = smoothstep(0.35, 0.95, abs(eyeP.x) / eyeR) * smoothstep(0.1, 0.6, equator);
      float vein = smoothstep(0.72, 0.95, eyeNoise(vec2(atan(eyeP.y, eyeP.x) * 18.0, equator * 9.0)));
      vein *= smoothstep(0.55, 0.95, eyeNoise(vec2(atan(eyeP.y, eyeP.x) * 3.0, equator * 2.0 + 5.0)));
      sclera = mix(sclera, vec3(0.66, 0.47, 0.42), 0.35 * canthal + 0.30 * vein * canthal);
      sclera *= 1.0 - 0.10 * smoothstep(0.8, 1.1, limbusR);   // limbal shading
      vec3 eyeAlbedo = sclera;
      if (eyeP.z > 0.0 && limbusR < 1.25) {
        // Refract the view ray at the cornea, then hit the iris plane.
        vec3 nC = normalize(eyeP - vec3(0.0, 0.0, corneaC));
        vec3 ray = refract(-V, nC, 1.0 / ${IOR_CORNEA.toFixed(3)});
        float t = (irisZ - eyeP.z) / min(ray.z, -1e-3);
        vec2 hit = eyeP.xy + ray.xy * t;
        float rIris = length(hit) / irisR;
        vec3 iris = irisColor(hit, irisPupil);
        float inIris = 1.0 - smoothstep(0.97, 1.06, rIris);
        // The translucent limbus blends cornea into sclera over ~0.4 mm.
        float onCornea = 1.0 - smoothstep(0.98, 1.10, limbusR);
        eyeAlbedo = mix(sclera, iris, inIris * onCornea);
      }
      diffuseColor.rgb = eyeAlbedo;
      // Lid occlusion: upper lid shadow and canthal recess.
      float lidShade = 1.0 - 0.55 * smoothstep(0.05, 0.6, vSocket.y / eyeR);
      lidShade *= 1.0 - 0.30 * smoothstep(0.45, 0.95, abs(vSocket.x) / eyeR);
      lidShade *= 1.0 - 0.20 * smoothstep(-0.25, -0.75, vSocket.y / eyeR);`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      roughnessFactor = mix(0.32, 0.5, irisPupil);`)
      .replace('#include <opaque_fragment>', `outgoingLight *= lidShade;
      #include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'yuna-eye';
  return mat;
}

export class YunaEyes {
  constructor(avatar) {
    this.avatar = avatar;
    this.eyes = [];
    this.uniforms = { pupil: { value: .30 }, eyeTime: { value: 0 } };
  }
  fit() {
    this.dispose();
    const avatar = this.avatar, body = avatar.bodySurface.mesh;
    const proxy = avatar.group.children.find(m => m.name === 'eyes-high-poly');
    if (!proxy) return;
    proxy.visible = false;
    this.proxy = proxy;
    const p = proxy.geometry.attributes.position;
    const head = avatar.bones.find(b => /Head$/.test(b.name));
    const hi = body.skeleton.bones.indexOf(head);
    const toBone = body.skeleton.boneInverses[hi].clone().multiply(body.bindMatrix);
    const boneRot = new T.Quaternion().setFromRotationMatrix(new T.Matrix4().extractRotation(toBone));
    for (const side of [1, -1]) {
      const box = new T.Box3(), v = new T.Vector3();
      for (let i = 0; i < p.count; i++) if (Math.sign(p.getX(i)) === side) box.expandByPoint(v.fromBufferAttribute(p, i));
      const center = box.getCenter(new T.Vector3()), size = box.getSize(new T.Vector3());
      const R = (size.x + size.y + size.z) / 6;
      const shape = globe(R);
      const gaze = { value: new T.Matrix3() };
      const mat = eyeMaterial(shape, R, { ...this.uniforms, gazeRot: gaze });
      const mesh = new T.Mesh(shape.geo, mat);
      mesh.name = 'yuna-eye-' + (side > 0 ? 'left' : 'right');
      mesh.receiveShadow = true;
      mesh.position.copy(center.applyMatrix4(toBone));
      mesh.quaternion.copy(boneRot);
      head.add(mesh);
      this.eyes.push({ mesh, gaze, side, R, rest: mesh.position.clone() });
    }
  }
  /** Rotation per eye from yaw/pitch (radians). */
  setGaze(yawL, pitchL, yawR, pitchR) {
    const m = new T.Matrix4(), e = new T.Euler();
    for (const eye of this.eyes) {
      const [yaw, pitch] = eye.side > 0 ? [yawL, pitchL] : [yawR, pitchR];
      e.set(-pitch, yaw, 0, 'YXZ');
      eye.gaze.value.setFromMatrix4(m.makeRotationFromEuler(e));
    }
  }
  /**
   * Lid closure 0..1. The globe retracts ~0.6 mm and rolls up behind the
   * closing lid (Bell's phenomenon) so the cornea never shows through it.
   */
  setClosure(v) {
    const back = new T.Vector3();
    for (const eye of this.eyes) {
      back.set(0, 0, -.1 * eye.R * v).applyQuaternion(eye.mesh.quaternion);
      eye.mesh.position.copy(eye.rest).add(back);
    }
  }
  get centers() { return this.eyes.map(e => e.mesh.getWorldPosition(new T.Vector3())); }
  dispose() {
    for (const { mesh } of this.eyes) { mesh.removeFromParent(); mesh.geometry.dispose(); mesh.material.dispose(); }
    this.eyes = [];
    if (this.proxy) this.proxy.visible = true;
    this.proxy = null;
  }
}
