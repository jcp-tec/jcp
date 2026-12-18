# Textos finais para aplicar (itens B, C e parte de D) - 15/12/2026

> Rascunho para revisão do jurídico/DPO. Fonte: `docs/conteudo/pesquisa-juridica-2026-12-15.md` (itens B, C, D). Escopo: apenas `privacy.html`. Nenhum HTML/JS foi alterado. Marcadores `[PREENCHER]` ficam em português. Não entram: A (bases legais), E (GDPR), F (crianças), G (cookies), H (retenção).
> Formato i18n: a chave é o texto EN exato do elemento; o valor PT/DE segue abaixo.

## Texto 1. Prazo de resposta (privacy.html:206, seção direitos do titular)

**Chave EN antiga (deixa de existir):**
`Our response time: [PREENCHER: prazo de resposta]`

**Chave EN nova:**
`Our response time: if you ask whether we process your data or ask for access, we answer right away in a simplified format whenever possible. We send the complete statement (origin of the data, criteria and purpose) within 15 days of your request (LGPD art. 19). If the GDPR applies to you, the maximum time is one month, which can be extended in the cases the law allows (GDPR art. 12(3)).`

**PT:**
`Nosso prazo de resposta: se você perguntar se tratamos seus dados ou pedir acesso, respondemos de imediato, em formato simplificado, sempre que possível. Enviamos a declaração completa (origem dos dados, critérios e finalidade) em até 15 dias contados do seu pedido (LGPD, art. 19). Se o GDPR se aplicar a você, o prazo máximo é de um mês, prorrogável nos casos que a lei permite (GDPR, art. 12(3)).`

**DE:**
`Unsere Antwortfrist: Wenn Sie fragen, ob wir Ihre Daten verarbeiten, oder Auskunft verlangen, antworten wir nach Möglichkeit sofort in vereinfachter Form. Die vollständige Erklärung (Herkunft der Daten, Kriterien und Zweck) senden wir innerhalb von 15 Tagen nach Ihrer Anfrage (LGPD, Art. 19). Gilt die DSGVO für Sie, beträgt die Höchstfrist einen Monat; sie kann in den gesetzlich vorgesehenen Fällen verlängert werden (DSGVO, Art. 12 Abs. 3).`

**Evidência:** pesquisa item B. LGPD art. 19, I (imediato, formato simplificado) e II (até 15 dias): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. GDPR art. 12(3) (um mês, prorrogável): https://gdpr-info.eu/art-12-gdpr/. Confiança Alta (texto das normas).
**Notas:** (a) o texto cobre só o art. 19; o prazo para os demais direitos do art. 18 depende de regulamento que a pesquisa não localizou (art. 18 §5º) e não foi prometido. (b) "Se o GDPR se aplicar a você" evita afirmar aplicabilidade (item E segue pendente).

## Texto 2. Incidentes (privacy.html:187, seção segurança)

**Chave EN antiga (deixa de existir):**
`Handling of security incidents and notice to the ANPD and to you (LGPD art. 48): [PREENCHER: procedimento]`

**Chave EN nova:**
`Handling of security incidents and notice to the ANPD and to you (LGPD art. 48): if an incident may cause relevant risk or damage to you, we notify the ANPD and the affected people within the period set by law.`

**PT:**
`Tratamento de incidentes de segurança e aviso à ANPD e a você (LGPD, art. 48): se um incidente puder causar risco ou dano relevante a você, comunicamos a ANPD e as pessoas afetadas no prazo previsto em lei.`

**DE:**
`Umgang mit Sicherheitsvorfällen und Meldung an die ANPD und an Sie (LGPD, Art. 48): Kann ein Vorfall ein erhebliches Risiko oder einen erheblichen Schaden für Sie verursachen, informieren wir die ANPD und die betroffenen Personen innerhalb der gesetzlich vorgesehenen Frist.`

**Evidência:** pesquisa item C. LGPD art. 48 (comunicação à ANPD e ao titular em caso de risco ou dano relevante): https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm. Página da ANPD: https://www.gov.br/anpd/pt-br/assuntos/incidente-de-seguranca.
**Notas:** sem número de dias e sem procedimento interno (a pesquisa não abriu o texto da Res. CD/ANPD 15/2024 e o plano interno é fato não comprovado). "Comunicamos" é compromisso legal, mas o jurídico deve confirmar que a empresa consegue cumpri-lo (responsável, canal).

## Texto 3. Transferência internacional (privacy.html:151-155, seção 6)

Resultado por linha:

| Linha | Situação | Ação |
|---|---|---|
| 151 Google | parcial | preencher o que o Google informa; manter marcador do país do servidor |
| 152 Unsplash | pesquisa: sem mecanismo nomeado, sede não informada | **manter intacta** (chave atual preservada) |
| 153 Hospedagem | parcial | preencher países que a Hostinger informa; manter marcador do país do servidor contratado |
| 154 Provedor de e-mail | não pesquisado | **manter intacta** |
| 155 Mecanismo (LGPD art. 33) | o que a empresa adota é fato interno | **manter intacta**; acrescentar 3 itens antes dela com o que os fornecedores informam |

### 3a. Linha 151 (Google)

**Chave EN antiga (deixa de existir):**
`Google: based in the United States. Country of the servers that answer your request: [PREENCHER]`

**Chave EN nova:**
`Google: based in the United States. Google states that it processes data on servers outside the country where you live. Country of the servers that answer your request: [PREENCHER]`

**PT:**
`Google: com sede nos Estados Unidos. O Google informa que trata dados em servidores fora do país em que você vive. País dos servidores que respondem ao seu pedido: [PREENCHER]`

**DE:**
`Google: mit Sitz in den Vereinigten Staaten. Google gibt an, Daten auf Servern außerhalb des Landes zu verarbeiten, in dem Sie leben. Land der Server, die Ihre Anfrage beantworten: [PREENCHER]`

**Evidência:** pesquisa D.2, linha Google: https://policies.google.com/privacy/frameworks. A FAQ do Google Fonts não foi aberta; o país exato do servidor não está confirmado (marcador mantido).

### 3b. Linha 153 (hospedagem)

**Chave EN antiga (deixa de existir):**
`Hosting provider: [PREENCHER: país do servidor]`

**Chave EN nova:**
`Hosting provider (Hostinger, to be confirmed): Hostinger states that it processes data in the United Kingdom, the Netherlands, Lithuania and Cyprus, and that it also has servers in the United States, Brazil, Singapore and Indonesia. Country of the server that hosts this site: [PREENCHER: país do servidor]`

**PT:**
`Provedor de hospedagem (Hostinger, a confirmar): a Hostinger informa que trata dados no Reino Unido, nos Países Baixos, na Lituânia e em Chipre, e que também tem servidores nos Estados Unidos, no Brasil, em Singapura e na Indonésia. País do servidor que hospeda este site: [PREENCHER: país do servidor]`

**DE:**
`Hosting-Anbieter (Hostinger, zu bestätigen): Hostinger gibt an, Daten im Vereinigten Königreich, in den Niederlanden, in Litauen und auf Zypern zu verarbeiten und zudem Server in den Vereinigten Staaten, in Brasilien, in Singapur und in Indonesien zu betreiben. Land des Servers, der diese Website hostet: [PREENCHER: país do servidor]`

**Evidência:** pesquisa D.2, linha Hostinger: https://www.hostinger.com/legal/privacy-policy. O país do plano contratado é fato interno (marcador mantido). O provedor segue "a confirmar" (privacy.html:133).

### 3c. Linha 155 e itens novos (mecanismo)

**Chave antiga da linha 155: mantida sem alteração** (`Legal mechanism for transfers (LGPD art. 33): [PREENCHER: mecanismo adotado]`). Motivo: o que a Just Code People efetivamente adota por contrato é fato interno e a pesquisa não o comprova.

**Inserir três novos `<li>` imediatamente antes da linha 155** (chaves novas, só descrevem o que o fornecedor informa):

Item 3c-1 (Google)
EN: `Transfer mechanism stated publicly by Google: EU-US Data Privacy Framework certification, standard contractual clauses and adequacy decisions.`
PT: `Mecanismo de transferência informado publicamente pelo Google: certificação no EU-US Data Privacy Framework, cláusulas contratuais padrão e decisões de adequação.`
DE: `Vom Anbieter Google öffentlich genannter Übermittlungsmechanismus: Zertifizierung im EU-US Data Privacy Framework, Standardvertragsklauseln und Angemessenheitsbeschlüsse.`

Item 3c-2 (Hostinger)
EN: `Transfer mechanism stated publicly by Hostinger: standard contractual clauses of the European Commission, in its data processing agreement.`
PT: `Mecanismo de transferência informado publicamente pela Hostinger: cláusulas contratuais padrão da Comissão Europeia, no seu acordo de tratamento de dados.`
DE: `Von Hostinger öffentlich genannter Übermittlungsmechanismus: Standardvertragsklauseln der Europäischen Kommission in der Auftragsverarbeitungsvereinbarung des Anbieters.`

Item 3c-3 (Unsplash e e-mail, marcador mantido)
EN: `Transfer mechanism for Unsplash and for the e-mail provider: [PREENCHER: mecanismo]`
PT: `Mecanismo de transferência da Unsplash e do provedor de e-mail: [PREENCHER: mecanismo]`
DE: `Übermittlungsmechanismus für Unsplash und den E-Mail-Anbieter: [PREENCHER: mecanismo]`

**Evidência:** pesquisa D.2 (Google: https://policies.google.com/privacy/frameworks; Hostinger: https://www.hostinger.com/legal/privacy-policy e https://www.hostinger.com/legal/dpa, SCCs módulos 2/3 do art. 46 GDPR). Unsplash: política (https://unsplash.com/privacy) não nomeia mecanismo, por isso marcador. Provedor de e-mail: não pesquisado.
**Nota:** Slack, LinkedIn, Meta e n8n (seção D) não aparecem nos marcadores de privacy.html; ficam para a página da Ferramenta (posting-tool:103), se o dono quiser.

## Chaves antigas que deixam de existir em `assets/js/i18n.js` (remover de PT e DE)

1. `Our response time: [PREENCHER: prazo de resposta]` (PT linha 377, DE linha 772)
2. `Handling of security incidents and notice to the ANPD and to you (LGPD art. 48): [PREENCHER: procedimento]` (PT 363, DE 758)
3. `Google: based in the United States. Country of the servers that answer your request: [PREENCHER]` (PT 339, DE 734)
4. `Hosting provider: [PREENCHER: país do servidor]` (PT 341, DE 736)

Mantidas: `Unsplash: [PREENCHER: operador, CDN e país]` (340/735), `E-mail provider: [PREENCHER: país]` (342/737), `Legal mechanism for transfers (LGPD art. 33): [PREENCHER: mecanismo adotado]` (343/738). Chaves novas: 3 (itens 1-2 acima e 3a-3b substituem as removidas, mais 3c-1, 3c-2, 3c-3), totalizando 7 novas. Confirmar antes se as mesmas chaves não aparecem em outra página (grep global).

## Pendências para o jurídico/DPO

1. Prazo para os demais direitos do art. 18 (regulamento não localizado).
2. Confirmar que a empresa consegue cumprir o aviso do art. 48 (responsável e canal); o prazo e o procedimento ficaram fora do texto (Res. CD/ANPD 15/2024 não lida).
3. Revalidar as políticas de Google e Hostinger antes de publicar (mudam com o tempo).
4. Confirmar provedor de hospedagem, país do servidor contratado e DPA aceito.
5. Mecanismo de Unsplash e do provedor de e-mail; país dos servidores do Google Fonts.
6. Mecanismo que a Just Code People usa em cada contrato (linha 155 mantida), inclusive se SCC da UE bastam ou se exigem as cláusulas-padrão da ANPD (Res. CD/ANPD 19/2024).
7. Aplicabilidade do GDPR (item E): a frase sobre prazo de um mês está condicionada a ela.

## Placeholders restantes nesta seção

Google (país do servidor), hospedagem (país do servidor), Unsplash (linha 152), provedor de e-mail (linha 154), mecanismo de Unsplash/e-mail (novo), mecanismo adotado (linha 155).
