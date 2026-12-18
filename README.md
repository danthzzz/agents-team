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

Edite os arquivos em `plugins/time-base/skills/<nome>/SKILL.md`, aumente a `version` em `plugins/time-base/.claude-plugin/plugin.json` e em `.claude-plugin/marketplace.json`, faça commit e push. No Claude Code:

```
/plugin marketplace update time-base
```

## Fluxo sugerido

Demanda nova → **Rafiki** (escopo e critérios de aceite) → **Stark** (plano e distribuição) → especialistas → **Timão** e **Braum** (portões antes de dar como pronto ou ir ao ar).

Para seguir esse fluxo sem lembrar, adicione ao `CLAUDE.md` do projeto:

> Para pedidos novos, comece pelo Rafiki e depois pelo Stark. Nada é dado como pronto sem o Timão, nem vai ao ar sem o Braum.

## Skills de apoio (opcionais, instaladas à parte)

`superpowers`, `frontend-design`, `ui-ux-pro-max`, `claude-code-setup`, `headroom`. Se alguma faltar, o agente segue sem ela e avisa.
