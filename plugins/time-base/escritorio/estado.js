// Estado do escritório ao vivo: recebe os eventos dos hooks do Claude Code
// e diz quem está em uso, com qual tarefa, e o que cada um já fez.
'use strict';

const NOMES = {
  stark: 'Stark', rafiki: 'Rafiki', lupinha: 'Lupinha', timao: 'Timão', braum: 'Braum',
  edna: 'Edna', engine: 'Engine', dadinho: 'Dadinho', friday: 'Friday',
};
const MAX_TEXTO = 90;
const MAX_FEITO = 6;

const corta = t => {
  const s = String(t ?? '').replace(/\s+/g, ' ').trim();
  return s.length > MAX_TEXTO ? s.slice(0, MAX_TEXTO - 1) + '…' : s;
};
const projetoDe = cwd => (typeof cwd === 'string' && cwd.split(/[\\/]/).filter(Boolean).pop()) || null;

function idDoAgente(tipo) {
  if (typeof tipo !== 'string') return null;
  const id = tipo.replace(/^time-base:/i, '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  return NOMES[id] && id !== 'stark' ? id : null;
}

function novoEstado() {
  const agentes = {};
  for (const id of Object.keys(NOMES)) agentes[id] = { estado: 'livre', tarefa: null, projeto: null, feito: [] };
  // sessoes: id -> {ocupada, tarefa, projeto, desde}; ativos: tool_use_id -> {agente, tarefa, projeto, sessao, agentId}
  return { agentes, sessoes: {}, ativos: {}, demandas: 0, ultimaDemanda: null, seq: 0 };
}

const guarda = (ag, t) => { if (t) { ag.feito.unshift(t); ag.feito = ag.feito.slice(0, MAX_FEITO); } };

// Recalcula agente a partir dos ativos que sobraram (o mais recente vale).
function recalcula(e, id) {
  const ag = e.agentes[id];
  const meus = Object.values(e.ativos).filter(a => a.agente === id).sort((a, b) => b.ordem - a.ordem);
  if (meus.length) { ag.estado = 'uso'; ag.tarefa = meus[0].tarefa; ag.projeto = meus[0].projeto; }
  else { ag.estado = 'livre'; ag.tarefa = null; ag.projeto = null; }
}

function remove(e, chave) {
  const a = e.ativos[chave];
  if (!a) return false;
  delete e.ativos[chave];
  guarda(e.agentes[a.agente], a.tarefa);
  recalcula(e, a.agente);
  return true;
}

function recalculaStark(e) {
  const st = e.agentes.stark;
  const ocupadas = Object.values(e.sessoes).filter(s => s.ocupada).sort((a, b) => b.desde - a.desde);
  if (ocupadas.length) { st.estado = 'uso'; st.tarefa = ocupadas[0].tarefa; st.projeto = ocupadas[0].projeto; }
  else { st.estado = 'livre'; st.tarefa = null; st.projeto = null; }
}

function encerraSessao(e, sid, tudo) {
  const s = e.sessoes[sid];
  let mudou = false;
  for (const [k, a] of Object.entries(e.ativos)) if (a.sessao === sid && (tudo || !a.agentId)) mudou = remove(e, k) || mudou;
  if (s && s.ocupada) { s.ocupada = false; guarda(e.agentes.stark, s.tarefa); mudou = true; }
  if (tudo) delete e.sessoes[sid];
  recalculaStark(e);
  return mudou;
}

const ehDelegacao = ev => ev.tool_name === 'Agent' || ev.tool_name === 'Task';

function aplicar(e, ev) {
  if (!ev || typeof ev !== 'object') return false;
  const sid = String(ev.session_id ?? '');
  const projeto = projetoDe(ev.cwd);
  e.seq++;
  switch (ev.hook_event_name) {
    case 'UserPromptSubmit': {
      // Avisos internos do Claude Code (ex.: <task-notification> de agente em segundo plano)
      // chegam como mensagem, mas não são demanda do usuário: o Stark só volta a trabalhar.
      if (/^\s*<[a-z][\w-]*>/i.test(String(ev.prompt ?? ''))) {
        const ant = e.sessoes[sid];
        e.sessoes[sid] = { ocupada: true, tarefa: ant?.tarefa ? corta(`Retomando: ${ant.tarefa.replace(/^Retomando: /, "")}`) : 'Recebendo o resultado de um agente', projeto, desde: e.seq };
        recalculaStark(e);
        return true;
      }
      const tarefa = corta(ev.prompt) || 'Nova demanda';
      e.sessoes[sid] = { ocupada: true, tarefa, projeto, desde: e.seq };
      e.demandas++;
      e.ultimaDemanda = { texto: tarefa, projeto };
      recalculaStark(e);
      return true;
    }
    case 'PreToolUse': {
      if (!ehDelegacao(ev)) return false;
      const id = idDoAgente(ev.tool_input?.subagent_type);
      if (!id) return false;
      const tarefa = corta(ev.tool_input?.description) || 'Tarefa do Stark';
      const chave = String(ev.tool_use_id ?? `${sid}:${e.seq}`);
      e.ativos[chave] = { agente: id, tarefa, projeto, sessao: sid, agentId: null, ordem: e.seq };
      guarda(e.agentes.stark, `Passou "${tarefa}" para ${NOMES[id]}`);
      recalcula(e, id);
      return true;
    }
    case 'PostToolUse': {
      if (!ehDelegacao(ev)) return false;
      const a = e.ativos[String(ev.tool_use_id)];
      if (!a) return false;
      if (ev.tool_response?.status === 'async_launched') { a.agentId = String(ev.tool_response.agentId ?? ev.tool_use_id); return false; }
      return remove(e, String(ev.tool_use_id));
    }
    case 'SubagentStop': {
      const k = Object.keys(e.ativos).find(k => e.ativos[k].agentId && e.ativos[k].agentId === String(ev.agent_id));
      return k ? remove(e, k) : false;
    }
    case 'Stop': return encerraSessao(e, sid, false);
    case 'SessionEnd': return encerraSessao(e, sid, true);
    default: return false;
  }
}

function foto(e) {
  const agentes = {};
  for (const [id, a] of Object.entries(e.agentes)) agentes[id] = { estado: a.estado, tarefa: a.tarefa, projeto: a.projeto, feito: [...a.feito] };
  return { agentes, demandas: e.demandas, ultimaDemanda: e.ultimaDemanda };
}

module.exports = { novoEstado, aplicar, foto, idDoAgente, NOMES };
