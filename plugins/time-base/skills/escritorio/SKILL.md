---
name: escritorio
description: Abre o escritório ao vivo do time base em http://localhost:4747, mostrando em 3D o Stark e os agentes trabalhando de verdade nesta e em outras janelas do Claude Code. Use quando o usuário pedir para ver o escritório, abrir o escritório ou acompanhar o time ao vivo.
---

# Escritório ao vivo

1. Rode em segundo plano (Bash com `run_in_background`), trocando `<pasta desta skill>` pelo caminho da pasta desta skill:

   ```
   node "<pasta desta skill>/../../escritorio/escritorio.js"
   ```

2. Leia a saída:
   - "Escritório ao vivo: http://localhost:4747": diga ao usuário para abrir esse endereço no navegador.
   - "A porta 4747 já está em uso": o escritório já está aberto. Diga para abrir o mesmo endereço.
   - `node` não encontrado: diga que o escritório precisa do Node.js 18 ou mais novo (https://nodejs.org) e não instale nada por conta própria.

3. Explique em duas linhas:
   - O escritório fica aberto enquanto esta conversa estiver aberta. Para deixá-lo sempre aberto, o usuário pode rodar o mesmo comando num terminal próprio.
   - Tudo fica no computador: o servidor só escuta em 127.0.0.1 e não grava nada em disco.
