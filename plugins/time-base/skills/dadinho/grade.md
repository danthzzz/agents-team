# Grade de disciplinas do Dadinho

A grade foi montada a partir dos currículos que li de verdade, listados em [formacao.md](formacao.md):
- Stanford CS229 Machine Learning;
- USP, MAC0460 Introdução ao Aprendizado de Máquina;
- ACM/IEEE-CS/AAAI CS2023, Artificial Intelligence, unidade AI-ML.

Disciplinas marcadas como **complementar** vêm de documentação oficial (Google ML Crash Course, scikit-learn), não de um currículo universitário.

**Situação:**
- **por estudar:** ainda não estudada;
- **começada:** a fonte principal foi lida em parte;
- **concluída:** estudada por inteiro e com o exercício feito.

Nenhuma disciplina está concluída.

| # | Disciplina | O que aprende | Fonte | Exercício prático | Situação |
|---|---|---|---|---|---|
| 1 | Probabilidade e estatística para dados | Distribuições, estimativa, intervalos de confiança, testes de hipótese | Pré-requisito do CS229 (lido); ISLP, início da 13.2, erros tipo I e II e poder (lido); ISLP cap. 13, resto (não lido) | Calcular o intervalo de confiança de uma taxa de conversão real e explicar o que ele diz | começada |
| 2 | Preparação de dados | Ausentes (imputar ou sinalizar), categorias, normalização, dados reais | CS2023 AI-ML item 5 (lido) | Limpar um conjunto real, registrando cada decisão sobre ausentes e o efeito dela | começada |
| 3 | Aprendizado supervisionado | Regressão linear e logística, árvores, SVM, redes neurais | USP MAC0460 (programa lido); CS229 (descrição lida); ISLP caps. 3, 4, 8 e 9 (só o sumário lido) | Treinar regressão logística e árvore no mesmo problema e comparar com um baseline trivial | começada |
| 4 | Sobreajuste, viés e variância | Erro de treino e de teste, regularização, complexidade do modelo | USP MAC0460 item 4 (lido); CS2023 AI-ML item 4 (lido); ISLP, seção 2.2.2 (lida) | Traçar o erro de treino e de validação conforme a complexidade cresce e escolher o ponto | começada |
| 5 | Validação honesta (complementar) | Treino, validação e teste; validação cruzada; estratificação; grupos; séries temporais | Google ML, Dividing datasets (lido); scikit-learn, Cross-validation (lido); ISLP, seções 5.1.3 e 5.1.4 (lidas) | Avaliar um modelo de previsão com TimeSeriesSplit e mostrar a diferença para um k-fold comum | começada |
| 6 | Vazamento de dados (complementar) | Informação do futuro ou do teste entrando no treino; Pipeline | scikit-learn, Common pitfalls (lido) | Achar e corrigir um vazamento num notebook, mostrando a métrica antes e depois | começada |
| 7 | Métricas de avaliação | Métricas de classificação e regressão; escolher a que importa para a decisão | CS2023 AI-ML item 7 (lido) | Para um problema desbalanceado, comparar acurácia, precisão, revocação e explicar qual usar | começada |
| 8 | Aprendizado não supervisionado | Agrupamento e redução de dimensão | CS229 (descrição lida); USP MAC0460 item 3.5 (lido) | Agrupar clientes de um conjunto público e dizer se os grupos fazem sentido de negócio | começada |
| 9 | Teoria da generalização | Espaço de hipóteses, dimensão VC, "não existe almoço grátis" | USP MAC0460 item 5 (lido); CS2023 AI-ML item 2 (lido); Abu-Mostafa (não lido) | Explicar com um exemplo do projeto por que mais dados ou um modelo mais simples ajudariam | começada |
| 10 | Experimentos A/B | Desenho, tamanho de amostra, leitura do resultado e armadilhas | Kohavi (não lido) | Desenhar um teste A/B: hipótese, métrica, amostra necessária e regra de parada definida antes | por estudar |
| 11 | Métricas de produto e KPIs | Fórmula, fonte, granularidade e dono de cada métrica | Skill `analytics-office:kpi-contract` | Contrato de métrica do indicador principal de um produto, com o Rafiki | por estudar |
| 12 | Ética e viés em dados | Viés de dados, de algoritmo e de avaliação; casos reais | CS2023 AI-ML item 9 (lido) | Verificar se o erro de um modelo é parecido entre grupos e relatar a diferença | começada |
