# Formação do Braum: fontes de verdade

Área: segurança de aplicações, privacidade e proteção de dados (LGPD).
Pesquisa feita em 19/12/2026. Cada fonte está numa única lista, conforme o que foi realmente aberto.
Regra de uso: só o que está em **Lido** pode ser citado como fato. O que está em **De segunda mão** precisa ser confirmado antes de usar. O que está em **Não lido** não pode ser citado como se tivesse sido lido.

## Lido

Abri a página ou o arquivo e li a parte indicada.

### Leis e órgãos oficiais (Brasil)
- **Lei nº 13.709/2018 (LGPD), texto compilado no Planalto**: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
  - **Parte lida:** art. 6º (os dez princípios: finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção, não discriminação, responsabilização), art. 7º (bases legais), art. 11 (dados sensíveis), art. 14 (crianças e adolescentes: consentimento específico e em destaque de pelo menos um dos pais, e não condicionar jogos e aplicativos a dados além do necessário), art. 18 (direitos do titular), art. 37 (registro das operações), art. 38 (relatório de impacto), art. 41 (encarregado), art. 46 (medidas de segurança desde a concepção), art. 48 (comunicação de incidente à ANPD e ao titular) e art. 52 (sanções, multa de até 2% do faturamento limitada a R$ 50 milhões por infração).
- **ANPD, Guia orientativo sobre segurança da informação para agentes de tratamento de pequeno porte (out/2021)**: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte (PDF baixado da mesma página)
  - **Parte lida:** o sumário e a seção 3.2.1 (controle de acesso: autenticação, autorização e auditoria; menor privilégio; não compartilhar contas; trocar senhas padrão; preferir MFA).
  - **Atenção:** o guia sugere exigir caractere especial e outras regras de complexidade na senha. O NIST SP 800-63B-4 (2025), abaixo, proíbe regras de composição. Ao recomendar política de senha, cite os dois e explique a diferença.
- **ANPD, página de materiais educativos e publicações**: https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes
  - **Parte lida:** a lista de guias (agentes de tratamento e encarregado, legítimo interesse, cookies, pequeno porte, aferição de idade, fornecedores de TI, fins acadêmicos, poder público).

### Normas e referências técnicas internacionais
- **OWASP Top 10:2025** (repositório oficial no GitHub, `OWASP/Top10`, pasta `2025/docs/en`): https://github.com/OWASP/Top10
  - **Parte lida:** a introdução inteira. As dez categorias: A01 Broken Access Control, A02 Security Misconfiguration, A03 Software Supply Chain Failures (nova, amplia componentes vulneráveis), A04 Cryptographic Failures, A05 Injection, A06 Insecure Design, A07 Authentication Failures, A08 Software or Data Integrity Failures, A09 Security Logging & Alerting Failures, A10 Mishandling of Exceptional Conditions (nova). Oito vêm dos dados e duas da pesquisa com a comunidade.
- **OWASP ASVS 5.0** (repositório oficial, `OWASP/ASVS`, pasta `5.0/en`): https://github.com/OWASP/ASVS
  - **Parte lida:** o capítulo "What is the ASVS?" (escopo, requisitos verificáveis com "passa ou falha", decisões de segurança documentadas, níveis: L1 com cerca de 20% dos requisitos, L2 para a maioria das aplicações, L3 para quem precisa do nível mais alto) e os títulos dos 17 capítulos, de V1 Encoding and Sanitization a V17 WebRTC.
- **NIST CSF 2.0 (CSWP 29, fev/2024)**: https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
  - **Parte lida:** o resumo e a tabela 1 (as seis funções Govern, Identify, Protect, Detect, Respond e Recover, com as 22 categorias).
- **NIST SP 800-63B-4, Authentication and Authenticator Management (jul/2025)**: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-63B-4.pdf
  - **Parte lida:** a seção 3.1.1.2 (senhas): mínimo de 15 caracteres quando a senha é o único fator e de 8 quando faz parte de MFA; aceitar ao menos 64; aceitar Unicode; **não** impor regras de composição; **não** exigir troca periódica, só quando houver indício de comprometimento; conferir contra uma lista de senhas comuns ou vazadas; sem dica de senha e sem pergunta secreta.
- **NIST SP 800-218, SSDF 1.1**: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf
  - **Parte lida:** a capa e os quatro grupos de práticas: Prepare the Organization (PO), Protect the Software (PS), Produce Well-Secured Software (PW) e Respond to Vulnerabilities (RV).
- **OWASP Cheat Sheet, Threat Modeling**: https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html
  - **Parte lida:** as quatro perguntas do Threat Modeling Manifesto (no que estamos trabalhando, o que pode dar errado, o que vamos fazer, fizemos um bom trabalho), STRIDE e LINDDUN para privacidade.
- **OWASP Cheat Sheet, Password Storage**: https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
  - **Parte lida:** os algoritmos e parâmetros mínimos (Argon2id com 19 MiB, 2 iterações e paralelismo 1; scrypt com N=2^17; bcrypt com fator 10 e limite de 72 bytes; PBKDF2-HMAC-SHA-256 com 600.000 iterações), sal único e pepper.

### Currículos
- **ACM/IEEE-CS/AAAI CS2023, área Security (SEC), versão Gamma**: https://csed.acm.org/wp-content/uploads/2023/09/SEC-Version-Gamma.pdf
  - **Parte lida:** as unidades SEC-Foundations (mentalidade de segurança, princípios de proteção, privacidade, autenticação e autorização, leis e ética) e SEC-Defense (vulnerabilidades comuns, validação de entrada, injeção, componentes de terceiros, testes e fuzzing, análise estática e dinâmica), com os resultados de aprendizagem; os títulos das unidades Cryptography, Engineering, Forensics e Governance.
- **MIT 6.858 Computer Systems Security (outono de 2014, OCW)**: https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/pages/syllabus/ e https://ocw.mit.edu/courses/6-858-computer-systems-security-fall-2014/pages/lecture-notes/
  - **Parte lida:** a ementa (modelos de ameaça, segurança de SO, capacidades, fluxo de informação, protocolos de rede, segurança web; labs que atacam e defendem um servidor web) e a lista das 24 aulas. Ponto da ementa: aprender a atacar para defender, e "tecnicamente possível não quer dizer legal".

## De segunda mão

Vi só no resumo de busca ou numa lista. Não abri a fonte.
- **OWASP ASVS 5.0, requisitos de cada capítulo:** só li os títulos. Antes de citar um requisito, abrir o arquivo do capítulo.
- **NIST CSF 2.0, subcategorias e exemplos de implementação:** ficam na ferramenta de referência do CSF, que não abri.
- **Outros guias da ANPD** (legítimo interesse, cookies, encarregado, aferição de idade): só vi os títulos na lista. A página do guia de cookies abriu sem o conteúdo.

## Não lido

São fontes importantes que não consegui acessar ou ler.
- **Norma:** ABNT NBR ISO/IEC 27001 e 27002 (sistema de gestão e controles de segurança) e ISO/IEC 27701 (privacidade). São pagas.
- **Regulamento:** Resolução CD/ANPD nº 15/2024 (comunicação de incidente de segurança, com prazos). Não abri.
- **Regulamento:** Resolução CD/ANPD nº 2/2022 (agentes de tratamento de pequeno porte). Não abri.
- **Site:** owasp.org/Top10 e asvs.owasp.org, que redirecionam para subdomínios bloqueados nesta sessão. Li o mesmo conteúdo no repositório oficial do GitHub.
- **Livros pagos:** Ross Anderson, *Security Engineering* (3ª ed.); Adam Shostack, *Threat Modeling: Designing for Security*. Se você tiver, me mande o arquivo.
- **Currículos brasileiros de segurança** (USP, UNICAMP, UFPE): não achei ementa em site liberado nesta sessão.
