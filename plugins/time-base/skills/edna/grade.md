# Grade de disciplinas da Edna

A grade foi montada a partir dos currículos que li de verdade, listados em [formacao.md](formacao.md):
- Stanford CS 147 (2025);
- MIT 6.813/6.831 (2018), 6.831 OCW (2011) e 6.4500 Design for the Web;
- UNICAMP MC986A (2025);
- UFPR CI1350 (2021);
- PUC-Rio INF1403;
- ACM/IEEE-CS/AAAI CS2023, área de IHC, que é o currículo de referência internacional (veja o mapa no fim).

Disciplinas marcadas como **complementar** vêm de órgãos oficiais ou de referências técnicas, não de um currículo universitário.

**Situação:**
- **por estudar:** ainda não estudada;
- **começada:** a fonte principal foi lida em parte;
- **concluída:** estudada por inteiro e com o exercício feito.

Nenhuma disciplina está concluída.

| # | Disciplina | O que aprende | Fonte | Exercício prático | Situação |
|---|---|---|---|---|---|
| 1 | Fundamentos de IHC | Interface, interação e affordance; qualidade de uso: usabilidade, acessibilidade e comunicabilidade | UFPR CI1350; PUC-Rio INF1403; Barbosa & Silva (não lido) | Escolher um app do dia a dia e descrever, em uma página, as affordances e os problemas de qualidade de 3 telas | por estudar |
| 2 | Fatores humanos e cognição | Percepção, atenção, memória e erros, vieses cognitivos, e como isso vira regra de interface | Stanford CS147 (Human Abilities); UNICAMP (Aspectos Cognitivos); MIT 6.831; CS2023 HCI-User 3 | Para uma tela de cadastro, listar onde ela exige memória do usuário e propor como trocar memória por reconhecimento | por estudar |
| 3 | Descoberta e pesquisa com usuários | Needfinding, investigação contextual, entrevista, questionário, personas, mapa de empatia, jornada | Stanford CS147 (A1, Holtzblatt & Beyer); UNICAMP (Coleta de Dados); CS2023 HCI-User 1–2 | Roteiro de entrevista com 8 perguntas abertas e um mapa de dores a partir de 3 entrevistas reais | por estudar |
| 4 | Definição e ideação | Ponto de vista (POV), perguntas "como poderíamos" (HMW), brainstorming, vídeo-conceito | Stanford CS147 (A2, A4) | 3 POVs, 10 HMWs e 15 ideias para um problema real do projeto, escolhendo 3 com justificativa | por estudar |
| 5 | Prototipagem em fidelidades | Papel, média e alta fidelidade, storyboard; quando usar cada uma | Stanford CS147 (A5, A6, A8); MIT 6.4500; Buxton, Snyder (não lidos) | O mesmo fluxo em papel (foto), em wireframe e em protótipo navegável, registrando o que mudou em cada um | por estudar |
| 6 | Princípios de usabilidade | Aprendibilidade, eficiência, segurança contra erros, visibilidade, consistência | MIT 6.4500 e 6.813/6.831 | Revisar um formulário existente com esses 5 princípios e entregar antes e depois | por estudar |
| 7 | Avaliação heurística | As 10 heurísticas de Nielsen; avaliação individual e consolidação com gravidade | NN/g (lido); Stanford CS147 (A7, A9); MIT | Avaliação heurística de uma tela do projeto: um problema por linha, heurística violada, gravidade de 0 a 4 e correção sugerida | começada |
| 8 | Testes com usuários e análise | Avaliação formativa e somativa, planejamento do estudo, métodos qualitativos e quantitativos, ética e dados sensíveis | Stanford CS147 (Usability Testing); UNICAMP (Avaliação, Coleta e Análise de Dados); MIT 6.831 (Experiment Analysis); CS2023 HCI-Evaluation | Teste com 5 pessoas e 3 tarefas: taxa de sucesso, tempo, erros e as 3 mudanças prioritárias | por estudar |
| 9 | Design visual e de informação | Hierarquia, grid, alinhamento, contraste, cor | Stanford CS147 (Visual Information Design); MIT 6.4500 (Graphic Design, Color); Mullet & Sano (não lido) | Redesenhar uma tela densa usando grid de 8 px, no máximo 3 níveis de hierarquia e uma paleta com contraste conferido | por estudar |
| 10 | Tipografia | Tamanho, entrelinha, comprimento de linha, pares de fontes, ênfase | MIT 6.4500 (Typography); Butterick (lido) | Escala tipográfica do projeto (corpo entre 15 e 25 px, entrelinha de 120 a 145%, linha de 45 a 90 caracteres) aplicada a uma página de texto | começada |
| 11 | Design systems e padrões | Tokens, componentes, padrões de design, atomic design | Stanford CS147 (Design Systems Workshop, Design Patterns); Atomic Design (lido em parte); GOV.BR-DS (segunda mão) | Inventário de componentes do projeto classificado em átomos, moléculas e organismos, com 5 tokens de cor e 4 de espaçamento | começada |
| 12 | Acessibilidade e design universal | Os 4 princípios, as 13 diretrizes e os 87 critérios da WCAG 2.2 (níveis A, AA e AAA); ARIA só quando o HTML não basta; as 45 recomendações do eMAG 3.1 e os elementos padronizados do governo; design universal e inclusivo | WCAG 2.2 (enunciados lidos); APG e MDN (lidos em parte); eMAG 3.1 (lido em parte); MIT 6.4500 (Universal Web Design); UFPR; CS2023 HCI-Accessibility; LBI art. 63 (não lido) | Auditoria de uma página: navegar só pelo teclado, conferir nomes acessíveis, contraste de 4,5:1, foco visível e não encoberto, área de toque de 24×24 px e reflow em 320 px, e listar cada falha com o critério WCAG e a recomendação eMAG | começada |
| 13 | Estrutura e estilo na web | HTML semântico, CSS (cascata, box model), layout (flex e grid), responsividade e meta viewport | MIT 6.4500 (HTML, CSS, Layout); MIT 6.831 (layout); MDN (Flexbox, Grid e Responsive lidos em parte) | Montar uma tela do projeto só com HTML semântico e CSS, sem framework, responsiva de 320 px a 1440 px | começada |
| 14 | JavaScript e arquitetura de interface | DOM, eventos, JS assíncrono, reatividade, MVC e entrada e saída | MIT 6.4500 (JS, Events, Async, Vue); MIT 6.813/6.831 (MVC, input, output) | Componente com estado (busca com filtro) tratando carregando, erro e vazio, com o estado separado da renderização | por estudar |
| 15 | Feedback, animação e visualização | Feedback de sistema, animação com propósito, visualização de dados | MIT 6.4500 (Animation & Feedback, Data Visualization); MIT 6.831 (Information Visualization) | Microinterações de salvar (carregando, sucesso, erro) que respeitem `prefers-reduced-motion`, e um gráfico simples com legenda acessível | por estudar |
| 16 | Ética, responsabilidade e IA | Design socialmente consciente, participativo e sensível a valores; partes interessadas diretas e indiretas; persuasão e dano; design para e com IA | UNICAMP (Interação Social, Ética); UFPR (Ética, Design Participativo); MIT 6.4500 (Design for AI); Stanford (HAI); CS2023 HCI-Accountability e HCI-SEP | Revisar uma funcionalidade com IA: o que o usuário controla, como ele entende o erro e quem fica de fora | por estudar |
| 17 | Desempenho percebido (complementar) | Core Web Vitals (LCP, INP, CLS) e como o design afeta cada um | web.dev (lido) | Medir uma página do projeto e propor uma mudança de design para cada métrica fora do limite | começada |
| 18 | Princípios de serviço digital (complementar) | Começar pela necessidade, fazer menos, iterar, servir a todos | GOV.UK Design Principles (títulos lidos) | Aplicar os 11 princípios a um fluxo do projeto e cortar o que não atende a necessidade de ninguém | começada |

## Mapa com o CS2023 (ACM/IEEE-CS/AAAI)
| Unidade do CS2023 | Horas (CS Core / KA Core) | Disciplinas da grade |
|---|---|---|
| Understanding the User | 2 / 5 | 2, 3 |
| Accountability and Responsibility in Design | 2 / 2 | 16 |
| Accessibility and Inclusive Design | 2 / 2 | 12 |
| Evaluating the Design | 1 / 2 | 7, 8 |
| System Design | 1 / 5 | 5, 6, 9, 11, 13, 14 |
| Society, Ethics and Professionalism | (parte do total) | 16 |

## Próximos passos de estudo
1. Ler os documentos "Understanding" dos critérios AA da WCAG 2.2 e as seções 1, 2, 3, 5 e 6 do eMAG 3.1 (disciplina 12).
2. Ler as páginas da MDN sobre JavaScript (DOM, eventos, assíncrono) (disciplina 14).
3. Tentar de novo os Referenciais de Formação da SBC e o artigo de currículos de IHC da PUCRS, cujos servidores recusaram a conexão.
4. Conseguir os livros-texto que estão em **Não lido**, enviados pelo usuário, começando por Barbosa et al. (2021) e Rogers, Sharp & Preece (2023).
5. Fazer os exercícios num projeto real e só então marcar cada disciplina como concluída.
