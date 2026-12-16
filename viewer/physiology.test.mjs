import {test} from 'node:test';
import assert from 'node:assert/strict';
import {ExerciseResponse, workloads} from './physiology.mjs';

function near(a,b,tol=1e-8){assert.ok(Math.abs(a-b)<tol, a+' vs '+b);}
test('one minute at rest integrates energy, heartbeats and substrate oxidation',()=>{
  const state=new ExerciseResponse();
  state.advance(60);
  const s=state.snapshot();
  near(s.beats,72);near(s.energyKcal,1.7);near(s.fatGrams,.10);near(s.carbohydrateGrams,.22);
  near(s.heatJoules,1.7*4184);near(s.workJoules,0);
});
test('one delayed snapshot reproduces many small steps through exercise and recovery',()=>{
  const a=new ExerciseResponse(),b=new ExerciseResponse();
  for(const work of ['high','moderate','rest']){
    a.setWorkload(work);b.setWorkload(work);a.advance(120);
    for(let i=0;i<3000;i++)b.advance(.04);
    const sample=a.snapshot(),other=b.snapshot();
    for(const key of Object.keys(sample))near(sample[key],other[key],1e-6);
    near(sample.energyKcal*4184,sample.heatJoules+sample.workJoules);
    assert.ok(sample.inspiredLitres>=0 && sample.inspiredLitres<=sample.tidalLitres);
  }
  assert.ok(a.snapshot().heartRate<74);
});
test('steady ventilation is within one published SD at each reference workload',()=>{
  for(const [index,key] of Object.keys(workloads).entries()){
    const state=new ExerciseResponse();state.setWorkload(key);state.advance(1200);
    near(state.snapshot().ventilation,[11,29.8,42.3,60.9][index],[2.4,5.1,8,15][index]);
  }
});
test('reject invalid inputs without advancing the model',()=>{
  const state=new ExerciseResponse(),before=state.snapshot();
  for(const t of [NaN,Infinity,-1])assert.throws(()=>state.advance(t));
  assert.throws(()=>state.setWorkload('unknown'));assert.deepEqual(state.snapshot(),before);
});
test('radial skin displacement balances a virtual indentation on a plane',()=>{
  let net=0, indentation=0;
  for(let i=0;i<10000;i++){
    const radius=(i+.5)*.0006,u=radius*radius;
    const shell=radius*(1-u)*Math.exp(-u);
    net+=shell;indentation+=Math.max(0,shell);
  }
  assert.ok(Math.abs(net)/indentation<1e-6);
});

import {ThermalBody,areaM2} from './thermal.mjs';
import {HumanSession} from './human-session.mjs';

test('standing thermal compartments match upstream Python results after 59 minutes',()=>{
  const references=[
    [15,36.81953225,29.43411595,2.75902643,7.67960717],
    [25,36.86068853,33.83409091,13.58262357,18.05821088],
    [35,37.02193243,35.51173350,32.93189177,63.03394033],
  ];
  for(const [room,core,skin,flow,evap] of references){
    const t=new ThermalBody();
    for(let n=0;n<59;n++)t.step(60,1.2*58.2*areaM2,0,room);
    near(t.core,core,.0001);near(t.skin,skin,.0001);
    near(t.bloodFlow,flow,.0001);near(t.evaporation,evap,.0001);
  }
});
test('exercise and ambient temperature couple into sweating and skin circulation',()=>{
  const hot=new HumanSession(),cool=new HumanSession(),replay=new HumanSession();
  hot.roomC=replay.roomC=35;cool.roomC=15;
  hot.exercise.setWorkload('vigorous');replay.exercise.setWorkload('vigorous');
  hot.advance(1800);cool.advance(1800);
  for(let i=0;i<7200;i++)replay.advance(.25);
  const a=hot.snapshot(), b=cool.snapshot(),c=replay.snapshot();
  assert.ok(a.skinC>b.skinC && a.bloodFlow>b.bloodFlow && a.sweatGramsPerHour>b.sweatGramsPerHour);
  assert.ok(a.evaporatedSweatGrams>0);
  near(a.energyKcal*4184,a.workJoules+a.heatJoules);
  for(const key of Object.keys(a))near(a[key],c[key],1e-6);
});
