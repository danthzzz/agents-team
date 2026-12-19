# Grade de disciplinas do Engine

A grade foi montada a partir dos currículos que li de verdade, listados em [formacao.md](formacao.md):
- ACM/IEEE-CS/AAAI CS2023, área Data Management;
- USP, MAC0439 Laboratório de Bancos de Dados;
- MIT 6.5840 (antigo 6.824) Distributed Systems.

Disciplinas marcadas como **complementar** vêm de normas e especificações (IETF, OpenAPI), de documentação oficial (PostgreSQL) ou de referências da área (Twelve-Factor, livro de SRE do Google), não de um currículo universitário.

**Situação:**
- **por estudar:** ainda não estudada;
- **começada:** a fonte principal foi lida em parte;
- **concluída:** estudada por inteiro e com o exercício feito.

Nenhuma disciplina está concluída.

| # | Disciplina | O que aprende | Fonte | Exercício prático | Situação |
|---|---|---|---|---|---|
| 1 | Modelagem de dados | Modelo conceitual, relações 1:1, 1:n e n:m, JSON Schema | CS2023 DM-Modeling (lido) | Modelar o domínio de um projeto do usuário em entidade-relacionamento e depois em tabelas | começada |
| 2 | Projeto de banco relacional | Chaves, integridade, normalização e quando desnormalizar | CS2023 DM-Relational (lido); Silberschatz (não lido) | Normalizar um esquema existente até BCNF e justificar cada desnormalização mantida | começada |
| 3 | SQL na prática | Restrições, consultas com junção e agregação, visões, gatilhos, índices | USP MAC0439 (ementa lida); documentação do PostgreSQL | Escrever as 5 consultas mais usadas de um app, medir com EXPLAIN e criar o índice que falta | começada |
| 4 | Transações e isolamento | Tudo ou nada, níveis de isolamento, falha de serialização e repetição | PostgreSQL, Transactions e Transaction Isolation (lidos) | Reproduzir uma condição de corrida em Read Committed e corrigir com o nível certo e repetição | começada |
| 5 | Semântica HTTP (complementar) | Métodos seguros e idempotentes, repetição após falha, códigos de status | RFC 9110, seções 9.2 e 15.1 (lidas) | Revisar as rotas de uma API e marcar quais podem ser repetidas com segurança; tornar idempotente a criação crítica | começada |
| 6 | Contrato de API (complementar) | Descrever a API em OpenAPI para o frontend e para testes | OpenAPI 3.1.1 (introdução lida) | Escrever a OpenAPI de 3 rotas e validar o contrato com a Edna e o Timão | começada |
| 7 | Aplicações em nuvem (complementar) | Configuração no ambiente, processos sem estado, paridade de ambientes, logs | Twelve-Factor App (resumo lido) | Conferir um backend contra os 12 fatores e corrigir o que mais fere a paridade de ambientes | começada |
| 8 | Sistemas distribuídos | RPC, replicação, consenso (Raft), consistência e linearizabilidade | MIT 6.5840 (calendário lido); artigos do curso (segunda mão) | Fazer o laboratório de servidor chave-valor do MIT 6.5840 | começada |
| 9 | Transações distribuídas e concorrência | Transações entre serviços, controle otimista, consistência de cache | MIT 6.5840, aulas de transações, Spanner, OCC e Memcached (títulos lidos) | Desenhar como uma operação que toca dois serviços falha e se recupera sem dado inconsistente | por estudar |
| 10 | Confiabilidade e SLOs (complementar) | SLI, SLO, SLA, percentis e orçamento de erro | Google SRE, cap. 4 (lido) | Definir SLI e SLO de latência e de erro de uma API, medindo p50 e p99 | começada |
| 11 | Bancos não relacionais | Documentos, chave-valor e quando usar | CS2023 DM-NoSQL (título lido); USP MAC0439 (ementa lida) | Comparar guardar um dado do projeto em tabela e em documento, com prós e contras | por estudar |
| 12 | Segurança de dados no backend | Controle de acesso, dados pessoais, segredos | CS2023 DM-Security (título lido); formação do Braum | Rever as permissões do banco de um app com o Braum e aplicar o menor privilégio | por estudar |
