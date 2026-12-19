# Grade de disciplinas do Timão

A grade foi montada a partir dos currículos que li de verdade, listados em [formacao.md](formacao.md):
- ACM/IEEE-CS/AAAI CS2023, Software Engineering, unidade SE-Validation;
- MIT 6.005 Software Construction (OCW, 2016), leitura de testes.

Disciplinas marcadas como **complementar** vêm de autores da área (Vocke e Cohn, no martinfowler.com), do syllabus do ISTQB ou de normas, não de um currículo universitário.

**Situação:**
- **por estudar:** ainda não estudada;
- **começada:** a fonte principal foi lida em parte;
- **concluída:** estudada por inteiro e com o exercício feito.

Nenhuma disciplina está concluída.

| # | Disciplina | O que aprende | Fonte | Exercício prático | Situação |
|---|---|---|---|---|---|
| 1 | Fundamentos de verificação e validação | Verificar e validar, objetivos e tipos de teste | CS2023 SE-Validation (lido); ISTQB CTFL 4.0.1, seção 1.3, sete princípios (lido) | Para uma funcionalidade, dizer o que é verificação e o que é validação e quem faz cada uma | começada |
| 2 | Projeto de casos de teste | Partição em subdomínios, valores de fronteira, caixa-preta e caixa-branca | MIT 6.005 Reading 3 (lido); CS2023 SE-Validation item 7 (lido); ISTQB CTFL 4.0.1, seção 4.2 (início lido) | Particionar a entrada de um formulário real, escolher um caso por partição e incluir todas as fronteiras | começada |
| 3 | Cobertura e critério de parada | Cobertura de código e de ambiente, matriz de testes, quando parar | MIT 6.005 Reading 3 (lido); CS2023 SE-Validation itens 6 e 11 (lido) | Medir a cobertura de um módulo e escrever os testes que faltam para as linhas mais arriscadas | começada |
| 4 | Testes de unidade e TDD | Teste antes do código, mocks, injeção de dependência, DAMP no teste | MIT 6.005 Reading 3 (lido); CS2023 SE-Validation itens 5 e 7 (lido); Beck, TDD (não lido) | Implementar uma função pequena com TDD, mostrando o teste vermelho antes do verde | começada |
| 5 | Estratégia de testes e pirâmide (complementar) | Granularidades, proporção entre níveis, evitar o cone de sorvete | Vocke, Practical Test Pyramid (pirâmide lida) | Contar os testes de um projeto por nível e propor o que mover para baixo | começada |
| 6 | Testes de integração e de contrato | Integração com banco e serviços, contrato guiado pelo consumidor | Vocke (citado; resto não lido); CS2023 SE-Validation item 4 (lido) | Escrever um teste de contrato entre o frontend e uma API do Engine | começada |
| 7 | Testes de ponta a ponta e de interface | Fluxos completos no navegador, estados de carregando, erro e vazio | Vocke (segunda mão) | Automatizar com Playwright o fluxo principal de um app e os estados de erro e vazio | por estudar |
| 8 | Relato e gestão de defeitos | Reprodutibilidade, gravidade, prioridade e rastreio | CS2023 SE-Validation item 8e (lido); ISTQB CTFL 4.0.1, seção 5.5 (lido) | Reescrever três bugs antigos no formato de relato do Timão, com passos que qualquer um reproduz | começada |
| 9 | Testes no ciclo de desenvolvimento | Revisão de código, automação, teste antes e depois do commit, custo de tempo da suíte | CS2023 SE-Validation item 8 (lido) | Montar a etapa de testes da integração contínua de um repositório e medir quanto tempo leva | começada |
| 10 | Testes de desempenho | Vazão, latência, carga, gargalos e incerteza da medida | CS2023 SE-Validation item 12 (lido) | Medir a latência de um endpoint com e sem carga e mostrar a variação com intervalo de confiança | começada |
| 11 | Concorrência e assincronia | Condições de corrida, testes não determinísticos | CS2023 SE-Validation item 13 (lido, só o título) | Achar e estabilizar um teste intermitente, explicando a causa | por estudar |
| 12 | Ferramentas de análise | Análise estática, fuzzing, sanitizers | CS2023 SE-Validation item 10 (lido) | Rodar análise estática e um fuzzer simples num parser do projeto e triar os achados | começada |
| 13 | Normas e certificação (complementar) | Vocabulário, níveis e processo de teste padronizados | ISTQB CTFL 4.0.1 (seções 1.3, 2.2.1, 4.2 e 5.5 lidas); ISO/IEC/IEEE 29119 (não lido) | Ajustar o formato de relato de bug do Timão aos campos da seção 5.5 e classificar os testes de um projeto pelos níveis da 2.2.1 | começada |
