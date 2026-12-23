const test = require('node:test');
const assert = require('node:assert/strict');
const { novoEstado, aplicar, foto, idDoAgente } = require('../estado.js');

const base = { session_id: 's1', cwd: '/x/meu-app' };
const prompt = (texto, extra = {}) => ({ ...base, hook_event_name: 'UserPromptSubmit', prompt: texto, ...extra });
const pre = (tipo, desc, id) => ({ ...base, hook_event_name: 'PreToolUse', tool_name: 'Agent', tool_use_id: id, tool_input: { subagent_type: tipo, description: desc, prompt: '...' } });
const post = (id, resp = { status: 'completed' }) => ({ ...base, hook_event_name: 'PostToolUse', tool_name: 'Agent', tool_use_id: id, tool_response: resp });

test('mensagem do usuário deixa o Stark em uso com o texto e o projeto', () => {
  const e = novoEstado();
  assert.equal(aplicar(e, prompt('Crie o endpoint de pedidos')), true);
  const f = foto(e);
  assert.equal(f.agentes.stark.estado, 'uso');
  assert.equal(f.agentes.stark.tarefa, 'Crie o endpoint de pedidos');
  assert.equal(f.agentes.stark.projeto, 'meu-app');
  assert.equal(f.demandas, 1);
  assert.deepEqual(f.ultimaDemanda, { texto: 'Crie o endpoint de pedidos', projeto: 'meu-app' });
});

test('texto longo é cortado em 90 caracteres', () => {
  const e = novoEstado();
  aplicar(e, prompt('a'.repeat(200)));
  assert.ok(foto(e).agentes.stark.tarefa.length <= 90);
});

test('delegação põe o agente em uso e o término o libera com a tarefa em feito', () => {
  const e = novoEstado();
  aplicar(e, prompt('oi'));
  assert.equal(aplicar(e, pre('time-base:engine', 'Endpoint de pedidos', 't1')), true);
  let f = foto(e);
  assert.equal(f.agentes.engine.estado, 'uso');
  assert.equal(f.agentes.engine.tarefa, 'Endpoint de pedidos');
  assert.equal(f.agentes.engine.projeto, 'meu-app');
  assert.equal(f.agentes.stark.feito[0], 'Passou "Endpoint de pedidos" para Engine');
  aplicar(e, post('t1'));
  f = foto(e);
  assert.equal(f.agentes.engine.estado, 'livre');
  assert.equal(f.agentes.engine.tarefa, null);
  assert.equal(f.agentes.engine.feito[0], 'Endpoint de pedidos');
});

test('mesmo agente chamado duas vezes fica em uso até a última terminar', () => {
  const e = novoEstado();
  aplicar(e, pre('time-base:engine', 'A', 't1'));
  aplicar(e, pre('time-base:engine', 'B', 't2'));
  aplicar(e, post('t1'));
  assert.equal(foto(e).agentes.engine.estado, 'uso');
  assert.equal(foto(e).agentes.engine.tarefa, 'B');
  aplicar(e, post('t2'));
  assert.equal(foto(e).agentes.engine.estado, 'livre');
});

test('agente fora do time é ignorado', () => {
  const e = novoEstado();
  assert.equal(aplicar(e, pre('Explore', 'Procurar arquivos', 't1')), false);
  assert.equal(aplicar(e, post('t1')), false);
  assert.equal(aplicar(e, { ...base, hook_event_name: 'PreToolUse', tool_name: 'Bash', tool_input: {} }), false);
});

test('subagente em segundo plano só libera no SubagentStop', () => {
  const e = novoEstado();
  aplicar(e, pre('time-base:dadinho', 'KPI', 't1'));
  aplicar(e, post('t1', { status: 'async_launched', agentId: 'ag9' }));
  assert.equal(foto(e).agentes.dadinho.estado, 'uso');
  aplicar(e, { ...base, hook_event_name: 'Stop' });
  assert.equal(foto(e).agentes.dadinho.estado, 'uso');
  aplicar(e, { ...base, hook_event_name: 'SubagentStop', agent_id: 'ag9', agent_type: 'time-base:dadinho' });
  assert.equal(foto(e).agentes.dadinho.estado, 'livre');
});

test('Stop libera o Stark e os subagentes da sessão, sem mexer em outra sessão', () => {
  const e = novoEstado();
  aplicar(e, prompt('um'));
  aplicar(e, prompt('dois', { session_id: 's2', cwd: '/y/outro' }));
  aplicar(e, pre('time-base:edna', 'Tela', 't1'));
  aplicar(e, { ...base, hook_event_name: 'Stop' });
  let f = foto(e);
  assert.equal(f.agentes.edna.estado, 'livre');
  assert.equal(f.agentes.stark.estado, 'uso');
  assert.equal(f.agentes.stark.projeto, 'outro');
  aplicar(e, { session_id: 's2', cwd: '/y/outro', hook_event_name: 'Stop' });
  f = foto(e);
  assert.equal(f.agentes.stark.estado, 'livre');
  assert.equal(f.agentes.stark.feito[0], 'dois');
});

test('SessionEnd também libera os de segundo plano', () => {
  const e = novoEstado();
  aplicar(e, pre('time-base:friday', 'Post', 't1'));
  aplicar(e, post('t1', { status: 'async_launched', agentId: 'ag1' }));
  aplicar(e, { ...base, hook_event_name: 'SessionEnd' });
  assert.equal(foto(e).agentes.friday.estado, 'livre');
});

test('feito guarda no máximo 6', () => {
  const e = novoEstado();
  for (let i = 0; i < 9; i++) { aplicar(e, pre('time-base:timao', 'T' + i, 'x' + i)); aplicar(e, post('x' + i)); }
  assert.equal(foto(e).agentes.timao.feito.length, 6);
  assert.equal(foto(e).agentes.timao.feito[0], 'T8');
});

test('idDoAgente normaliza nomes', () => {
  assert.equal(idDoAgente('time-base:Timão'), 'timao');
  assert.equal(idDoAgente('engine'), 'engine');
  assert.equal(idDoAgente('time-base:stark'), null);
  assert.equal(idDoAgente('Explore'), null);
  assert.equal(idDoAgente(undefined), null);
});

test('evento sem formato esperado não quebra', () => {
  const e = novoEstado();
  assert.equal(aplicar(e, null), false);
  assert.equal(aplicar(e, {}), false);
  assert.equal(aplicar(e, { hook_event_name: 'PreToolUse', tool_name: 'Agent' }), false);
});

test('sequência real de agente em segundo plano, com aviso interno do Claude Code', () => {
  // ordem e campos capturados do Claude Code (textos encurtados)
  const s = { session_id: 'r', cwd: '/c/app' };
  const seq = [
    { ...s, hook_event_name: 'UserPromptSubmit', prompt: 'Chame a Friday em segundo plano' },
    { ...s, hook_event_name: 'PreToolUse', tool_name: 'Agent', tool_use_id: 'toolu_1', tool_input: { subagent_type: 'time-base:friday', description: 'Frase de boas-vindas', run_in_background: true } },
    { ...s, hook_event_name: 'PostToolUse', tool_name: 'Agent', tool_use_id: 'toolu_1', tool_response: { status: 'async_launched', agentId: 'a90d' } },
    { ...s, hook_event_name: 'Stop' },
    { ...s, hook_event_name: 'SubagentStop', agent_id: 'a90d', agent_type: 'time-base:friday' },
    { ...s, hook_event_name: 'UserPromptSubmit', prompt: '<task-notification>\n<task-id>a90d</task-id>\n<status>completed</status>' },
  ];
  const e = novoEstado();
  seq.slice(0, 4).forEach(ev => aplicar(e, ev));
  assert.equal(foto(e).agentes.friday.estado, 'uso');
  aplicar(e, seq[4]);
  assert.equal(foto(e).agentes.friday.estado, 'livre');
  aplicar(e, seq[5]);
  const f = foto(e);
  assert.equal(f.demandas, 1, 'aviso interno não é demanda do usuário');
  assert.equal(f.agentes.stark.estado, 'uso');
  assert.doesNotMatch(f.agentes.stark.tarefa, /</);
  aplicar(e, { ...s, hook_event_name: 'Stop' });
  assert.equal(foto(e).agentes.stark.estado, 'livre');
});
