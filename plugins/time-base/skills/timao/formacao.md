# Formação do Timão: fontes de verdade

Área: teste de software, verificação e validação, qualidade.
Pesquisa feita em 19/12/2026. Cada fonte está numa única lista, conforme o que foi realmente aberto.
Regra de uso: só o que está em **Lido** pode ser citado como fato. O que está em **De segunda mão** precisa ser confirmado antes de usar. O que está em **Não lido** não pode ser citado como se tivesse sido lido.

## Lido

Abri a página ou o arquivo e li a parte indicada.

### Currículos de universidades
- **ACM/IEEE-CS/AAAI CS2023, área Software Engineering, unidade SE-Validation (versão Gamma)**: https://csed.acm.org/wp-content/uploads/2023/09/SE-Version-Gamma.pdf
  - **Parte lida:** a unidade inteira. Verificação ("estamos construindo certo?") e validação ("construímos a coisa certa?"); objetivos do teste (usabilidade, confiabilidade, conformidade, desempenho, segurança); tipos (unidade, integração, validação, sistema); no código de teste, mais repetição é aceitável (DAMP em vez de DRY); planejamento e geração de casos, cobertura de código e de ambiente, dados de teste; TDD, mocks e injeção de dependência; caixa-preta e caixa-branca; revisão de código, automação, testes antes e depois do commit, rastreio e priorização de defeitos com reprodutibilidade; testes de desempenho, concorrência e de artefatos que não são código.
- **MIT 6.005 Software Construction (primavera de 2016), Reading 3: Testing**: https://ocw.mit.edu/ans7870/6/6.005/s16/classes/03-testing/
  - **Parte lida:** objetivos e a parte central da leitura. Programar com o teste antes; particionar o espaço de entrada em subdomínios e escolher um representante de cada; incluir as fronteiras, porque os bugs se concentram nelas; medir a suíte pela cobertura; caixa-preta e caixa-branca; testes de unidade e de integração; regressão automatizada.

### Normas e certificações
- **ISTQB, Certified Tester Foundation Level Syllabus v4.0.1 (2024)**: https://istqb.org/certifications/certified-tester-foundation-level-ctfl-v4-0/ (PDF baixado do link oficial de download da página)
  - **Parte lida:** o sumário; a seção 1.3, com os sete princípios (o teste mostra a presença de defeitos, não a ausência; teste exaustivo é impossível; testar cedo economiza; defeitos se agrupam; testes se desgastam; o teste depende do contexto; a falácia da ausência de defeitos, pois verificar não basta e é preciso validar); a seção 2.2.1, com os níveis (componente, integração de componentes, sistema, integração de sistemas e aceite, incluindo UAT, alpha e beta); o início da 4.2, com as técnicas de caixa-preta (partição de equivalência, valor-limite, tabela de decisão, transição de estados; uma partição não pode se sobrepor a outra nem ficar vazia); e a 5.5, com a gestão de defeitos (fluxo da descoberta ao fechamento e o que um relato de defeito contém: identificador, título, data e autor, objeto e ambiente, contexto e descrição para reproduzir).

### Autores e referências da área
- **Ham Vocke, The Practical Test Pyramid (martinfowler.com)**: https://martinfowler.com/articles/practical-test-pyramid.html
  - **Parte lida:** a introdução e a seção sobre a pirâmide. A pirâmide de Mike Cohn tem três camadas; os nomes das camadas importam menos que duas regras: escrever testes de granularidades diferentes e, quanto mais alto o nível, menos testes. Evitar o "cone de sorvete" (muitos testes de ponta a ponta, lentos e difíceis de manter). Testes de contrato guiados pelo consumidor (CDC) para integrar serviços.

## De segunda mão

Vi só no resumo de busca ou numa lista. Não abri a fonte.
- **Restante do artigo de Ham Vocke** (exemplos de testes de unidade, integração, contrato, UI e ponta a ponta numa aplicação Spring): só li a introdução e a pirâmide.
- **Demais leituras do MIT 6.005** (especificações, código à prova de erros, depuração): o índice de leituras abriu quase vazio no texto extraído.

## Não lido

São fontes importantes que não consegui acessar ou ler.
- **Restante do syllabus do ISTQB CTFL v4.0.1** (testes estáticos e revisões, caixa-branca, técnicas baseadas em experiência, planejamento e riscos, automação): está baixado, mas ainda não li.
- **SWEBOK V4, cap. 5 Software Testing:** sei o título pela página oficial (ver a formação do Stark), mas não abri o PDF.
- **Normas:** ISO/IEC/IEEE 29119 (teste de software). É paga.
- **Livros pagos:** Aniche, *Effective Software Testing* (bibliografia da USP MAC0332); Crispin e Gregory, *Agile Testing*; Beck, *Test-Driven Development: By Example*. Se você tiver, me mande o arquivo.
- **Currículos brasileiros de teste de software:** não achei ementa específica em site liberado nesta sessão.
