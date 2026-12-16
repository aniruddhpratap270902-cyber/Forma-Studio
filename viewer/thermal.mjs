// Standing, clothed branch adapted from pythermalcomfort two_nodes_gagge.
// Copyright (c) 2019 Federico Tartarini. See assets/licenses/pythermalcomfort.txt.
export const areaM2 = 1.8258;
const saturationTorr = c => Math.exp(18.6686 - 4030.183 / (c + 235));
const positive = v => Math.max(0,v);

export class ThermalBody {
  core = 36.8;
  skin = 33.7;
  skinFraction = 0.1;
  bloodFlow = 6.3;
  shivering = 0;
  evaporation;
  sweatEvaporated = 0;
  sweatRate = 0;
  extraEnergyJ = 0;

  // Reference adult mass 70 kg, 0.5 clo, 50% RH, air 0.1 m/s, sea level.
  // Radiation and air temperatures match. Inputs are total watts.
  step(seconds, metabolicW, externalW, roomC) {
    const metabolism = metabolicW / areaM2;
    const met = metabolism / 58.2;
    const vapor = saturationTorr(roomC) * 0.5;
    const convection = Math.max(3, 8.600001 * .1**.53, 5.66 * positive(met-.85)**.39);
    const clothR = .155 * .5, clothedArea = 1 + .15 * .5;
    let surfaceC = this.skin, airR;
    for(let i=0;i<150;i++){
      const radiation = 4*.95*5.6697e-8*((surfaceC+roomC)/2+273.15)**3*.73;
      airR=1/(clothedArea*(convection+radiation));
      const next=(airR*this.skin+clothR*roomC)/(airR+clothR);
      if(Math.abs(next-surfaceC)<=.01)break;
      surfaceC=next;
    }
    const sensible=(this.skin-roomC)/(airR+clothR);
    const respiratory=metabolism*(.0023*(44-vapor)+.0014*(34-roomC));
    const transport=(this.core-this.skin)*(5.28+1.163*this.bloodFlow);
    const skinStorage=transport-sensible-(this.evaporation ?? .1*met);
    const coreStorage=metabolism-externalW/areaM2+this.shivering-transport-respiratory;
    const capacity=70*.97*3600; // J/K
    this.extraEnergyJ += this.shivering*areaM2*seconds;
    this.core += coreStorage*areaM2*seconds/(capacity*(1-this.skinFraction));
    this.skin += skinStorage*areaM2*seconds/(capacity*this.skinFraction);

    const warmCore=positive(this.core-36.8), coldSkin=positive(33.7-this.skin);
    const mean=this.skinFraction*this.skin+(1-this.skinFraction)*this.core;
    this.bloodFlow=Math.max(.5,Math.min(90,(6.3+120*warmCore)/(1+.5*coldSkin)));
    this.sweatRate=Math.min(500,170*positive(mean-36.49)*Math.exp(positive(this.skin-33.7)/10.7));
    const evaporativeR=1/(2.2*clothedArea*convection)+clothR/(2.2*.45);
    const maxEvap=positive((saturationTorr(this.skin)-vapor)/evaporativeR);
    const wetLimit=.59*.1**(-.08);
    const sweatLoss=Math.min(.68*this.sweatRate,maxEvap*(wetLimit-.06)/.94);
    this.evaporation=sweatLoss+.06*(maxEvap-sweatLoss);
    this.sweatEvaporated+=sweatLoss/.68*areaM2*seconds/3600;
    this.shivering=19.4*coldSkin*positive(36.8-this.core);
    this.skinFraction=.0417737+.7451833/(this.bloodFlow+.585417);
  }
}
