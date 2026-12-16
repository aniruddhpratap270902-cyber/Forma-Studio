// Rattley et al., tables 1–4, premenopausal reference cohort.
// Each row is breaths/min, L/breath, beats/min, kcal/min, external W, fat g/min and carbohydrate g/min. Resting HR from Pulse.
export const workloads = {
  rest: [16.7, 0.7, 72, 1.7, 0, 0.10, 0.22],
  moderate: [24.4, 1.2, 103, 5.6, 37, 0.24, 0.83],
  vigorous: [27.5, 1.6, 127, 7.8, 80, 0.25, 1.37],
  high: [32.8, 1.9, 150, 10.4, 118, 0.13, 2.43],
};

export class ExerciseResponse {
  target = workloads.rest;
  rates = [...workloads.rest];
  breaths = 0;
  beats = 0;
  energyKcal = 0;
  workJoules = 0;
  fatGrams = 0;
  carbohydrateGrams = 0;

  setWorkload(key) {
    if (!Object.hasOwn(workloads, key)) throw new RangeError('Unknown workload');
    this.target = workloads[key];
  }

  advance(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) throw new RangeError('Invalid duration');
    // Exact solution and integral of a first-order transition under constant input.
    const tau = 30;
    const approach = -Math.expm1(-seconds / tau);
    const integrals = this.target.map((target, i) => {
      const delta = this.rates[i] - target;
      this.rates[i] -= delta * approach;
      return (target * seconds + delta * tau * approach) / 60;
    });
    this.breaths += integrals[0];
    this.beats += integrals[2];
    this.energyKcal += integrals[3];
    this.workJoules += integrals[4] * 60;
    this.fatGrams += integrals[5];
    this.carbohydrateGrams += integrals[6];
  }

  snapshot() {
    const [frequency, tidalLitres, heartRate, kcalPerMinute] = this.rates;
    const phase = this.breaths % 1;
    return {frequency, tidalLitres, heartRate, kcalPerMinute, energyKcal:this.energyKcal,
      beats:this.beats, workJoules:this.workJoules,
      heatJoules:this.energyKcal*4184-this.workJoules,
      fatGrams:this.fatGrams, carbohydrateGrams:this.carbohydrateGrams,
      heatWatts:kcalPerMinute*4184/60-this.rates[4], ventilation:frequency * tidalLitres,
      inspiredLitres:tidalLitres * Math.sin(Math.PI * phase) ** 2};
  }
}
