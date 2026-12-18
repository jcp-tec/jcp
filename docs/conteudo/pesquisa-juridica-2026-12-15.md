# Pesquisa jurídica em fontes públicas (15/12/2026)

> **Aviso.** Tudo neste arquivo é **proposta para revisão do jurídico/DPO**, não conclusão jurídica definitiva. Nada aqui altera o site.
> Citei só fontes que abri nesta sessão (acesso em 15/12/2026). Onde só vi um resultado de busca ou não consegui abrir o texto, está escrito **"não confirmado"**. As buscas na web usaram só perguntas genéricas (sem nome da empresa, CNPJ, e-mail ou pessoas).
> Limitação técnica: a ferramenta de leitura devolve resumos do conteúdo das páginas; as citações literais abaixo foram limitadas em tamanho e o planalto.gov.br devolve acentos corrompidos. Conferir o texto oficial na revisão.
> Graus de confiança: **Alta** = texto de norma ou página oficial aberta; **Média** = fonte aberta mas interpretação/aplicação ao caso é minha; **Baixa** = só busca/memória, sem fonte aberta.

## Tabela-resumo

| Item | Proposta (resumo) | Fonte principal | Confiança | Marcador do site que resolve |
|---|---|---|---|---|
| A. Bases legais (site) | Contato/propostas: art. 7º V (pedido do titular, procedimentos preliminares) com IX de reserva; idioma: provável fora do escopo do LGPD ou IX; entrega do site/anti-spam/SEO: IX (LIA simples); equipe e depoimento: consentimento (I) ou V para a equipe | LGPD art. 7º; ANPD guia de legítimo interesse (via notícia) | Média | privacy.html:117-122 |
| A. Bases legais (Ferramenta) | Pedir/aprovar/publicar: IX (ou V, se vínculo contratual com a equipe); fila e log: IX; leitura do histórico do Slack: IX com LIA e redução de escopo (ponto mais frágil); terceiros citados em posts: consentimento ou IX com LIA | LGPD art. 7º, art. 10 | Média/Baixa (Slack) | privacy-social-posting-tool.html:73, 78, 89 |
| B. Prazo de resposta a titulares | LGPD: confirmação/acesso simplificado imediato; declaração completa em até 15 dias (art. 19 II); demais direitos "nos prazos do regulamento" (art. 18 §5º; regulamento específico não localizado). GDPR: 1 mês, prorrogável por mais 2 (art. 12(3)). Proposta: 15 dias, e 1 mês para pedidos da UE | LGPD art. 18, 19; GDPR art. 12(3) | Alta (texto) | privacy.html:206 |
| C. Incidente | ANPD e titulares em 3 dias úteis (Res. CD/ANPD 15/2024, arts. 6 e 9, conforme página da ANPD); complemento em até 20 dias úteis; GDPR: 72 h à autoridade (art. 33), titulares sem demora se risco elevado (art. 34) | gov.br/anpd; GDPR art. 33, 34 | Alta (prazos); Média (gatilho) | privacy.html:187 |
| D. Transferência internacional | Mecanismos LGPD art. 33 (adequação, cláusulas-padrão, etc.); Res. 19/2024: cláusulas-padrão sem alteração (Anexo II). Fornecedores: Google (DPF/SCC), Hostinger (SCC no DPA, servidores em vários países), Slack (SCC, DPF via Salesforce), LinkedIn (SCC/DPF), Meta (SCC; no Brasil, cláusulas da ANPD), Unsplash (sem mecanismo nomeado), n8n (onde estiver hospedado) | Ver seção D | Média | privacy.html:151-155, 133; posting-tool:103 |
| E. GDPR | Aplicabilidade provável via art. 3(2)(a) se houver oferta a pessoas na UE; representante (art. 27) é exigido salvo exceção 27(2); a UE adotou decisão de adequação para o Brasil (jan/2026), relevante para o fluxo UE para Brasil; Google Fonts: decisão LG München I de 20/01/2022 (EUR 100) | GDPR art. 3, 27; Comissão Europeia; gesetze-bayern.de | Média | privacy.html:157, 208; posting-tool:138 |
| F. Crianças | Site B2B: manter aviso de público-alvo; art. 14 só se houver tratamento de dados de menores; procedimento: apagar e avisar | LGPD art. 14 | Média | privacy.html:215 |
| G. Cookies/armazenamento | Frase "não exibimos banner" é defensável só se o `jcp-lang` for gravado após escolha do usuário; gravação automática desde o 1º acesso é o ponto fraco | ePrivacy art. 5(3) (texto **não confirmado** em fonte oficial aberta); ANPD guia de cookies (não aberto) | Baixa/Média | privacy.html:162-167 |
| H. Retenção | Marco Civil art. 15 (6 meses) e art. 13 (1 ano) têm aplicação duvidosa a um site institucional; LGPD art. 15/16: eliminar quando a finalidade acabar. n8n: padrão de 14 dias de execuções (self-hosted, a confirmar). Prazos de mensagens de contato: escolha interna | Marco Civil; LGPD; docs n8n | Média | privacy.html:95, 174-177; posting-tool:110-111 |
| Não respondível por pesquisa | DPO, data de vigência, canal de titulares, DPAs assinados, configuração do n8n/Slack | n/a | n/a | privacy.html:81-82, 223-224, 233-234; posting-tool:104, 117-120, 129, 136-137 |

---

## A) Bases legais (LGPD art. 7º)

**Fontes abertas:** LGPD (https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm): art. 7º, I (consentimento), II, V ("quando necessário para a execução de contrato ou de procedimentos preliminares relacionados a contrato ... a pedido do titular"), VI, IX ("quando necessário para atender aos interesses legítimos do controlador ou de terceiro"). Art. 10, caput: legítimo interesse só fundamenta tratamento para finalidades legítimas (restante do art. 10 não reproduzido pela extração; conferir). ANPD, notícia do guia de legítimo interesse (https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-lanca-guia-orientativo-sobre-legitimo-interesse): teste em três fases (finalidade, necessidade, balanceamento e salvaguardas); a hipótese não se aplica a dados sensíveis. O PDF do guia **não foi aberto** (404 e só resultado de busca), então detalhes do guia são "não confirmados".

**Lógica geral (proposta):** o LGPD não exige base específica por tipo de site. As bases mais usadas aqui são: V (quando a pessoa pede algo, como proposta), IX (operar e proteger o próprio site) e I (quando é preciso autorização, como imagem e depoimento). Dados de pessoa jurídica (nome, endereço da empresa) não são dados pessoais; dados de representantes (nome, e-mail, cargo) são.

### A.1 Site (privacy.html:117-122)

| Finalidade | Base proposta | Lógica | Precisa de LIA? |
|---|---|---|---|
| Responder contatos e propostas (117) | Art. 7º, V; reserva: IX | O visitante pede contato/proposta; o tratamento é preliminar a um contrato a pedido dele. Se o pedido vier de empresa e não do titular pessoal, o V pode ser contestado, e o IX cobre. | Só se usar IX |
| Lembrar o idioma (118) | Possivelmente fora do LGPD (dado não sai do aparelho, não identifica) (interpretação minha, **não confirmada**); se tratado como dado pessoal: IX | Funcionalidade de baixo impacto, esperada pelo usuário. Ver também G. | LIA curta, se IX |
| Entregar o site, fontes e imagens, manter funcionando (119) | IX | Servir arquivos exige IP e dados do navegador; segurança e operação. **Exceção a vigiar:** o uso remoto do Google Fonts é a parte mais difícil de justificar na UE (ver E.3); a LIA seria mais fácil de sustentar com fonte hospedada localmente. | Sim, LIA curta |
| Filtrar spam do formulário (120) | IX (ou "sem tratamento", pois o campo oculto é descartado no navegador, conforme o texto do site) | Se nenhum dado chega ao controlador, não há tratamento a justificar. Confirmar com o código. | Só se houver tratamento |
| Apresentar equipe e depoimento (121) | Equipe: V (vínculo contratual) ou I (autorização de imagem); depoimento de cliente: I (consentimento específico, revogável) | Foto, nome e citação de pessoa identificada são dado pessoal e exposição pública; IX é arriscado. Recomendar termo de autorização por escrito com data de término. Direito de imagem no Código Civil: **não confirmado** nesta pesquisa. | LIA só se usar IX |
| Ajudar buscadores (122) | Dados da empresa (nome, endereço, telefone institucional) não são dado pessoal; se o telefone for de pessoa física: IX | Informação institucional pública. | Só se houver dado pessoal |

### A.2 Ferramenta de Postagem (privacy-social-posting-tool.html:73, 78, 89)

| Finalidade | Base proposta | Observações | LIA? |
|---|---|---|---|
| Pedir, aprovar e publicar posts (87, 89) | IX; V se os membros da equipe forem contratados e a ferramenta fizer parte da função | Uso interno por funcionários/sócios, esperado por eles. | Sim, curta |
| Registros de fila e log (79-80, 88) | IX (rastrear status, achar erros, segurança) | Manter só o necessário e por prazo definido (ver H). | Sim, curta |
| Leitura de perfis (nome, usuário, e-mail) e do histórico de mensagens dos canais, públicos e privados (76-78) | IX, com LIA documentada e **redução de escopo** | É o ponto mais frágil: a permissão de ler histórico de canais privados parece maior que a necessidade de "pedir/aprovar posts". Proposta técnica: limitar aos canais da ferramenta e não guardar conteúdo. Se o conteúdo não for guardado nem usado, o texto pode dizer isso (fato interno: **depende de configuração do Slack/n8n**). | Sim, completa (3 fases) |
| Texto/imagens que mostram ou citam terceiros (73) | I (autorização da pessoa) ou IX com LIA; se houver dado sensível (ex.: foto que revele saúde), IX **não** se aplica | Depende de quem aparece nos posts (fato interno). | Sim, se IX |

**Quando exige LIA (proposta):** sempre que a base for IX. A ANPD descreve a LIA em três fases: finalidade legítima e concreta, necessidade (dados mínimos), balanceamento com as expectativas do titular e salvaguardas. Registrar a LIA por finalidade. **Confiança:** Média; a escolha de base é decisão do controlador com o DPO.

---

## B) Prazo de resposta a titulares

- **LGPD art. 19** (fonte aberta, planalto.gov.br): I, confirmação de existência ou acesso "em formato simplificado, imediatamente"; II, "declaração clara e completa" (origem, critérios, finalidade), "no prazo de até 15 (quinze) dias, contado da data do requerimento do titular".
- **LGPD art. 18**: §3º, exercício mediante requerimento expresso; §5º, atendimento "sem custos para o titular, nos prazos e nos termos previstos em regulamento". Não localizei regulamento da ANPD que fixe prazo para os demais direitos (**não confirmado**; o jurídico deve verificar).
- **GDPR art. 12(3)** (https://gdpr-info.eu/art-12-gdpr/): resposta "without undue delay and in any event within one month of receipt", prorrogável por mais dois meses se necessário, com aviso e motivos no primeiro mês.

**Proposta para privacy.html:206:** "Respondemos em até 15 dias contados do pedido. Para pedidos baseados no GDPR, o prazo máximo é de um mês, prorrogável nos casos previstos em lei." Confiança: Alta no texto das normas; o prazo operacional escolhido é decisão interna. Canal de titulares: **depende de fato interno**.

---

## C) Incidente de segurança

- **LGPD art. 48** (aberto): o controlador comunica ANPD e titular de incidente que possa causar risco ou dano relevante; prazo "razoável, conforme definido pela autoridade nacional"; conteúdo mínimo inclui natureza dos dados afetados (§1º, I).
- **ANPD, página de incidentes** (https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca): comunicação à ANPD e aos titulares em **3 dias úteis** (Res. CD/ANPD 15/2024, arts. 6 e 9), por peticionamento eletrônico (SEI!ANPD) pelo encarregado ou representante; comunicação preliminar pode ser complementada em até **20 dias úteis**; comunicação preliminar sozinha não cumpre o art. 48. Conteúdo do aviso ao titular (art. 9): linguagem simples; natureza e categorias dos dados; medidas técnicas; riscos e impactos; motivos de eventual atraso; medidas para reverter; data em que soube; contato (incluindo o encarregado). Preferir comunicação individual pelo canal habitual.
- **Gatilho** (quando o prazo começa e o que é "risco relevante"): a página que abri não detalha; o texto da Res. 15/2024 **não foi aberto**, então o gatilho é **não confirmado**.
- **GDPR** (aberto): art. 33(1): 72 horas, "where feasible", à autoridade competente, com justificativa do atraso; 33(2): operador avisa o controlador sem demora; 33(3): conteúdo mínimo; 33(5): documentar todos os incidentes. Art. 34(1): avisar os titulares sem demora quando houver alto risco; 34(3): dispensas (criptografia, medidas posteriores, esforço desproporcional com comunicado público).

**Proposta para privacy.html:187:** descrever o procedimento em 4 passos (detectar e conter; avaliar o risco; comunicar ANPD e titulares em 3 dias úteis e, se envolver pessoas na UE, a autoridade competente em 72 h; registrar). O plano interno de resposta e o responsável: **depende de fato interno**. Confiança: Alta nos prazos citados.

---

## D) Transferência internacional

**D.1 Norma.** LGPD art. 33 (aberto): I, países/organismos com grau de proteção adequado; II, garantias oferecidas pelo controlador (cláusulas contratuais específicas, cláusulas-padrão, normas corporativas globais, selos, certificados e códigos de conduta; a lista de alíneas não foi reproduzida pela extração, conferir); III a VII, hipóteses específicas; VIII, consentimento específico e em destaque; IX, necessário para atender art. 7º II, V e VI.
**Res. CD/ANPD 19/2024** (página da ANPD https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados): mecanismos: decisão de adequação, cláusulas-padrão (Anexo II, incorporadas **sem modificação**), cláusulas equivalentes, cláusulas específicas (aprovação prévia), normas corporativas globais (nenhuma aprovada). Prazo de adoção das cláusulas-padrão: 12 meses a partir da publicação (agosto de 2025; data exata **não confirmada**). A mesma página lista a União Europeia como adequada para o Brasil (Resolução nº 32/2026, de 26/01/2026; **não abri o texto da resolução**).
**Ponto prático:** o site não "exporta" dados ativamente; o navegador do visitante conecta direto ao terceiro. Para os operadores contratados (hospedagem, Slack) o mecanismo costuma estar no DPA do fornecedor. Se o fornecedor usar SCC da UE e não as cláusulas-padrão da ANPD, o jurídico deve avaliar (a Meta declara usar as da ANPD no Brasil).

**D.2 Fornecedores (o que as políticas públicas dizem)**

| Terceiro | Entidade / país / região | Mecanismo declarado | Fonte aberta | Observação |
|---|---|---|---|---|
| Google (Fonts) | Processamento "em servidores fora do país onde você vive" | EU-US DPF certificado; SCCs; adequação | https://policies.google.com/privacy/frameworks | A FAQ de privacidade do Google Fonts **não foi possível abrir** (página dinâmica); o que o Google Fonts coleta e quanto retém: **não confirmado** |
| Unsplash | Unsplash Inc. e afiliadas; sede **não informada** na política | Não nomeia mecanismo; diz que cumprirá o GDPR "se aplicável" | https://unsplash.com/privacy | Operador de CDN das imagens: **não confirmado**; marcador em privacy.html:132 e 152 permanece "a confirmar" |
| Hostinger | HOSTINGER, UAB (Lituânia); dados tratados no Reino Unido, Países Baixos, Lituânia, Chipre, e servidores também nos EUA, Brasil, Singapura e Indonésia | SCCs da Comissão Europeia (art. 46 GDPR); DPA existe e é aceito eletronicamente via Termos de Serviço, módulos 2/3, com adendo UK | https://www.hostinger.com/legal/privacy-policy ; https://www.hostinger.com/legal/dpa | O local do servidor **do plano contratado** é fato interno. Política não informa prazo de logs |
| Slack | Slack Technologies, LLC (EUA/Canadá) ou Slack Technologies Limited (Irlanda), conforme região do workspace; destinos incluem EUA, Austrália, Canadá, Japão, Índia, Coreia do Sul | SCCs; APEC CBPR/PRP; participa do EU-US DPF via Salesforce (página GDPR); DPA disponível a todos os planos; opção de residência de dados | https://slack.com/trust/privacy/privacy-policy ; https://slack.com/trust/compliance/gdpr | Se a empresa aceitou o DPA e a região do workspace: **fato interno** |
| LinkedIn | LinkedIn Corporation (fora da UE/EEE/Suíça); LinkedIn Ireland para UE; data centers nos EUA | SCCs e DPF (central de ajuda); a política em si cita "mecanismos legalmente previstos" sem nomear | https://www.linkedin.com/legal/privacy-policy ; https://www.linkedin.com/help/linkedin/answer/a1343190 | LinkedIn age como controlador próprio dos dados publicados; não há DPA de operador (a confirmar) |
| Meta (Facebook, Instagram, WhatsApp) | Meta Platforms, Inc. (política); data centers incl. EUA, Irlanda, Dinamarca, Suécia | SCCs da Comissão e de outras autoridades; adequação; no Brasil, "Cláusulas Contratuais Padrão aprovadas pela ANPD" | https://free.facebook.com/privacy/policy/?entry_point=data_policy_redirect (versão pt-BR) | Entidade específica do WhatsApp/Instagram na política: não distinguida na parte que li |
| n8n (auto-hospedado) | Os dados ficam onde a instância roda (banco e pasta do usuário na máquina de hospedagem) | n/a: se a hospedagem for Hostinger, vale o DPA da Hostinger | https://docs.n8n.io/hosting/configuration/environment-variables/deployment/ | A empresa n8n não receberia os dados se a instância for realmente auto-hospedada (**fato interno a confirmar**, inclusive telemetria) |

Confiança: Média (as políticas mudam; revalidar antes de publicar). Marcadores que isso ajuda a preencher: privacy.html:151-155 e 133-134; posting-tool:103. O que **não** dá para preencher por pesquisa: país real do servidor contratado e DPAs de fato assinados.

---

## E) GDPR

**E.1 Aplicabilidade.** Art. 3 (https://gdpr-info.eu/art-3-gdpr/): 3(1) trata de tratamento no contexto de estabelecimento na UE; 3(2) aplica-se a controlador sem estabelecimento na UE quando o tratamento envolve titulares na UE e se relaciona a (a) oferta de bens ou serviços (pago ou não) ou (b) monitoramento de comportamento na UE.
Proposta: (i) **3(1)** só se a empresa tiver estabelecimento na UE (o site exibe telefone +49 e foco europeu, mas isso não prova estabelecimento; fato interno); (ii) **3(2)(a)** é plausível se o site oferece serviços a clientes na UE e os dados forem de pessoas físicas na UE (representantes de empresas contam). O considerando 23 (sinais de direcionamento, como idioma alemão e moeda) **não foi aberto**: não confirmado. O monitoramento 3(2)(b) não parece ocorrer (sem analytics). Conclusão final é do jurídico.

**E.2 Representante na UE (art. 27)** (https://gdpr-info.eu/art-27-gdpr/): obrigatório quando o art. 3(2) se aplica (27(1)); não se aplica ao tratamento ocasional que não envolva categorias especiais ou dados criminais em larga escala e seja improvável gerar risco, nem a autoridades públicas (27(2)); o representante deve estar em um Estado-Membro onde estão os titulares (27(3)) e ser contato para autoridades e titulares (27(4)). Proposta: dado o perfil (dados de contato, sem categoria especial), a exceção 27(2) pode ser invocada, mas "ocasional" é discutível quando o foco comercial é a UE; decisão do jurídico. **Autoridade de controle:** depende do Estado-Membro dos titulares; sem estabelecimento na UE, não localizei fonte aberta sobre o mecanismo de "balcão único" (**não confirmado**).

**E.3 Mecanismo UE para Brasil.** A Comissão Europeia lista o Brasil entre os países com decisão de adequação, art. 45 GDPR; comunicado de 27/01/2026 e decisão de 26/01/2026 (https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en). Isso responde ao [AVALIAR GDPR] de privacy.html:157 quanto ao "mecanismo de transferência UE para o Brasil": **adequação**. O alcance da decisão (todos os controladores privados?) e condições: **não verificado**.

**E.4 Google Fonts.** LG München I, 20/01/2022, Az. 3 O 17493/20 (https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612): a transmissão do IP dinâmico ao Google violou a autodeterminação informativa; sem consentimento; o legítimo interesse (art. 6(1)(f)) foi negado porque a fonte pode ser usada sem conectar ao Google; indenização de **EUR 100** (art. 82 GDPR) e inibitória. É decisão de primeira instância (não vinculante para outros tribunais). Risco em privacy.html: o site usa Google Fonts remoto (linhas 9-11), então o risco existe para visitantes alemães. Mitigação técnica (decisão do dono, fora do escopo desta tarefa): hospedar a fonte Inter no próprio servidor. Confiança: Alta quanto à decisão; Média quanto ao risco prático hoje (não pesquisei jurisprudência posterior).

Marcadores resolvidos em parte: privacy.html:157, 208; posting-tool:138 (para a Ferramenta, a aplicabilidade depende de haver pessoas na UE citadas/retratadas, **fato interno**).

---

## F) Crianças e adolescentes (LGPD art. 14)

Art. 14 (aberto): caput, tratamento de dados de crianças e adolescentes "em seu melhor interesse"; §1º, dados de **crianças** exigem consentimento específico e em destaque de pelo menos um dos pais ou responsável. Nota: o texto que li usa "crianças e adolescentes" no caput e "crianças" no §1º (conferir a redação exata).
Proposta para privacy.html:215: manter "o site não é dirigido a menores" e trocar o marcador por: "Se soubermos que um menor nos enviou dados sem o consentimento de um responsável, eliminaremos esses dados". Se o site for exclusivamente B2B, nenhum fluxo de consentimento parental é necessário (não há coleta dirigida a menores). O Enunciado CD/ANPD sobre bases legais para adolescentes: **não confirmado** (não aberto). Confiança: Média.

---

## G) Cookies e armazenamento local

**O que não consegui confirmar:** (i) o texto de ePrivacy art. 5(3): duas tentativas no EUR-Lex retornaram página vazia, então o que segue vem de resumo genérico e é **não confirmado por fonte oficial aberta**; (ii) o conteúdo do Guia de Cookies da ANPD: a página oficial (https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia_orientativo_cookies_e_protecao_de_dados_pessoais) e o PDF não deram texto legível; só tenho um resumo de resultado de busca (o guia diria que consentimento não é adequado para cookies estritamente necessários, que o legítimo interesse pode servir, que se recomenda informar o usuário, e que os não necessários exigem consentimento prévio com botão de rejeitar no primeiro nível). Tratar como **Baixa** até alguém ler o PDF. (iii) EDPB Guidelines 2/2023 (página aberta só com metadados): se o art. 5(3) alcança local storage: **não confirmado**.

**Análise (proposta):**
1. Pelo resumo, o art. 5(3) exige informação e opção de recusa para armazenar/acessar informação no terminal, com exceção para o estritamente necessário a um serviço **explicitamente solicitado** pelo usuário. A regra é neutra quanto à tecnologia, então `localStorage` tende a entrar no escopo (não confirmado pelo EDPB).
2. **Idioma escolhido pelo usuário** (clique no seletor): enquadra-se bem como preferência solicitada pelo usuário. **Idioma detectado e gravado no primeiro acesso, sem ação do usuário** (o que o site declara em privacy.html:93, 107, 164): é mais frágil, pois o usuário não pediu a gravação.
3. **Frase "não exibimos banner de cookies":** é defensável se (a) a gravação só ocorrer quando o usuário usar o seletor (mudança de código, decisão do dono) ou se o jurídico aceitar a leitura de "estritamente necessário"; (b) o texto explicar o porquê e o que é gravado. Sem isso, a frase afirma ausência de banner como fato e o jurídico deve decidir se basta.
4. Terceiros (Google Fonts, Unsplash, hospedagem) podem definir cookies ou ler dados: confirmar por teste de rede (QA), não por pesquisa. Marcador privacy.html:162, 167.

**Redação alternativa proposta (para o jurídico avaliar):** "Gravamos no seu navegador apenas o idioma em uso (item jcp-lang), para o site abrir no idioma que você escolheu. Não usamos cookies de análise ou publicidade e por isso não exibimos banner de consentimento." (só se a gravação passar a ocorrer após a escolha do usuário; caso contrário, manter a explicação atual e o marcador de avaliação).

---

## H) Retenção

- **Marco Civil art. 15** (https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm): "provedor de aplicações de internet constituído na forma de pessoa jurídica e que exerça essa atividade de forma organizada, profissionalmente e com fins econômicos" deve guardar registros de acesso a aplicações "pelo prazo de 6 (seis) meses". §1º: ordem judicial pode obrigar outros provedores a guardar por tempo certo. Art. 13: registros de **conexão** por 1 ano, para administrador de sistema autônomo (provedor de conexão), e a responsabilidade não pode ser transferida a terceiros (§1º). **Aplicação ao caso (proposta):** um site institucional de consultoria dificilmente é "provedor de aplicações" na definição do art. 15; a obrigação, se existir, recai sobre quem presta a hospedagem. A interpretação é do jurídico (**não confirmada** em doutrina/jurisprudência aberta).
- **LGPD art. 15 e 16** (aberto): término do tratamento quando a finalidade foi alcançada ou os dados deixaram de ser necessários (art. 15, I); eliminação após o término, com conservação autorizada para obrigação legal (16, I), pesquisa (II), transferência a terceiro (III) e uso exclusivo do controlador anonimizado (IV).
- **n8n** (https://docs.n8n.io/hosting/configuration/environment-variables/executions/): padrões documentados: `EXECUTIONS_DATA_PRUNE=true`, `EXECUTIONS_DATA_MAX_AGE=336` (horas, 14 dias), `EXECUTIONS_DATA_PRUNE_MAX_COUNT=10000`. Valor real da instância: **fato interno** (pode ter sido alterado ou o pruning desligado).
- **Práticas comuns** (sem fonte aberta nesta sessão; **Baixa**): mensagens de contato sem contrato: 6 a 12 meses após o último contato, ou até o fim da relação comercial; se virar cliente, prazo do contrato mais prescrição aplicável (o Código Civil e a legislação fiscal **não foram abertos**); logs de servidor: a hospedagem define (a política da Hostinger não indica prazo); logs de aplicação (fila/log da Ferramenta): período curto, como 6 meses (alinhado ao ponto de referência do art. 15 do Marco Civil, sem obrigação), e execuções do n8n: manter o padrão de 14 dias ou documentar a escolha.

**Proposta de texto** (privacy.html:174-177; posting-tool:110): "Mensagens de contato: guardadas por [PREENCHER: X meses] após o último contato, ou enquanto durar a relação comercial; depois, eliminadas." Os prazos exatos são escolha do controlador; a pesquisa só fornece referências.

---

## Itens que dependem de fato interno (não respondidos)

DPO (privacy.html:81-82, 234; posting-tool:129); data de vigência e última atualização (privacy.html:223-224; posting-tool:136-137); canal e responsável por titulares (privacy.html:233); DPAs efetivamente assinados (privacy.html:144; posting-tool:104); região real da hospedagem e do workspace Slack (privacy.html:133, 153; posting-tool:103); configuração do n8n/Slack, acessos e credenciais (posting-tool:117-120); provedor de e-mail da empresa (privacy.html:134, 154, não pesquisado por depender de fato interno); confirmação de que produção = código analisado (privacy.html:128, 162).

## Fontes abertas (acesso em 15/12/2026)

- LGPD: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm (as últimas 25 mil posições do texto não foram lidas)
- Marco Civil: https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm
- GDPR art. 3, 12, 27, 33, 34: https://gdpr-info.eu/art-3-gdpr/ ; /art-12-gdpr/ ; /art-27-gdpr/ ; /art-33-gdpr/ ; /art-34-gdpr/
- ANPD incidentes: https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca
- ANPD transferência internacional: https://www.gov.br/anpd/pt-br/assuntos/assuntos-internacionais/transferencia-internacional-de-dados
- ANPD legítimo interesse (notícia): https://www.gov.br/anpd/pt-br/assuntos/noticias/anpd-lanca-guia-orientativo-sobre-legitimo-interesse
- Comissão Europeia, adequação: https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/adequacy-decisions_en
- LG München I: https://www.gesetze-bayern.de/Content/Document/Y-300-Z-GRURRS-B-2022-N-612
- Google: https://policies.google.com/privacy/frameworks
- Unsplash: https://unsplash.com/privacy
- Hostinger: https://www.hostinger.com/legal/privacy-policy ; https://www.hostinger.com/legal/dpa
- Slack: https://slack.com/trust/privacy/privacy-policy ; https://slack.com/trust/compliance/gdpr
- LinkedIn: https://www.linkedin.com/legal/privacy-policy ; https://www.linkedin.com/help/linkedin/answer/a1343190
- Meta: https://free.facebook.com/privacy/policy/?entry_point=data_policy_redirect
- n8n: https://docs.n8n.io/hosting/configuration/environment-variables/deployment/ ; .../executions/

**Tentadas e não confirmadas:** ePrivacy 5(3) no EUR-Lex (página vazia); Guia de Cookies e Guia de Legítimo Interesse da ANPD (PDF ilegível/404; só resumos de busca); EDPB 2/2023 (só metadados); FAQ de privacidade do Google Fonts (página dinâmica); texto das Res. CD/ANPD 15/2024 e 19/2024 (só páginas da ANPD que as resumem).
