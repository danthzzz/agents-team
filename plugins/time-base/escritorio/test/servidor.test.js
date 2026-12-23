const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { criarServidor, PORTA_PADRAO } = require('../escritorio.js');

function sobe() {
  return new Promise(ok => { const s = criarServidor(); s.listen(0, '127.0.0.1', () => ok(s)); });
}
function pede(porta, { metodo = 'GET', caminho = '/', corpo, tipo = 'application/json', host } = {}) {
  return new Promise((ok, falha) => {
    const headers = { Host: host || `127.0.0.1:${porta}` };
    if (corpo !== undefined) headers['Content-Type'] = tipo;
    const r = http.request({ host: '127.0.0.1', port: porta, method: metodo, path: caminho, headers }, res => {
      let d = ''; res.on('data', c => { d += c; }); res.on('end', () => ok({ status: res.statusCode, corpo: d, tipo: res.headers['content-type'] }));
    });
    r.on('error', falha); if (corpo !== undefined) r.write(corpo); r.end();
  });
}
function primeiraFoto(porta) {
  return new Promise((ok, falha) => {
    const r = http.get({ host: '127.0.0.1', port: porta, path: '/eventos', headers: { Host: `localhost:${porta}` } }, res => {
      assert.match(res.headers['content-type'], /text\/event-stream/);
      let d = '';
      res.on('data', c => { d += c; const m = d.match(/data: (.*)\n\n/); if (m) { r.destroy(); ok(JSON.parse(m[1])); } });
    });
    r.on('error', e => { if (e.code !== 'ECONNRESET') falha(e); });
  });
}

test('entrega a página', async () => {
  const s = await sobe(); const p = s.address().port;
  const r = await pede(p);
  assert.equal(r.status, 200); assert.match(r.tipo, /text\/html/); assert.match(r.corpo, /<html/i);
  assert.equal((await pede(p, { caminho: '/nada' })).status, 404);
  s.close();
});

test('evento recebido aparece na foto de quem conecta depois', async () => {
  const s = await sobe(); const p = s.address().port;
  const r = await pede(p, { metodo: 'POST', caminho: '/evento', corpo: JSON.stringify({ hook_event_name: 'UserPromptSubmit', session_id: 'a', cwd: '/p/app', prompt: 'Oi time' }) });
  assert.equal(r.status, 204);
  const f = await primeiraFoto(p);
  assert.equal(f.agentes.stark.estado, 'uso'); assert.equal(f.agentes.stark.tarefa, 'Oi time');
  s.close();
});

test('recusa Host de fora, tipo errado e JSON quebrado, e segue de pé', async () => {
  const s = await sobe(); const p = s.address().port;
  const ev = JSON.stringify({ hook_event_name: 'Stop' });
  assert.equal((await pede(p, { metodo: 'POST', caminho: '/evento', corpo: ev, host: 'evil.com' })).status, 403);
  assert.equal((await pede(p, { host: 'evil.com' })).status, 403);
  assert.equal((await pede(p, { metodo: 'POST', caminho: '/evento', corpo: ev, tipo: 'text/plain' })).status, 415);
  assert.equal((await pede(p, { metodo: 'POST', caminho: '/evento', corpo: '{quebrado' })).status, 400);
  assert.equal((await pede(p, { metodo: 'POST', caminho: '/evento', corpo: 'x'.repeat(1024 * 1024 + 10) })).status, 413);
  assert.equal((await pede(p)).status, 200);
  s.close();
});

test('hooks do plugin apontam para o servidor', () => {
  const h = JSON.parse(fs.readFileSync(path.join(__dirname, '../../hooks/hooks.json'), 'utf8')).hooks;
  for (const ev of ['UserPromptSubmit', 'PreToolUse', 'PostToolUse', 'SubagentStop', 'Stop', 'SessionEnd']) {
    assert.ok(h[ev], ev);
    const hk = h[ev][0].hooks[0];
    assert.equal(hk.type, 'command'); assert.equal(hk.async, true);
    assert.ok(hk.command.includes(`http://127.0.0.1:${PORTA_PADRAO}/evento`));
    assert.match(hk.command, /Content-Type: application\/json/); assert.match(hk.command, /\|\| true$/);
  }
  assert.equal(h.PreToolUse[0].matcher, 'Agent|Task'); assert.equal(h.PostToolUse[0].matcher, 'Agent|Task');
});
