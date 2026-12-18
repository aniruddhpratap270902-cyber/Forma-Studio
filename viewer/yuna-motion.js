import * as T from 'three';

// Idle facial life for Yuna. Every channel is small and slow on purpose.
//
// Blinks: inter-blink intervals are log-normal (median ~3.6 s, 1.4-10 s),
//   closing ~90 ms, opening ~170 ms, 12% double blinks; large gaze shifts
//   often carry a blink (gaze-evoked blinking).
// Gaze: fixations alternate between the viewer's eyes and mouth (0.6-2.6 s),
//   with occasional brief look-aways. Saccade duration follows the main
//   sequence (~21 ms + 2.2 ms/deg). Fixational microsaccades (0.1-0.4 deg)
//   and drift keep the eyes from looking frozen. Both eyes converge on one
//   point (vergence). The upper lid follows vertical gaze.
// Face: band-limited noise drives a relaxed resting smile, inner-brow and
//   lip tone, slight jaw relaxation and rare swallows/lip presses.
// Breath: 13-15 breaths/min, ~0.45 L tidal volume, inhale 40% of the cycle.

const rad = T.MathUtils.degToRad, clamp = T.MathUtils.clamp, smooth = T.MathUtils.smoothstep;

function logNormal(median, sigma) {
  const u = 1 - Math.random(), v = Math.random();
  return median * Math.exp(sigma * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v));
}
// Smooth 1D value noise for slow channels.
function noise1(seed) {
  const h = n => { const s = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453; return s - Math.floor(s); };
  return t => { const i = Math.floor(t), f = t - i, w = f * f * (3 - 2 * f); return h(i) * (1 - w) + h(i + 1) * w; };
}

export class FaceLife {
  constructor(avatar, eyes) {
    this.avatar = avatar;
    this.eyes = eyes;
    this.t = 0;
    this.nextBlink = 1.2;
    this.blinkStart = -1;
    this.doubleBlink = false;
    this.gaze = { yaw: 0, pitch: 0 };          // current (deg), relative to target
    this.from = { yaw: 0, pitch: 0 };
    this.to = { yaw: 0, pitch: 0 };
    this.saccadeStart = -1; this.saccadeDur = 0;
    this.nextFixation = .8; this.nextMicro = .4; this.lookAwayUntil = 0;
    this.noise = Array.from({ length: 8 }, (_, i) => noise1(i + 1));
    this.breath = 0;
    this.lastWrite = -1;
    this.target = new T.Vector3();
    this.values = {};
  }
  set(name, w) {
    // Units pinned by a validation capture keep their pinned weight.
    if (this.pinned && name in this.pinned) w = this.pinned[name];
    if (Math.abs((this.values[name] ?? -1) - w) < .002) return false;
    this.values[name] = w;
    this.avatar.setExpression(name, w);
    return true;
  }
  saccade(yaw, pitch) {
    const amp = Math.hypot(yaw - this.gaze.yaw, pitch - this.gaze.pitch);
    this.from = { ...this.gaze };
    this.to = { yaw, pitch };
    this.saccadeStart = this.t;
    this.saccadeDur = .021 + .0022 * amp;
    if (amp > 6 && Math.random() < .55 && this.blinkStart < 0) this.nextBlink = this.t;
  }
  /**
   * Advance by dt. `camera` is the viewer. `ownMouth` is false while a chosen
   * expression or a touch reaction controls the mouth and brows.
   * Returns {changed, breath}.
   */
  tick(dt, camera, ownMouth) {
    this.t += dt;
    const t = this.t;
    let changed = false;
    // ------------------------------------------------------------ blinks
    // `hold` (validation captures): steady gaze at the viewer, no blinks.
    if (this.hold) { this.nextBlink = t + 1; this.nextFixation = this.nextMicro = t + 1; this.gaze = { yaw: 0, pitch: 0 }; this.saccadeStart = -1; }
    if (this.blinkStart < 0 && t >= this.nextBlink) this.blinkStart = t;
    let lid = 0;
    if (this.blinkStart >= 0) {
      const b = t - this.blinkStart;
      lid = b < .09 ? smooth(b, 0, .09) : b < .12 ? 1 : 1 - smooth(b, .12, .29);
      if (b > .29) {
        this.blinkStart = -1;
        if (!this.doubleBlink && Math.random() < .12) { this.doubleBlink = true; this.nextBlink = t + .12; }
        else { this.doubleBlink = false; this.nextBlink = t + clamp(logNormal(3.6, .55), 1.4, 10); }
      }
    }
    // ------------------------------------------------------------- gaze
    if (t >= this.nextFixation) {
      if (t > this.lookAwayUntil && Math.random() < .09) {
        const a = Math.random() * Math.PI * 2, r = 4 + 6 * Math.random();
        this.saccade(r * Math.cos(a), .6 * r * Math.sin(a) - 1.5);
        this.lookAwayUntil = t + .8 + 1.4 * Math.random();
        this.nextFixation = this.lookAwayUntil;
      } else {
        // Viewer's left eye, right eye or mouth, at a typical 0.6-1 m distance.
        const pick = Math.random();
        const [yaw, pitch] = pick < .38 ? [-1.8, 0] : pick < .76 ? [1.8, 0] : [0, -4.2];
        this.saccade(yaw + .4 * (Math.random() - .5), pitch + .4 * (Math.random() - .5));
        this.nextFixation = t + .6 + 2 * Math.random();
      }
      this.nextMicro = t + .3 + .6 * Math.random();
    } else if (t >= this.nextMicro && this.saccadeStart < 0) {
      const a = Math.random() * Math.PI * 2, r = .1 + .3 * Math.random();
      this.saccade(this.to.yaw + r * Math.cos(a), this.to.pitch + r * Math.sin(a));
      this.nextMicro = t + .5 + .8 * Math.random();
    }
    if (this.saccadeStart >= 0) {
      const s = clamp((t - this.saccadeStart) / this.saccadeDur, 0, 1);
      const e = s * s * (3 - 2 * s);
      this.gaze.yaw = this.from.yaw + (this.to.yaw - this.from.yaw) * e;
      this.gaze.pitch = this.from.pitch + (this.to.pitch - this.from.pitch) * e;
      if (s >= 1) this.saccadeStart = -1;
    }
    // Slow ocular drift.
    const drift = .12;
    const yawDeg = this.gaze.yaw + drift * (this.noise[0](t * .7) - .5);
    const shut = smooth(Math.max(lid, this.pinned?.['eye-left-closure'] ?? 0), .3, 1);
    const pitchDeg = this.gaze.pitch + drift * (this.noise[1](t * .7) - .5) + 16 * shut;
    if (this.eyes?.eyes.length) {
      // Vergence on the viewer, offset by the fixation angles.
      camera.getWorldPosition(this.target);
      const angles = this.eyes.eyes.map(({ mesh }) => {
        const local = mesh.worldToLocal(this.target.clone());
        return [Math.atan2(local.x, local.z), Math.atan2(local.y, Math.hypot(local.x, local.z))];
      });
      const lim = (v, a) => clamp(v, -rad(a), rad(a));
      const [l, r] = this.eyes.eyes[0].side > 0 ? angles : [angles[1], angles[0]];
      const key = [l[0], l[1], r[0], r[1]].map(v => v.toFixed(4)).join() + yawDeg.toFixed(3) + pitchDeg.toFixed(3);
      if (key !== this.gazeKey) {
        this.gazeKey = key;
        this.eyes.setGaze(lim(l[0] + rad(yawDeg), 28), lim(l[1] + rad(pitchDeg), 18 + 14 * shut),
          lim(r[0] + rad(yawDeg), 28), lim(r[1] + rad(pitchDeg), 18 + 14 * shut));
        changed = true;
      }
      this.pitch = (l[1] + r[1]) / 2 + rad(pitchDeg);
    }
    // Upper lid follows vertical gaze (lid lag ~ 0.4 per unit of pitch).
    const follow = clamp(-((this.pitch ?? 0) - rad(16 * shut)) / rad(28), 0, .45);
    const closure = Math.max(lid, follow, this.pinned?.['eye-left-closure'] ?? 0);
    if (this.eyes?.eyes.length && Math.abs((this.lastClosure ?? -1) - closure) > .002) {
      this.lastClosure = closure;
      this.eyes.setClosure(smooth(closure, .4, 1));
      changed = true;
    }
    changed = this.set('eye-left-closure', closure) | changed;
    changed = this.set('eye-right-closure', closure) | changed;
    // ----------------------------------------------------------- breath
    const rate = 14 / 60 + .01 * (this.noise[2](t * .05) - .5);
    this.breathPhase = ((this.breathPhase ?? 0) + dt * rate) % 1;
    const ph = this.breathPhase;
    const inhale = ph < .4 ? smooth(ph, 0, .4) : 1 - smooth(ph, .4, 1);
    this.breath = .45 * inhale;
    // ------------------------------------------------------------- face
    if (ownMouth) {
      const n = this.noise;
      changed = this.set('mouth-corner-puller', .10 + .05 * n[3](t * .11)) | changed;
      changed = this.set('eyebrows-left-inner-up', .05 * n[4](t * .09)) | changed;
      changed = this.set('eyebrows-right-inner-up', .045 * n[4](t * .09 + .3)) | changed;
      changed = this.set('mouth-open', .018 * n[6](t * .13)) | changed;
      // Occasional lip press (swallow) lasting ~0.6 s.
      if (!this.press && Math.random() < dt / 25) this.press = t;
      const pr = this.press ? t - this.press : 1;
      if (pr >= .6) this.press = 0;
      changed = this.set('mouth-compression', this.press ? .22 * Math.sin(Math.PI * pr / .6) : 0) | changed;
    }
    return { changed: !!changed, breath: this.breath };
  }
  /** Clear the channels this controller owns. */
  reset() {
    for (const name of Object.keys(this.values)) this.avatar.setExpression(name, 0);
    this.values = {};
  }
}
