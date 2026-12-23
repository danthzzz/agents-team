# Escritório ao vivo Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** O escritório 3D mostra o time base trabalhando de verdade, a partir dos hooks do Claude Code, sem simulação.

**Architecture:** O plugin traz hooks `http` que fazem POST de cada evento para um servidor Node local (`escritorio.js`, sem dependências). O servidor reduz os eventos a um estado (`estado.js`, puro) e o envia à página por SSE. A página é o escritório atual: com `/eventos` disponível entra em modo ao vivo; sem ele (artifact, GitHub Pages, arquivo local) segue a simulação de antes.

**Tech Stack:** Node ≥ 18 (http, node:test), three.js r147 (CDN, já usado), Playwright (só nos testes, já instalado no ambiente).

**Spec:** docs/superpowers/specs/2026-12-23-escritorio-ao-vivo-design.md

## Global Constraints
- Servidor escuta só em `127.0.0.1`, porta `4747` (variável `ESCRITORIO_PORTA` muda).
- Sem dependências npm. Sem gravar nada em disco.
- Modo ao vivo: nenhum movimento sem evento (agentes livres podem circular, como "livres"; ninguém vai à mesa sem evento).
- Agentes fora do time são ignorados. Ids do time: stark, rafiki, lupinha, timao, braum, edna, engine, dadinho, friday (danthzz é o usuário).
- Textos cortados em 90 caracteres. Nome do projeto = última pasta de `cwd`.
- Versão do plugin sobe para 1.3.0 nos dois json.

## Review Focus
1. Servidor fechado: hooks não podem travar o Claude Code → hooks `http` com `timeout` 2; nada a testar no código, conferir no README.
2. Evento com JSON inválido, corpo enorme ou Content-Type errado → 400/413/415, servidor segue de pé (teste no Task 2).
3. Site qualquer no navegador tentando POST para localhost (Host diferente de localhost/127.0.0.1) → 403 (teste no Task 2).
4. Mesmo agente chamado duas vezes em paralelo → fica em uso até a última terminar (teste no Task 1).
5. Página aberta depois que o trabalho já começou → recebe o estado inteiro ao conectar (teste no Task 2); servidor reiniciado → página reconecta sozinha (EventSource).

---

### Task 1: Redutor de eventos

**Files:**
- Create: `plugins/time-base/escritorio/estado.js`
- Test: `plugins/time-base/escritorio/test/estado.test.js`

**Interfaces:**
- Produces: `novoEstado() -> Estado`; `aplicar(estado, evento) -> boolean` (muda `estado` no lugar; true se algo mudou); `foto(estado) -> {agentes:{[id]:{estado:'livre'|'uso', tarefa:string|null, projeto:string|null, feito:string[]}}, demandas:number, ultimaDemanda:{texto, projeto}|null}`.
- `idDoAgente(tipo:string) -> string|null`: tira prefixo `time-base:`, minúsculas, sem acento; devolve id só se for do time e não for stark.

Regras:
- `UserPromptSubmit`: sessão ocupada; stark `uso`, tarefa = prompt cortado; `demandas++`; `ultimaDemanda`.
- `PreToolUse` com `tool_name` `Agent` ou `Task` e agente do time: guarda ativo por `tool_use_id` (`{agente, tarefa: tool_input.description, sessao}`); agente `uso`; stark ganha feito `Passou "<tarefa>" para <Nome>`.
- `PostToolUse` Agent/Task: se `tool_response.status === 'async_launched'`, liga `tool_response.agentId` ao ativo e mantém; senão remove o ativo.
- `SubagentStop`: remove o ativo com esse `agent_id`.
- Remover ativo: se não sobra outro ativo do mesmo agente → `livre`, feito ganha a tarefa (máx. 6).
- `Stop`: sessão livre; remove ativos não assíncronos da sessão; se nenhuma sessão ocupada → stark `livre`, feito ganha a tarefa.
- `SessionEnd`: como `Stop`, removendo também os assíncronos da sessão.

- [ ] **Step 1: Testes que falham** — `node --test` com casos: prompt deixa stark em uso com o texto e projeto `meu-app` (cwd `/x/meu-app`); PreToolUse `time-base:engine` + descrição deixa engine em uso; PostToolUse o libera e põe a tarefa em feito; dois PreToolUse de engine com ids diferentes e um PostToolUse → engine segue em uso; `Explore` ignorado (aplicar devolve false); async_launched + SubagentStop libera; Stop libera stark e só ele; `idDoAgente('time-base:Timão') === 'timao'`.
- [ ] **Step 2:** `node --test plugins/time-base/escritorio/test/` → FAIL (módulo não existe).
- [ ] **Step 3:** Implementar `estado.js` (CommonJS).
- [ ] **Step 4:** Mesmo comando → PASS.
- [ ] **Step 5:** Commit.

### Task 2: Servidor local

**Files:**
- Create: `plugins/time-base/escritorio/escritorio.js`
- Test: `plugins/time-base/escritorio/test/servidor.test.js`

**Interfaces:**
- Consumes: `estado.js` do Task 1.
- Produces: `criarServidor({porta, raiz}) -> http.Server` (exportado; `require.main === module` inicia na porta e imprime `Escritório ao vivo: http://localhost:4747`). Rotas: `POST /evento` (204), `GET /eventos` (SSE, `data: <foto JSON>\n\n` ao conectar e a cada mudança), `GET /` e `GET /index.html` (a página), resto 404.
- Segurança: Host precisa ser `localhost:<porta>` ou `127.0.0.1:<porta>` senão 403; POST exige `application/json` senão 415; corpo > 1 MB → 413; JSON inválido → 400.

- [ ] **Step 1: Testes que falham** — sobe em porta 0; GET / devolve HTML; POST de UserPromptSubmit → 204 e um cliente SSE conectado depois recebe foto com stark em uso; Host `evil.com` → 403; text/plain → 415; JSON quebrado → 400 e servidor responde depois.
- [ ] **Step 2:** Rodar → FAIL.
- [ ] **Step 3:** Implementar.
- [ ] **Step 4:** Rodar → PASS.
- [ ] **Step 5:** Commit.

### Task 3: Hooks do plugin e versão

**Files:**
- Create: `plugins/time-base/hooks/hooks.json`
- Modify: `.claude-plugin/marketplace.json`, `plugins/time-base/.claude-plugin/plugin.json` (1.3.0)

`hooks.json`: wrapper `{"hooks": {...}}`; eventos UserPromptSubmit, Stop, SubagentStop, SessionEnd sem matcher; PreToolUse e PostToolUse com `"matcher": "Agent|Task"`; cada um `{"type":"http","url":"http://127.0.0.1:4747/evento","timeout":2}`.

- [ ] **Step 1:** Teste em `servidor.test.js`: lê `hooks.json`, confere os 6 eventos, a URL e que a porta bate com o padrão do servidor.
- [ ] **Step 2:** FAIL → criar arquivo e subir versões → PASS.
- [ ] **Step 3:** Commit.

### Task 4: Página em modo ao vivo

**Files:**
- Create: `plugins/time-base/escritorio/index.html` (cópia de `docs/escritorio/index.html` com o modo ao vivo)
- Modify: `docs/escritorio/index.html` (fica idêntico ao do plugin)
- Test: `plugins/time-base/escritorio/test/pagina.mjs` (Playwright, roda à parte: `node plugins/time-base/escritorio/test/pagina.mjs`)

**Interfaces:**
- Consumes: SSE de `/eventos` (foto do Task 1).
- Produces: `window.__escritorio() -> [{id, estado, tarefa, sentado}]` para o teste.

Comportamento: ao iniciar, se `location.protocol` é http(s) e não há `?demo`, abre `EventSource('eventos')`; na primeira mensagem entra em modo ao vivo (`VIVO = true`): todos começam livres e circulando, o Danthzz na recepção, o botão de pausa e o botão de pôr em uso/liberar somem, a legenda do topo diz que é ao vivo. Sem conexão em 3 s, segue a simulação de antes. No modo ao vivo, `simUpdate` não decide trabalho por tempo nem chama `danCycle`; cada foto aplica: agente `uso` → `setWork(a, tarefa + ' · ' + projeto)` (ou só atualiza a tarefa se já em uso); `livre` → `setFree`; `feito` substitui `a.done`; stark `uso` → `starkCall`, `livre` → `starkFree`; `demandas` maior que a anterior → Danthzz leva `ultimaDemanda.texto` ao Stark e volta (só a caminhada, sem escolher agente). Conexão caiu → selo "desconectado" até voltar.

- [ ] **Step 1:** Script Playwright que sobe o servidor, abre a página, posta UserPromptSubmit + PreToolUse engine, espera e confere `__escritorio()` (stark e engine em uso, engine sentado após a caminhada), posta PostToolUse + Stop e confere ambos livres; e que `?demo` mantém a simulação. → FAIL.
- [ ] **Step 2:** Implementar na página.
- [ ] **Step 3:** Rodar → PASS, e print em 1280×800 para revisão visual.
- [ ] **Step 4:** Copiar para `docs/escritorio/index.html`; commit.

### Task 5: Instruções

**Files:**
- Modify: `README.md` (seção "Escritório ao vivo"), `docs/escritorio/README.md`, `plugins/time-base/escritorio/README.md` (novo)

Conteúdo: requer Node 18+; atualizar o plugin; onde fica a pasta do plugin (`~/.claude/plugins/...`, mostrar comando para achar: `/plugin` ou procurar `escritorio.js`); rodar `node .../escritorio.js`; abrir http://localhost:4747; com o servidor fechado o Claude Code segue normal; nada sai do computador.

- [ ] **Step 1:** Escrever; rodar todos os testes; commit e push para main.
