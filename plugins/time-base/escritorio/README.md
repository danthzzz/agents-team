# Escritório ao vivo

Mostra em 3D o que o time base está fazendo de verdade no Claude Code deste computador.

- Você manda uma mensagem: o Danthzz leva a demanda pela rota do marca-texto e o Stark fica em uso até a resposta acabar.
- O Stark chama um agente do time: o agente vai para a mesa com a tarefa real e o nome do projeto.
- O agente termina: a tarefa vai para "Já fez" e ele volta a circular.
- Agentes fora do time (Explore, general-purpose etc.) não aparecem.
- Várias janelas do Claude Code abertas aparecem no mesmo escritório.

## Como abrir

Precisa do Node.js 18 ou mais novo, e o plugin `time-base` na versão 1.3.0 ou mais nova (`/plugin marketplace update time-base`, depois uma conversa nova).

- **Pelo Claude Code:** digite `/time-base:escritorio` e abra http://localhost:4747. O escritório fica aberto enquanto essa conversa estiver aberta.
- **Num terminal próprio** (fica aberto até você fechar):

  ```bash
  node "$(ls -d ~/.claude/plugins/cache/time-base/time-base/*/ | tail -1)escritorio/escritorio.js"
  ```

  No Windows, procure a pasta `escritorio` dentro de `%USERPROFILE%\.claude\plugins\cache\time-base` e rode `node escritorio.js` nela.

## Como funciona

- Os hooks do plugin (`hooks/hooks.json`) mandam cada evento com `curl` em segundo plano para `http://127.0.0.1:4747/evento`. Se o escritório estiver fechado, o envio falha em silêncio e o Claude Code segue normal.
- `escritorio.js` guarda o estado só na memória e entrega a página e as mudanças (SSE). Escuta só em 127.0.0.1 e recusa pedidos de outros endereços.
- A mesma `index.html` aberta sem o servidor (ou com `?demo`) mostra a simulação de exemplo.

## Testes

```bash
node --test plugins/time-base/escritorio/test/*.test.js
```

```bash
node plugins/time-base/escritorio/test/pagina.mjs
```

O segundo usa o Playwright. Se o CDN do three.js estiver bloqueado, aponte `THREE_JS` para uma cópia local de `three.min.js`.
