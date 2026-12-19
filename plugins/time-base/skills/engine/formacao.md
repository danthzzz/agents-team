# Formação do Engine: fontes de verdade

Área: backend (APIs HTTP, bancos de dados, sistemas distribuídos e operação).
Pesquisa feita em 19/12/2026. Cada fonte está numa única lista, conforme o que foi realmente aberto.
Regra de uso: só o que está em **Lido** pode ser citado como fato. O que está em **De segunda mão** precisa ser confirmado antes de usar. O que está em **Não lido** não pode ser citado como se tivesse sido lido.

## Lido

Abri a página ou o arquivo e li a parte indicada.

### Currículos de universidades
- **ACM/IEEE-CS/AAAI CS2023, área Data Management (DM), versão Gamma**: https://csed.acm.org/wp-content/uploads/2023/09/DM-Version-Gamma.pdf
  - **Parte lida:** a lista das unidades (Data, Core, Modeling, Relational, Querying, Processing, Internals, NoSQL, Security, Analytics, Unstructured, SEP) e as unidades DM-Modeling e DM-Relational inteiras: modelo relacional, modelos conceituais (entidade-relacionamento), modelos semiestruturados (JSON Schema), relações 1:1, 1:n e n:m; integridade de entidade e referencial, chaves, mapeamento do conceitual para o relacional, dependência funcional, normalização (BCNF) e desnormalização por eficiência.
- **USP, MAC0439 Laboratório de Bancos de Dados (Júpiter)**: https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0439
  - **Parte lida:** ementa e objetivos: SQL (definição de dados e restrições, consultas com junção, agregação e recursão, visões, gatilhos e procedimentos), segurança, transações, índices, bancos não relacionais e integração do banco com o sistema.
- **MIT 6.5840 (antigo 6.824) Distributed Systems, calendário da primavera de 2026**: https://pdos.csail.mit.edu/6.824/schedule.html
  - **Parte lida:** a sequência das aulas e laboratórios: MapReduce, RPC e threads, GFS, Paxos, Raft (tolerância a falhas), consistência e linearizabilidade, ZooKeeper, transações distribuídas, Spanner, replicação em cadeia, controle de concorrência otimista, consistência de cache (Memcached no Facebook), AWS Lambda, tolerância a falhas bizantinas. Laboratórios: MapReduce, servidor chave-valor, Raft e chave-valor sobre Raft.

### Normas e especificações
- **RFC 9110, HTTP Semantics (IETF, STD 97, junho de 2022; editores Fielding, Nottingham e Reschke)**: https://www.rfc-editor.org/rfc/rfc9110.txt
  - **Parte lida:** seções 9.2.1 (métodos seguros: GET, HEAD, OPTIONS e TRACE; essencialmente só leitura), 9.2.2 (métodos idempotentes: PUT, DELETE e os seguros; podem ser repetidos automaticamente após falha de conexão; o cliente não deve repetir automaticamente um método não idempotente, como POST, sem saber que é seguro repetir) e 15.1 (visão geral dos códigos de status e quais são armazenáveis em cache por heurística).
- **OpenAPI Specification 3.1.1**: https://spec.openapis.org/oas/v3.1.1.html
  - **Parte lida:** a introdução e as definições: a OAS descreve APIs HTTP de forma independente de linguagem, para humanos e máquinas entenderem o serviço sem ler o código; uma OpenAPI Description tem um documento de entrada e os documentos referenciados.

### Documentação oficial e referências da área
- **PostgreSQL, documentação atual: Tutorial, Transactions**: https://www.postgresql.org/docs/current/tutorial-transactions.html
  - **Parte lida:** a página inteira. Transação agrupa passos numa operação de tudo ou nada; BEGIN e COMMIT; todo comando roda numa transação implícita; isolamento entre transações concorrentes; savepoints.
- **PostgreSQL, documentação atual: Transaction Isolation**: https://www.postgresql.org/docs/current/transaction-iso.html
  - **Parte lida:** os quatro níveis do padrão SQL e os três que o PostgreSQL implementa (Read Uncommitted se comporta como Read Committed); Read Committed é o padrão; Repeatable Read não permite leitura fantasma no PostgreSQL; nos níveis Repeatable Read e Serializable, a aplicação precisa estar pronta para repetir a transação inteira quando houver falha de serialização.
- **The Twelve-Factor App**: https://12factor.net/
  - **Parte lida:** a introdução e os doze fatores: uma base de código; dependências declaradas; configuração no ambiente; serviços de apoio como recursos anexados; separar build, release e run; processos sem estado; porta exposta; escalar por processos; início rápido e desligamento gracioso; paridade entre desenvolvimento e produção; logs como fluxo de eventos; tarefas administrativas como processos avulsos.
- **Google, Site Reliability Engineering, cap. 4 Service Level Objectives**: https://sre.google/sre-book/service-level-objectives/
  - **Parte lida:** a definição de SLI (indicador medido, como latência, taxa de erro, vazão e disponibilidade), SLO (meta para um SLI) e SLA (acordo com consequências); tratar métricas como distribuições e olhar percentis (50, 85, 95 e 99) em vez de médias; o caso do Chubby, que não deve exceder muito o próprio SLO.

## De segunda mão

Vi só no resumo de busca ou numa lista. Não abri a fonte.
- **Os artigos lidos no MIT 6.5840** (MapReduce, GFS, Raft, ZooKeeper, Spanner): só vi os títulos no calendário.
- **As páginas de cada fator do Twelve-Factor App:** só li o resumo de uma linha de cada um.
- **Demais seções da OpenAPI 3.1.1** (objetos Paths, Operation, Components e Security Scheme): não li.

## Não lido

São fontes importantes que não consegui acessar ou ler.
- **Livros pagos:** Kleppmann, *Designing Data-Intensive Applications*; Silberschatz, Korth e Sudarshan, *Database System Concepts*. Se você tiver, me mande o arquivo.
- **RFC 9111 (HTTP Caching) e RFC 9457 (Problem Details for HTTP APIs):** não abri.
- **Segurança do backend:** use a formação do Braum (OWASP, ASVS, NIST 800-63B), que ele leu.
- **Restante do livro de SRE** (monitoramento, gestão de incidentes, postmortem): é gratuito no mesmo site, mas não li nesta rodada.
