# Escritório ao vivo — design curto

## Intenção
Ver o time base trabalhando de verdade enquanto se usa o Claude Code (VS Code ou terminal), num painel ao lado. Sem simulação: nada se mexe sem um evento real.

## Metas
- O escritório 3D atual reage aos eventos reais do Claude Code no computador do usuário.
- Mensagem do usuário → Danthzz leva a demanda ao Stark (Stark em uso até a resposta acabar).
- Subagente do time começa → vai para a mesa, em uso, com a descrição da tarefa. Termina → tarefa em "já fez", agente livre.
- Várias janelas do Claude Code ao mesmo tempo aparecem no mesmo escritório, com o nome do projeto em cada tarefa.

## Não-metas
- Não mostrar agentes fora do time (Explore, general-purpose etc.).
- Não mandar nada para a internet. Não substituir o artifact do claude.ai (ele segue como vitrine simulada).

## Anti-metas
- O Claude Code nunca pode travar ou ficar lento porque o escritório está fechado.
- Nenhum movimento inventado na versão ao vivo.

## Restrições
- Os hooks rodam no computador do usuário; a página precisa estar em localhost.
- Requer Node.js (decisão minha; o usuário aprovou o desenho com Node sem objetar).

## Abordagens
1. **Hooks `http` do plugin + servidor Node local com SSE (escolhida).** O plugin traz `hooks/hooks.json` com hooks do tipo `http` que fazem POST para `http://127.0.0.1:4747/evento` com timeout curto; se o servidor estiver fechado, o Claude Code segue. Um único `escritorio.js` sem dependências recebe os eventos, guarda o estado e entrega a página e um fluxo SSE.
2. Hooks `command` gravando um arquivo JSONL e a página lendo o arquivo: a página aberta por file:// não lê arquivos locais; ainda precisaria de servidor. Descartada.
3. Relé na nuvem (banco de dados do artifact): exige credenciais nos hooks e manda dados do trabalho para fora. Descartada.

## Como funciona (decidido)
- Eventos: `UserPromptSubmit`, `PreToolUse` (matcher `Agent|Task`, para pegar a descrição), `SubagentStart`, `SubagentStop`, `Stop`, `SessionEnd`.
- Servidor (`plugins/time-base/escritorio/escritorio.js`): escuta só em 127.0.0.1:4747; `POST /evento`, `GET /` (página), `GET /eventos` (SSE com o estado inteiro e depois cada mudança). Estado em memória; guarda só o necessário (agente, tarefa curta, projeto, hora) e corta textos longos.
- Página (`plugins/time-base/escritorio/index.html`): o escritório atual com o modo de simulação desligado; agentes livres circulam, agentes em uso vão à mesa; cards mostram tarefa atual e "já fez" reais; botões de pôr em uso/liberar saem.
- Iniciar: `node "<pasta do plugin>/escritorio/escritorio.js"` (o README explica onde fica) e abrir http://localhost:4747.

## Fica para quem constrói
- Nomes exatos dos campos de payload (confirmar com um log real; `agent_type` pode vir como `time-base:engine` ou `engine`: aceitar os dois).
- Fila quando o mesmo agente é chamado duas vezes ao mesmo tempo.
