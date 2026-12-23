# agents-team: time base

Plugin do Claude Code com o time base de agentes, cada um como uma skill.

| Skill | Papel |
|---|---|
| `stark` | Orquestrador: quebra o trabalho em tarefas e distribui |
| `rafiki` | Produto: problema, escopo, MVP, prioridades e critérios de aceite |
| `lupinha` | Pesquisa |
| `timao` | Tester / QA |
| `braum` | Cyber security e privacidade (LGPD) |
| `edna` | Frontend, design e UI/UX |
| `engine` | Backend |
| `dadinho` | Ciência de dados |
| `friday` | Comunicação |

## Instalar

No Claude Code (terminal ou extensão do VS Code):

```
/plugin marketplace add danthzzz/agents-team
/plugin install time-base@time-base
```

Depois, abra uma conversa nova. As skills aparecem como `/time-base:stark`, `/time-base:rafiki` etc., e também são usadas automaticamente pela descrição.

## Atualizar

Edite os arquivos em `plugins/time-base/skills/<nome>/SKILL.md`, edite os subagentes em `plugins/time-base/agents/<nome>.md` se precisar, aumente a `version` em `plugins/time-base/.claude-plugin/plugin.json` e em `.claude-plugin/marketplace.json`, faça commit e push. No Claude Code:

```
/plugin marketplace update time-base
```

## Subagentes e modelos

Além das skills, o plugin traz cada especialista como subagente (`time-base:rafiki`, `time-base:edna`…). Assim o Stark delega de verdade e cada um trabalha no próprio contexto, com um modelo padrão:

| Agente | Modelo padrão | Por quê |
|---|---|---|
| Rafiki | `opus` | escopo errado custa caro para o time inteiro |
| Braum | `opus` | falha de segurança custa mais que o modelo |
| Lupinha, Timão, Edna, Engine, Dadinho | `sonnet` | o padrão para pesquisar, testar e implementar |
| Friday | `haiku` | a maioria dos textos é curta e bem definida |

O Stark troca o modelo a cada tarefa conforme a demanda: `haiku` para tarefas mecânicas, `sonnet` para o trabalho normal e `opus` para decisões difíceis. Ele sobe um nível depois de duas falhas e anuncia quem atua e com qual modelo, por exemplo "Edna (sonnet): protótipo do login". Para mudar um padrão, edite o campo `model` em `plugins/time-base/agents/<nome>.md`.

## Escritório e identidade visual

- **Escritório ao vivo:** digite `/time-base:escritorio` no Claude Code e abra http://localhost:4747 para ver o time trabalhando de verdade. Precisa do Node.js 18+. Detalhes em [`plugins/time-base/escritorio/`](plugins/time-base/escritorio/README.md).
- [`docs/escritorio/`](docs/escritorio/): o mesmo escritório com uma simulação de exemplo.
- [`docs/identidade/`](docs/identidade/): identidade visual do time.

## CLAUDE.md modelo

Copie [`templates/CLAUDE.md`](templates/CLAUDE.md) para a raiz de cada projeto e preencha as seções do fim (sobre o projeto, stack, especialistas, convenções). Ele faz o Claude seguir o fluxo do time sem você precisar lembrar.

## Ver os agentes trabalhando no VS Code

- No painel do Claude Code, cada delegação aparece na conversa como um bloco com o nome do subagente. Expanda para ver o pedido, as ferramentas usadas e a resposta.
- O Stark anuncia cada etapa em uma linha ("Engine (sonnet): endpoint de pedidos").
- `/agents` mostra os subagentes instalados e o modelo de cada um.
- `/plugin` mostra se o `time-base` está instalado e ativo.

## Fluxo sugerido

Demanda nova → **Rafiki** (escopo e critérios de aceite) → **Stark** (plano e distribuição) → especialistas → **Timão** e **Braum** (portões antes de dar como pronto ou ir ao ar).

Para seguir esse fluxo sem lembrar, use o [CLAUDE.md modelo](templates/CLAUDE.md).

## Skills de apoio (opcionais, instaladas à parte)

`superpowers`, `frontend-design`, `ui-ux-pro-max`, `claude-code-setup`, `headroom`. Se alguma faltar, o agente segue sem ela e avisa.
