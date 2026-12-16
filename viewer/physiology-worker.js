import {HumanSession} from './human-session.mjs';

let state = new HumanSession();
let timer, last;
const now = () => performance.timeOrigin + performance.now();
function advance(time) {
  if (timer !== undefined) state.advance(Math.max(0, time - last) / 1000);
  last = Math.max(last ?? time, time);
}
let generation;
function publish() {
  postMessage({generation, ...state.snapshot()});
}
onmessage = ({data}) => {
  advance(data.time);
  clearInterval(timer);
  timer = undefined;
  generation = data.generation;
  if (data.reset) state = new HumanSession();
  state.exercise.setWorkload(data.workload);
  state.roomC=data.roomC;
  if (data.running) {
    timer = setInterval(() => { advance(now()); publish(); }, 40);
  }
  publish();
};
