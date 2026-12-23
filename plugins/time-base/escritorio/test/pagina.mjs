// Teste da página ao vivo (Playwright). Rode: node plugins/time-base/escritorio/test/pagina.mjs [saida.png]
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { criarServidor } = require('../escritorio.js');

const srv = criarServidor();
await new Promise(ok => srv.listen(0, '127.0.0.1', ok));
const base = `http://127.0.0.1:${srv.address().port}`;
const manda = ev => fetch(base + '/evento', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ session_id: 's', cwd: '/c/meu-app', ...ev }) });

const browser = await chromium.launch();
// THREE_JS=<caminho do three.min.js> serve o three.js local quando o CDN não está acessível
const rota = async p => { if (process.env.THREE_JS) { await p.route('**/three.min.js', r => r.fulfill({ path: process.env.THREE_JS, contentType: 'text/javascript' })); await p.route('**/OrbitControls.js', r => r.fulfill({ path: process.env.THREE_JS.replace('build/three.min.js', 'examples/js/controls/OrbitControls.js'), contentType: 'text/javascript' })); } };
const page = await browser.newPage({ viewport: { width: 1280, height: 800 } }); await rota(page);
const erros = []; page.on('pageerror', e => erros.push(e.message));
const quem = id => page.evaluate(i => window.__escritorio().find(a => a.id === i), id);
const espera = async (cond, ms, msg) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await cond()) return; await new Promise(r => setTimeout(r, 250)); } throw new Error('tempo esgotado: ' + msg); };

try {
  // modo ao vivo: sem eventos, ninguém em uso
  await page.goto(base + '/');
  await espera(() => page.evaluate(() => window.__vivo === true), 20000, 'entrar no modo ao vivo');
  const todos = await page.evaluate(() => window.__escritorio());
  assert.ok(todos.every(a => a.estado !== 'work'), 'ninguém em uso sem evento');
  assert.equal(await page.isVisible('#pause'), false, 'sem botão de pausar simulação');
  await page.waitForTimeout(4000);
  assert.ok((await page.evaluate(() => window.__escritorio())).every(a => a.estado !== 'work'), 'segue sem ninguém em uso');

  // eventos reais
  await manda({ hook_event_name: 'UserPromptSubmit', prompt: 'Crie o endpoint de pedidos' });
  await manda({ hook_event_name: 'PreToolUse', tool_name: 'Agent', tool_use_id: 't1', tool_input: { subagent_type: 'time-base:engine', description: 'Endpoint de pedidos' } });
  await espera(async () => (await quem('engine')).estado === 'work', 5000, 'engine em uso');
  assert.equal((await quem('engine')).tarefa, 'Endpoint de pedidos · meu-app');
  assert.equal((await quem('stark')).estado, 'work');
  assert.match((await quem('danthzz')).tarefa || '', /Crie o endpoint de pedidos/);
  await espera(async () => (await quem('engine')).sentado, 180000, 'engine sentado na mesa');
  if (process.argv[2]) await page.screenshot({ path: process.argv[2] });

  await manda({ hook_event_name: 'PostToolUse', tool_name: 'Agent', tool_use_id: 't1', tool_response: { status: 'completed' } });
  await manda({ hook_event_name: 'Stop' });
  await espera(async () => (await quem('engine')).estado === 'free' && (await quem('stark')).estado === 'free', 5000, 'todos livres');
  assert.equal((await quem('engine')).feito[0], 'Endpoint de pedidos');

  // ?demo mantém a simulação
  const demo = await browser.newPage(); await rota(demo);
  await demo.goto(base + '/?demo');
  await demo.waitForFunction(() => typeof window.__escritorio === 'function');
  await demo.waitForTimeout(4000);
  assert.equal(await demo.evaluate(() => window.__vivo), false);
  assert.ok((await demo.evaluate(() => window.__escritorio())).some(a => a.estado === 'work'), 'simulação com alguém em uso');

  assert.deepEqual(erros, []);
  console.log('ok: página ao vivo');
} finally { await browser.close(); srv.close(); }
