// Renders Yuna from the six validation angles plus facial close-ups.
// node tools/render-yuna.mjs [outputDir] [browserPath]
// Serves app/src/main/assets, opens it headless with ?model=yuna&capture and
// drives window.formaCapture (see viewer/studio.js).
import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const output = process.argv[2] ?? 'validation/yuna/current';
const browserPath = process.argv[3] ?? 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
const only = process.env.VIEWS?.split(',');
const root = resolve('app/src/main/assets');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' };
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const file = resolve(root, `.${pathname === '/' ? '/index.html' : decodeURIComponent(pathname)}`);
    assert.ok(file.startsWith(root + sep));
    const body = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch { response.writeHead(404).end(); }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const profile = await mkdtemp(join(tmpdir(), 'forma-yuna-'));
const angle = process.env.ANGLE ?? 'd3d11';
const browser = spawn(browserPath, ['--headless=new', '--no-first-run', `--use-angle=${angle}`, '--enable-unsafe-swiftshader',
  '--ignore-gpu-blocklist', '--enable-gpu', '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let socket;
const views = {
  // name: [azimuth, elevation, distance, target height relative to the nose tip (m)]
  front: [0, 3, .95, -.04], 'three-quarter-left': [-42, 3, .95, -.04], 'three-quarter-right': [42, 3, .95, -.04],
  'profile-left': [-90, 3, .95, -.04], 'profile-right': [90, 3, .95, -.04], back: [180, 5, .95, -.04],
  portrait: [10, 2, .72, .01], eyes: [4, 1, .30, .032], lips: [8, -2, .26, -.03], nose: [24, 0, .46, 0],
  temple: [62, 4, .36, .03],
  hairline: [12, 16, .36, .05], 'ponytail-back': [150, 4, .6, -.03],
};
try {
  let port;
  for (let attempt = 0; attempt < 100 && !port; attempt++) {
    port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).trim().split(/\r?\n/)[0];
    if (!port) await delay(100);
  }
  assert.ok(port, 'Browser DevTools failed to start');
  const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  const errors = [], pending = new Map();
  let seq = 0;
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) { pending.get(message.id)?.(message); pending.delete(message.id); }
    if (message.method === 'Runtime.exceptionThrown') errors.push(JSON.stringify(message.params.exceptionDetails).slice(0, 800));
    if (message.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(message.params.type))
      errors.push(message.params.args.map(arg => arg.value ?? arg.description).join(' ').slice(0, 3000));
  });
  const call = async (method, params = {}) => {
    const id = ++seq;
    const message = await new Promise(done => { pending.set(id, done); socket.send(JSON.stringify({ id, method, params })); });
    assert.ok(!message.error, JSON.stringify(message.error));
    return message.result;
  };
  const evaluate = async expression => {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails));
    return result.result.value;
  };
  await call('Runtime.enable');
  const [w, h] = (process.env.SIZE ?? '900x1100').split('x').map(Number);
  await call('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/?model=yuna&capture` });
  let ready;
  for (let attempt = 0; attempt < 400 && !ready; attempt++) {
    ready = await evaluate("!!window.formaCapture && document.getElementById('status')?.textContent === ''");
    if (!ready) await delay(250);
  }
  assert.ok(ready, 'Viewer did not load: ' + errors.join('\n'));
  console.log('renderer', await evaluate(`(()=>{const gl=formaCapture.renderer.getContext();const d=gl.getExtension('WEBGL_debug_renderer_info');return d?gl.getParameter(d.UNMASKED_RENDERER_WEBGL):'?'})()`));
  // Hide UI chrome so captures show the stage only.
  await evaluate(`(()=>{const s=document.createElement('style');s.textContent='.drawer,header,.tools,.legend,#interaction-mode{display:none!important}#stage{position:fixed!important;inset:0!important;width:100vw!important;height:100vh!important}';document.head.append(s);return 1})()`);
  await evaluate('(formaCapture.holdLife(true),1)');
  await delay(800);
  await mkdir(output, { recursive: true });
  if (process.env.EVAL) console.log('eval', await evaluate(process.env.EVAL));
  const expr = process.env.EXPR; // e.g. "mouth-corner-puller:.5"
  if (expr) for (const part of expr.split(';')) { const [n, v] = part.split(':'); await evaluate(`formaCapture.expression(${JSON.stringify(n)},${Number(v)})`); }
  for (const [name, [az, el, dist, dy]] of Object.entries(views)) {
    if (only && !only.includes(name)) continue;
    await evaluate(`(()=>{formaCapture.view(${az},${el},${dist},formaCapture.noseY()+${dy});return 1})()`);
    // let blink/hair settle
    await delay(1200);
    await evaluate(`new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>{${expr ? '' : ''}formaCapture.draw();r(1)})))`);
    const { data } = await call('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(output, `${name}.png`), Buffer.from(data, 'base64'));
    console.log('captured', name);
  }
  if (process.env.PERF) {
    const perf = await evaluate(`(async()=>{formaCapture.view(30,2,1.05);const t=[];let p=performance.now();
      for(let i=0;i<120;i++){formaCapture.controls.autoRotate=true;const n=await new Promise(requestAnimationFrame);t.push(n-p);p=n;}
      formaCapture.controls.autoRotate=false;t.sort((a,b)=>a-b);
      const info=formaCapture.renderer.info;return {median:t[60],p95:t[114],calls:info.render.calls,triangles:info.render.triangles,geometries:info.memory.geometries,textures:info.memory.textures}})()`);
    console.log('perf', JSON.stringify(perf));
    await writeFile(join(output, 'perf.json'), JSON.stringify(perf, null, 2));
  }
  if (errors.length) console.log('Console issues:\n' + errors.join('\n'));
} finally {
  socket?.close();
  browser.kill();
  server.close();
  server.closeAllConnections();
}
