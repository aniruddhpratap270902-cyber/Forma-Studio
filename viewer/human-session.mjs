import {ExerciseResponse} from './physiology.mjs';
import {ThermalBody,areaM2} from './thermal.mjs';

// One-second energy windows make thermal coupling independent of snapshot cadence.
export class HumanSession {
  exercise=new ExerciseResponse();
  thermal=new ThermalBody();
  roomC=25;
  activeSeconds=0;
  remainder=0;
  lastEnergy=0;
  lastWork=0;
  roomIntegral=0;

  advance(seconds) {
    this.activeSeconds+=seconds;
    while(seconds>0){
      const dt=Math.min(seconds,1-this.remainder);
      this.exercise.advance(dt);
      this.remainder+=dt;
      this.roomIntegral+=dt*this.roomC;
      seconds-=dt;
      if(this.remainder>=1){
        const energy=this.exercise.energyKcal*4184, work=this.exercise.workJoules;
        this.thermal.step(1,energy-this.lastEnergy,work-this.lastWork,this.roomIntegral);
        this.remainder=0;this.roomIntegral=0;
        this.lastEnergy=energy;this.lastWork=work;
      }
    }
  }

  snapshot() {
    const s=this.exercise.snapshot(),t=this.thermal;
    // Mean spontaneous blink timing from Casse et al. The cosine eases lid velocity.
    const interval=60/18.4;
    const phase=(this.activeSeconds+0.31)%interval;
    let closure=0;
    if(phase<.10)closure=.5-.5*Math.cos(Math.PI*phase/.10);
    else if(phase<.31)closure=.5+.5*Math.cos(Math.PI*(phase-.10)/.21);
    return {...s,closure,coreC:t.core,skinC:t.skin,bloodFlow:t.bloodFlow,
      sweatGramsPerHour:t.sweatRate*areaM2,evaporatedSweatGrams:t.sweatEvaporated,
      shiveringWatts:t.shivering*areaM2,heatWatts:s.heatWatts+t.shivering*areaM2,
      heatJoules:s.heatJoules+t.extraEnergyJ,energyKcal:s.energyKcal+t.extraEnergyJ/4184};
  }
}
