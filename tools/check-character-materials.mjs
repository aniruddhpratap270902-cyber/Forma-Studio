import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdtemp, readFile, writeFile, mkdir } from 'node:fs/promises';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join, resolve, sep } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';

const [chrome, output = 'build/character-validation'] = process.argv.slice(2);
assert.ok(chrome, 'Supply the path to a Chromium executable');
const root = resolve('app/src/main/assets');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp' };
const server = createServer(async (request, response) => {
  try {
    const pathname = new URL(request.url, 'http://localhost').pathname;
    const file = resolve(root, `.${pathname === '/' ? '/index.html' : pathname}`);
    assert.ok(file.startsWith(root + sep));
    const content = await readFile(file);
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' }).end(content);
  } catch {
    response.writeHead(404).end();
  }
});
server.listen(0, '127.0.0.1');
await once(server, 'listening');
const profile = await mkdtemp(join(tmpdir(), 'forma-character-'));
const browser = spawn(chrome, ['--headless', '--no-first-run', '--use-angle=swiftshader', '--enable-unsafe-swiftshader',
  '--remote-debugging-port=0', `--user-data-dir=${profile}`, 'about:blank'], { stdio: 'ignore' });
let socket;
try {
  let port;
  for (let attempt = 0; attempt < 100 && !port; attempt++) {
    port = (await readFile(join(profile, 'DevToolsActivePort'), 'utf8').catch(() => '')).trim().split(/\r?\n/)[0];
    if (!port) await delay(100);
  }
  assert.ok(port, 'Chromium DevTools failed to start');
  const pages = await (await fetch(`http://127.0.0.1:${port}/json/list`)).json();
  socket = new WebSocket(pages.find(page => page.type === 'page').webSocketDebuggerUrl);
  await once(socket, 'open');
  const errors = [];
  const pending = new Map();
  let seq = 0;
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data);
    if (message.id) {
      pending.get(message.id)?.(message);
      pending.delete(message.id);
    }
    if (message.method === 'Runtime.exceptionThrown') errors.push(message.params.exceptionDetails.text);
    if (message.method === 'Runtime.consoleAPICalled' && message.params.type === 'error') {
      errors.push(message.params.args.map(arg => arg.value ?? arg.description).join(' '));
    }
  });
  async function call(method, params = {}) {
    const id = ++seq;
    const message = await new Promise(done => {
      pending.set(id, done);
      socket.send(JSON.stringify({ id, method, params }));
    });
    assert.ok(!message.error, JSON.stringify(message.error));
    return message.result;
  }
  async function evaluate(expression) {
    const result = await call('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails));
    return result.result.value;
  }
  await call('Runtime.enable');
  await call('Emulation.setDeviceMetricsOverride', { width: 700, height: 850, deviceScaleFactor: 1, mobile: false });
  await call('Page.navigate', { url: `http://127.0.0.1:${server.address().port}/` });
  let ready;
  for (let attempt = 0; attempt < 120 && !ready; attempt++) {
    ready = await evaluate("!!document.querySelector('canvas') && document.getElementById('status')?.textContent === ''");
    if (!ready) await delay(250);
  }
  assert.ok(ready, 'Viewer did not complete the first fit');
  await mkdir(output, { recursive: true });
  async function capture(name) {
    const { data } = await call('Page.captureScreenshot', { format: 'png' });
    await writeFile(join(output, `${name}.png`), Buffer.from(data, 'base64'));
  }
  await evaluate("document.getElementById('focus').click()");
  await delay(500);
  await capture('front');
  const {x,y,width,height}=await evaluate("document.querySelector('canvas').getBoundingClientRect().toJSON()");
  const cx=Math.round(x+width*.78),cy=Math.round(y+height*.24);
  for(const [name,dx,dy] of [['right',.25,0],['back',.25,0],['left',.25,0],['crown',.25,.25]]){
    await call('Input.dispatchMouseEvent',{type:'mousePressed',x:cx,y:cy,button:'left',buttons:1,clickCount:1});
    await call('Input.dispatchMouseEvent',{type:'mouseMoved',x:cx+Math.round(dx*height),y:cy+Math.round(dy*height),buttons:1});
    await call('Input.dispatchMouseEvent',{type:'mouseReleased',x:cx+Math.round(dx*height),y:cy+Math.round(dy*height),button:'left',buttons:0});
    await delay(400);
    await capture(name);
  }
  assert.deepEqual(errors, []);
  console.log(`Character rendered without JavaScript or WebGL shader errors. Captures saved to ${output}.`);
} finally {
  socket?.close();
  browser.kill();
  server.close();
  server.closeAllConnections();
}
