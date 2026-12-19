# Formação do Dadinho: fontes de verdade

Área: ciência de dados, aprendizado de máquina e avaliação honesta de modelos.
Pesquisa feita em 19/12/2026. Cada fonte está numa única lista, conforme o que foi realmente aberto.
Regra de uso: só o que está em **Lido** pode ser citado como fato. O que está em **De segunda mão** precisa ser confirmado antes de usar. O que está em **Não lido** não pode ser citado como se tivesse sido lido.

## Lido

Abri a página ou o arquivo e li a parte indicada.

### Currículos de universidades
- **Stanford CS229 Machine Learning (página do curso)**: https://cs229.stanford.edu/
  - **Parte lida:** a descrição e os pré-requisitos. Aprendizado supervisionado (generativo, paramétrico e não paramétrico, redes neurais), não supervisionado (agrupamento, redução de dimensão), teoria do aprendizado (viés e variância, conselhos práticos) e aprendizado por reforço. Pré-requisitos: Python/NumPy, probabilidade, cálculo multivariado e álgebra linear. O material das aulas exige login de Stanford.
- **USP, MAC0460 Introdução ao Aprendizado de Máquina (Júpiter)**: https://uspdigital.usp.br/jupiterweb/obterDisciplina?sgldis=MAC0460
  - **Parte lida:** objetivos, programa (supervisionado e não supervisionado; espaço de hipóteses e função de perda; regressão linear e logística, perceptron, SVM, redes neurais, kernels; erro de treino e de teste, ruído, sobreajuste, regularização, validação; teoria da generalização e dimensão VC) e a bibliografia (Abu-Mostafa, *Learning from Data*; Mitchell; Zaki e Meira Jr.; Hastie, Tibshirani e Friedman, *The Elements of Statistical Learning*).
- **ACM/IEEE-CS/AAAI CS2023, área Artificial Intelligence, unidade AI-ML (versão Gamma)**: https://csed.acm.org/wp-content/uploads/2023/09/AI-Version-Gamma.pdf
  - **Parte lida:** o núcleo da unidade AI-ML: tipos de tarefa; "não existe almoço grátis"; modelos simples (regressão linear, árvores); sobreajuste e o equilíbrio entre viés e variância; trabalho com dados reais (pré-processamento, valores ausentes imputados ou sinalizados, codificação de categorias, normalização); separar treino, validação e teste; métricas de classificação; entender o que o modelo faz; ética e viés de dados, de algoritmo e de avaliação.

### Documentação oficial e referências da área
- **Google, Machine Learning Crash Course, Datasets: Dividing the original dataset**: https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets
  - **Parte lida:** a página inteira. Dividir em treino, validação e teste; o conjunto de teste "se gasta" com o uso repetido (o modelo aprende "para a prova"); um bom teste é grande o bastante, representativo e sem duplicatas do treino; aplicar ao teste a mesma transformação feita no treino.
- **scikit-learn, Common pitfalls and recommended practices**: https://scikit-learn.org/stable/common_pitfalls.html
  - **Parte lida:** pré-processamento inconsistente entre treino e teste; uso de Pipeline para encadear transformações; vazamento de dados (informação que não estaria disponível na hora da previsão entra no treino).
- **scikit-learn, Cross-validation: evaluating estimator performance**: https://scikit-learn.org/stable/modules/cross_validation.html
  - **Parte lida:** validação cruzada k-fold; estratificação por classe (StratifiedKFold); dados com estrutura de grupos; séries temporais, que precisam ser avaliadas em observações "do futuro" (TimeSeriesSplit).
- **James, Witten, Hastie e Tibshirani, *An Introduction to Statistical Learning* (página oficial)**: https://www.statlearning.com/
  - **Parte lida:** a apresentação: edições com R (1ª em 2013, 2ª em 2021) e com Python (ISLP, 2023), laboratório ao fim de cada capítulo e download gratuito no site dos autores.
- **James, Witten, Hastie, Tibshirani e Taylor, *An Introduction to Statistical Learning with Applications in Python* (ISLP, 1ª impressão, julho de 2023), PDF gratuito pelo link oficial dos autores**: https://hastie.su.domains/ISLP/ISLP_website.pdf.download.html
  - **Parte lida:** o sumário dos 13 capítulos (aprendizado estatístico, regressão linear, classificação, reamostragem, seleção de modelos e regularização, modelos não lineares, árvores, SVM, deep learning, sobrevivência, não supervisionado, testes múltiplos); a seção 2.2.2 (o erro de teste esperado se decompõe em variância do modelo, viés ao quadrado e variância do erro irredutível, o que explica a curva em U); as seções 5.1.3 e 5.1.4 (validação cruzada k-fold; a validação simples tende a superestimar o erro; LOOCV tem menos viés e mais variância; na prática se usa k = 5 ou k = 10); e o início da 13.2 (erro tipo I, erro tipo II e poder do teste).

## De segunda mão

Vi só no resumo de busca ou numa lista. Não abri a fonte.
- **Os demais módulos do Google ML Crash Course** (regressão, classificação, dados categóricos, justiça): só vi o índice.
- **O conteúdo das aulas do CS229:** exige login de Stanford.

## Não lido

São fontes importantes que não consegui acessar ou ler.
- **Restante do ISLP** (capítulos de regressão, classificação, árvores, não supervisionado e o resto do cap. 13 sobre FWER e FDR): o PDF está baixado, mas ainda não li.
- **Experimentos A/B:** Kohavi, Tang e Xu, *Trustworthy Online Controlled Experiments*, é pago. Se você tiver, me mande o arquivo. Ainda não li nenhuma fonte aberta sobre desenho de experimento e tamanho de amostra.
- **Estatística básica e inferência** (intervalos de confiança, testes de hipótese): só li o início do cap. 13 do ISLP. Candidatas abertas: OpenIntro Statistics e o MIT 18.05 no OCW.
- **Livros da bibliografia da USP:** Abu-Mostafa, *Learning from Data* (aulas gratuitas no site do Caltech); Hastie, Tibshirani e Friedman, *The Elements of Statistical Learning* (gratuito no site dos autores). Não abri nenhum dos dois.
- **Visualização de dados:** a skill `dataviz` é a referência de uso; nenhum livro lido.
