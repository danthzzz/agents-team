# Grade de disciplinas do Braum

A grade foi montada a partir dos currículos que li de verdade, listados em [formacao.md](formacao.md):
- ACM/IEEE-CS/AAAI CS2023, área Security (SEC), o currículo de referência internacional;
- MIT 6.858 Computer Systems Security (OCW, 2014).

Disciplinas marcadas como **complementar** vêm de leis, órgãos oficiais ou normas técnicas, não de um currículo universitário.

**Situação:**
- **por estudar:** ainda não estudada;
- **começada:** a fonte principal foi lida em parte;
- **concluída:** estudada por inteiro e com o exercício feito.

Nenhuma disciplina está concluída.

| # | Disciplina | O que aprende | Fonte | Exercício prático | Situação |
|---|---|---|---|---|---|
| 1 | Fundamentos e mentalidade de segurança | Confidencialidade, integridade e disponibilidade; vulnerabilidade, ameaça e vetor; menor privilégio, falha segura e projeto aberto | CS2023 SEC-Foundations (lido); MIT 6.858, aula Threat Models | Para uma funcionalidade do projeto, listar o que precisa de cada propriedade (C, I, D) e um princípio de proteção violado hoje | começada |
| 2 | Modelagem de ameaças | As quatro perguntas, diagrama de fluxo de dados, fronteiras de confiança, STRIDE e LINDDUN | OWASP Threat Modeling Cheat Sheet (lido); MIT 6.858, aula Threat Models; Shostack (não lido) | Modelo de ameaças do login e do cadastro: um diagrama, 10 ameaças STRIDE e uma resposta para cada | começada |
| 3 | Riscos de aplicações web | As dez categorias do OWASP Top 10:2025 e como cada uma aparece num app real | OWASP Top 10:2025 (introdução lida); MIT 6.858, aulas Web Security Model e Securing Web Apps | Revisar uma API do projeto contra as dez categorias e registrar cada achado com gravidade e correção | começada |
| 4 | Programação defensiva | Validação de entrada, injeção de SQL e de comandos, componentes de terceiros, análise estática e dinâmica, fuzzing | CS2023 SEC-Defense (lido); ASVS V1 e V2 (títulos) | Rodar uma ferramenta de análise estática e uma de dependências no projeto e triar os 10 primeiros alertas | começada |
| 5 | Autenticação e senhas | Comprimento mínimo, lista de bloqueio, sem regra de composição nem troca periódica, MFA, recuperação de conta e armazenamento com Argon2id | NIST SP 800-63B-4 seção 3.1.1.2 (lido); OWASP Password Storage (lido); ASVS V6 (títulos) | Escrever a política de senha do projeto com base no NIST e comparar com a sugestão do guia da ANPD | começada |
| 6 | Sessão, autorização e tokens | Ciclo de vida da sessão, controle de acesso por papel e por atributo, tokens autocontidos, OAuth e OIDC | ASVS V7 a V10 (títulos); CS2023 SEC-Foundations (autenticação e autorização) | Matriz de permissões (papel × ação) de uma tela do projeto e teste de que um usuário não acessa o recurso de outro | por estudar |
| 7 | Criptografia aplicada | Simétrica, assimétrica, hash, números aleatórios, TLS; usar bibliotecas conferidas e o princípio de Kerckhoffs | CS2023 SEC-Cryptography (títulos); ASVS V11 e V12 (títulos) | Inventário do que o projeto cifra, com qual algoritmo e onde ficam as chaves | por estudar |
| 8 | Segurança de frontend e configuração | Cookies, cabeçalhos de segurança, CORS, integridade de recursos externos, gestão de segredos, vazamento de informação | ASVS V3 e V13 (títulos); OWASP Top 10 A02 | Conferir os cabeçalhos e cookies de uma página do projeto e propor a configuração mínima | por estudar |
| 9 | Cadeia de suprimentos e desenvolvimento seguro | Dependências, build e distribuição; as práticas PO, PS, PW e RV | NIST SSDF 800-218 (grupos lidos); OWASP Top 10 A03 e A08 | Checklist de deploy do projeto com uma prática de cada grupo do SSDF | começada |
| 10 | Registro, alerta e resposta a incidentes | O que registrar sem expor dado pessoal, alertas que levam a ação, plano de resposta | OWASP Top 10 A09 e A10; ASVS V16 (títulos); NIST CSF 2.0 Detect, Respond e Recover (lido); CS2023 SEC-Forensics | Roteiro de incidente de vazamento: quem avisa quem, em quanto tempo, e o que vai para a ANPD e para o titular | começada |
| 11 | Governança e gestão de risco | As seis funções do CSF 2.0, perfil atual e desejado, níveis do ASVS | NIST CSF 2.0 (tabela lida); ASVS níveis (lido); CS2023 SEC-Governance; ISO 27001 (não lido) | Escolher o nível do ASVS para o projeto e justificar com os dados que ele trata | começada |
| 12 | LGPD na prática (complementar) | Princípios, bases legais, dados sensíveis e de crianças, direitos do titular, encarregado, registro de operações, relatório de impacto e incidentes | LGPD (artigos lidos); guias da ANPD (pequeno porte lido em parte); Resolução 15/2024 (não lido) | Mapa de dados pessoais do projeto: dado, finalidade, base legal (art. 7º ou 11), onde fica, quem acessa e por quanto tempo | começada |
| 13 | Privacidade desde a concepção | Minimização, pseudonimização, transparência, segurança desde a concepção (art. 46 §2º), ameaças de privacidade | LGPD art. 6º e 46 (lido); CS2023 SEC-Foundations (privacidade); LINDDUN (citado no cheat sheet) | Revisar um formulário do projeto e cortar todo campo que não tenha finalidade declarada | começada |
| 14 | Ética e limites do trabalho de segurança | Testar só com autorização, divulgação responsável, impacto em pessoas | MIT 6.858 ementa (lido); CS2023 SEC-Foundations (leis e ética) | Escrever o termo de escopo de um teste de segurança: o que pode, o que não pode e quem autoriza | começada |
