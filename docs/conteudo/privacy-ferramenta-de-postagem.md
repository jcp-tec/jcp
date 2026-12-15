# Política de Privacidade: Ferramenta de Postagem (Social Posting Tool)

> RASCUNHO para revisão jurídica/DPO. Não publicar sem revisão.
> Fonte única de fatos: `docs/discovery/ferramentas/ferramenta-de-postagem.md` (citado como [Map §n]), que por sua vez se baseia em documento interno do Drive (não verificado contra a configuração real).
> Convenção: cada linha `sN.pM` é uma chave de tradução independente, alinhada 1:1 entre EN, PT-BR e DE. Não há HTML. Itens `[PREENCHER: ...]` ficam iguais nos 3 idiomas (texto do marcador em PT para o jurídico).
> Id sugerido das seções: s1 `what-it-is`, s2 `data-and-subjects`, s3 `purpose-legal-basis`, s4 `sharing`, s5 `retention`, s6 `security`, s7 `rights-contact`, e `updates` ao final.

## EN

### s1 — What the tool is and what it is for (id: what-it-is)
- s1.p1: The Social Posting Tool is an internal Just Code People tool.
- s1.p2: Our team uses it to request, approve and publish posts on social media accounts used by the company.
- s1.p3: It works through Slack and an automation platform that we operate.
- s1.p4: The tool publishes on LinkedIn (personal profile) and on the Just Code People Facebook Page.
- s1.p5: Instagram is not in use yet.
- s1.p6: The company's LinkedIn page is not included at this time.
- s1.p7: The tool is for internal use by our team. Visitors to our website do not use it.
- s1.p8: [PREENCHER: confirmar com o responsável técnico que o uso é exclusivamente interno]

### s2 — Personal data processed and whose data it is (id: data-and-subjects)
- s2.p1: The tool processes the following personal data.
- s2.p2: Post content: the text and images of each post request. They may show or mention people. [PREENCHER: confirmar se textos e imagens incluem dados pessoais de terceiros e como a autorização é obtida]
- s2.p3: This data concerns people who are mentioned or shown in the content.
- s2.p4: Team identification: the Slack name or username of who requests a post and of who approves it. [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace]
- s2.p5: Operation records: history of events, status and errors of each request.
- s2.p6: This data concerns members of our team, including the team member whose personal LinkedIn profile is connected to the tool. [PREENCHER: base legal e ciência dessa pessoa para uso do perfil pessoal]
- s2.p7: Published posts are public on the social network where they appear.

### s3 — Purpose and legal basis (id: purpose-legal-basis)
- s3.p1: We process this data to request, approve and publish posts on our social media.
- s3.p2: We also keep records to follow the status of each request and to find errors.
- s3.p3: Legal basis (LGPD, art. 7): [PREENCHER: base legal a ser definida pelo jurídico/DPO]

### s4 — Who receives the data (id: sharing)
- s4.p1: We use these providers to run the tool.
- s4.p2: Slack: receives requests and approvals and sends notifications.
- s4.p3: Automation platform (n8n): runs the flow, and keeps the queue, the records and the access credentials. It runs on our own instance, hosted on contracted infrastructure (Hostinger, to be confirmed).
- s4.p4: LinkedIn: receives the posts published on the personal profile.
- s4.p5: Meta (Facebook and Instagram): receives the posts published on the Facebook Page and, when Instagram is in production, on Instagram.
- s4.p6: International transfer: [PREENCHER: país/região dos servidores do n8n/Hostinger, Slack, LinkedIn e Meta, e mecanismo de transferência]
- s4.p7: Data processing agreements with these providers: [PREENCHER: confirmar existência de contratos de operador (DPA)]

### s5 — Retention and deletion (id: retention)
- s5.p1: The tool keeps a request queue, an event log and the automation platform's execution history.
- s5.p2: Retention period: [PREENCHER: prazo de retenção da fila, do log e das execuções]
- s5.p3: Deletion policy: [PREENCHER: política e procedimento de exclusão]
- s5.p4: Posts already published are public and are kept by each social network under its own rules.

### s6 — Security and access control (id: security)
- s6.p1: Publication depends on approval by authorized people. [PREENCHER: confirmar como os aprovadores são identificados e validados]
- s6.p2: Requests are made in a private Slack channel.
- s6.p3: We use access credentials to connect the tool to the social networks. [PREENCHER: confirmar como as credenciais e os registros de execução da plataforma são protegidos e quem tem acesso]
- s6.p4: [PREENCHER: quem tem acesso à plataforma de automação e aos registros, e com quais permissões]

### s7 — Your rights and contact (id: rights-contact)
- s7.p1: Under the LGPD, you have rights over your personal data, such as access, correction and deletion.
- s7.p2: Our General Privacy Policy explains all rights and how to exercise them.
- s7.p3: Read the General Privacy Policy.
- s7.p4: To exercise your rights or ask questions about this tool, contact us at info@justcodepeople.com.
- s7.p5: Data Protection Officer (DPO): [PREENCHER: nome e canal de contato do Encarregado]
- s7.p6: Controller: Just Code People, CNPJ 67.097.293/0001-48, R. Heitor Stockler de França, 396, Unidade 411, Centro Cívico, Curitiba/PR, CEP 80030-030. Legal name: [PREENCHER: razão social]

### Updates to this policy (id: updates)
- u.p1: We may update this policy.
- u.p2: Effective date: [PREENCHER: data de vigência]
- u.p3: Last update: [PREENCHER: data]

## PT-BR

### s1 — O que é a ferramenta e para que serve (id: what-it-is)
- s1.p1: A Ferramenta de Postagem é uma ferramenta interna da Just Code People.
- s1.p2: Nossa equipe a usa para pedir, aprovar e publicar posts em contas de redes sociais usadas pela empresa.
- s1.p3: Ela funciona por meio do Slack e de uma plataforma de automação que nós operamos.
- s1.p4: A ferramenta publica no LinkedIn (perfil pessoal) e na Página da Just Code People no Facebook.
- s1.p5: O Instagram ainda não está em uso.
- s1.p6: A página da empresa no LinkedIn não está incluída no momento.
- s1.p7: A ferramenta é de uso interno da nossa equipe. Visitantes do nosso site não a utilizam.
- s1.p8: [PREENCHER: confirmar com o responsável técnico que o uso é exclusivamente interno]

### s2 — Dados pessoais tratados e de quem (id: data-and-subjects)
- s2.p1: A ferramenta trata os dados pessoais abaixo.
- s2.p2: Conteúdo dos posts: o texto e as imagens de cada pedido de post. Eles podem mostrar ou citar pessoas. [PREENCHER: confirmar se textos e imagens incluem dados pessoais de terceiros e como a autorização é obtida]
- s2.p3: Esses dados dizem respeito a quem é citado ou retratado no conteúdo.
- s2.p4: Identificação da equipe: o nome ou usuário no Slack de quem pede e de quem aprova um post. [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace]
- s2.p5: Registros de operação: histórico de eventos, status e erros de cada pedido.
- s2.p6: Esses dados dizem respeito a membros da nossa equipe, inclusive a pessoa da equipe cujo perfil pessoal do LinkedIn está conectado à ferramenta. [PREENCHER: base legal e ciência dessa pessoa para uso do perfil pessoal]
- s2.p7: Os posts publicados são públicos na rede social em que aparecem.

### s3 — Finalidade e base legal (id: purpose-legal-basis)
- s3.p1: Tratamos esses dados para pedir, aprovar e publicar posts nas nossas redes sociais.
- s3.p2: Também guardamos registros para acompanhar o status de cada pedido e encontrar erros.
- s3.p3: Base legal (LGPD, art. 7º): [PREENCHER: base legal a ser definida pelo jurídico/DPO]

### s4 — Com quem os dados são compartilhados (id: sharing)
- s4.p1: Usamos estes fornecedores para operar a ferramenta.
- s4.p2: Slack: recebe os pedidos e as aprovações e envia notificações.
- s4.p3: Plataforma de automação (n8n): executa o fluxo e guarda a fila, os registros e as credenciais de acesso. Ela roda em instância própria, hospedada em infraestrutura contratada (Hostinger, a confirmar).
- s4.p4: LinkedIn: recebe os posts publicados no perfil pessoal.
- s4.p5: Meta (Facebook e Instagram): recebe os posts publicados na Página do Facebook e, quando o Instagram estiver em produção, no Instagram.
- s4.p6: Transferência internacional: [PREENCHER: país/região dos servidores do n8n/Hostinger, Slack, LinkedIn e Meta, e mecanismo de transferência]
- s4.p7: Contratos de operador de dados com esses fornecedores: [PREENCHER: confirmar existência de contratos de operador (DPA)]

### s5 — Retenção e exclusão (id: retention)
- s5.p1: A ferramenta mantém uma fila de pedidos, um registro de eventos e o histórico de execuções da plataforma de automação.
- s5.p2: Prazo de retenção: [PREENCHER: prazo de retenção da fila, do log e das execuções]
- s5.p3: Política de exclusão: [PREENCHER: política e procedimento de exclusão]
- s5.p4: Os posts já publicados são públicos e ficam guardados em cada rede social, conforme as regras dela.

### s6 — Segurança e controle de acesso (id: security)
- s6.p1: A publicação depende de aprovação de pessoas autorizadas. [PREENCHER: confirmar como os aprovadores são identificados e validados]
- s6.p2: Os pedidos são feitos em um canal privado do Slack.
- s6.p3: Usamos credenciais de acesso para conectar a ferramenta às redes sociais. [PREENCHER: confirmar como as credenciais e os registros de execução da plataforma são protegidos e quem tem acesso]
- s6.p4: [PREENCHER: quem tem acesso à plataforma de automação e aos registros, e com quais permissões]

### s7 — Seus direitos e contato (id: rights-contact)
- s7.p1: Pela LGPD, você tem direitos sobre os seus dados pessoais, como acesso, correção e eliminação.
- s7.p2: Nossa Política de Privacidade Geral explica todos os direitos e como exercê-los.
- s7.p3: Leia a Política de Privacidade Geral.
- s7.p4: Para exercer seus direitos ou tirar dúvidas sobre esta ferramenta, fale conosco em info@justcodepeople.com.
- s7.p5: Encarregado (DPO): [PREENCHER: nome e canal de contato do Encarregado]
- s7.p6: Controlador: Just Code People, CNPJ 67.097.293/0001-48, R. Heitor Stockler de França, 396, Unidade 411, Centro Cívico, Curitiba/PR, CEP 80030-030. Razão social: [PREENCHER: razão social]

### Atualizações desta política (id: updates)
- u.p1: Podemos atualizar esta política.
- u.p2: Data de vigência: [PREENCHER: data de vigência]
- u.p3: Última atualização: [PREENCHER: data]

## DE

### s1 — Was das Tool ist und wofür es dient (id: what-it-is)
- s1.p1: Das Social Posting Tool ist ein internes Tool von Just Code People.
- s1.p2: Unser Team nutzt es, um Beiträge auf Social-Media-Konten, die das Unternehmen nutzt, anzufordern, freizugeben und zu veröffentlichen.
- s1.p3: Es funktioniert über Slack und eine Automatisierungsplattform, die wir betreiben.
- s1.p4: Das Tool veröffentlicht auf LinkedIn (persönliches Profil) und auf der Facebook-Seite von Just Code People.
- s1.p5: Instagram ist noch nicht im Einsatz.
- s1.p6: Die LinkedIn-Unternehmensseite ist derzeit nicht eingebunden.
- s1.p7: Das Tool ist für den internen Gebrauch unseres Teams bestimmt. Besucher unserer Website nutzen es nicht.
- s1.p8: [PREENCHER: confirmar com o responsável técnico que o uso é exclusivamente interno]

### s2 — Verarbeitete personenbezogene Daten und betroffene Personen (id: data-and-subjects)
- s2.p1: Das Tool verarbeitet die folgenden personenbezogenen Daten.
- s2.p2: Beitragsinhalte: der Text und die Bilder jeder Beitragsanfrage. Sie können Personen zeigen oder nennen. [PREENCHER: confirmar se textos e imagens incluem dados pessoais de terceiros e como a autorização é obtida]
- s2.p3: Diese Daten betreffen Personen, die im Inhalt genannt oder abgebildet werden.
- s2.p4: Identifikation des Teams: der Slack-Name oder Benutzername der Person, die einen Beitrag anfordert, und der Person, die ihn freigibt. [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace]
- s2.p5: Betriebsprotokolle: Ereignisverlauf, Status und Fehler jeder Anfrage.
- s2.p6: Diese Daten betreffen Mitglieder unseres Teams, einschließlich des Teammitglieds, dessen persönliches LinkedIn-Profil mit dem Tool verbunden ist. [PREENCHER: base legal e ciência dessa pessoa para uso do perfil pessoal]
- s2.p7: Veröffentlichte Beiträge sind in dem sozialen Netzwerk, in dem sie erscheinen, öffentlich.

### s3 — Zweck und Rechtsgrundlage (id: purpose-legal-basis)
- s3.p1: Wir verarbeiten diese Daten, um Beiträge für unsere Social-Media-Kanäle anzufordern, freizugeben und zu veröffentlichen.
- s3.p2: Wir speichern außerdem Protokolle, um den Status jeder Anfrage zu verfolgen und Fehler zu finden.
- s3.p3: Rechtsgrundlage (LGPD, Art. 7): [PREENCHER: base legal a ser definida pelo jurídico/DPO]

### s4 — Wer die Daten erhält (id: sharing)
- s4.p1: Wir nutzen diese Dienstleister, um das Tool zu betreiben.
- s4.p2: Slack: empfängt Anfragen und Freigaben und sendet Benachrichtigungen.
- s4.p3: Automatisierungsplattform (n8n): führt den Ablauf aus und speichert die Warteschlange, die Protokolle und die Zugangsdaten. Sie läuft auf einer eigenen Instanz, die bei einem beauftragten Anbieter gehostet wird (Hostinger, noch zu bestätigen).
- s4.p4: LinkedIn: erhält die Beiträge, die auf dem persönlichen Profil veröffentlicht werden.
- s4.p5: Meta (Facebook und Instagram): erhält die Beiträge, die auf der Facebook-Seite und, sobald Instagram im Produktivbetrieb ist, auf Instagram veröffentlicht werden.
- s4.p6: Internationale Übermittlung: [PREENCHER: país/região dos servidores do n8n/Hostinger, Slack, LinkedIn e Meta, e mecanismo de transferência]
- s4.p7: Auftragsverarbeitungsverträge mit diesen Dienstleistern: [PREENCHER: confirmar existência de contratos de operador (DPA)]

### s5 — Aufbewahrung und Löschung (id: retention)
- s5.p1: Das Tool führt eine Anfragewarteschlange, ein Ereignisprotokoll und den Ausführungsverlauf der Automatisierungsplattform.
- s5.p2: Aufbewahrungsdauer: [PREENCHER: prazo de retenção da fila, do log e das execuções]
- s5.p3: Löschkonzept: [PREENCHER: política e procedimento de exclusão]
- s5.p4: Bereits veröffentlichte Beiträge sind öffentlich und werden von jedem sozialen Netzwerk nach dessen eigenen Regeln gespeichert.

### s6 — Sicherheit und Zugriffskontrolle (id: security)
- s6.p1: Die Veröffentlichung hängt von der Freigabe durch autorisierte Personen ab. [PREENCHER: confirmar como os aprovadores são identificados e validados]
- s6.p2: Anfragen werden in einem privaten Slack-Kanal gestellt.
- s6.p3: Wir verwenden Zugangsdaten, um das Tool mit den sozialen Netzwerken zu verbinden. [PREENCHER: confirmar como as credenciais e os registros de execução da plataforma são protegidos e quem tem acesso]
- s6.p4: [PREENCHER: quem tem acesso à plataforma de automação e aos registros, e com quais permissões]

### s7 — Ihre Rechte und Kontakt (id: rights-contact)
- s7.p1: Nach der LGPD haben Sie Rechte an Ihren personenbezogenen Daten, zum Beispiel auf Auskunft, Berichtigung und Löschung.
- s7.p2: Unsere Allgemeine Datenschutzerklärung erklärt alle Rechte und wie Sie sie ausüben können.
- s7.p3: Allgemeine Datenschutzerklärung lesen.
- s7.p4: Um Ihre Rechte auszuüben oder Fragen zu diesem Tool zu stellen, schreiben Sie uns an info@justcodepeople.com.
- s7.p5: Datenschutzbeauftragter (DPO): [PREENCHER: nome e canal de contato do Encarregado]
- s7.p6: Verantwortlicher: Just Code People, CNPJ 67.097.293/0001-48, R. Heitor Stockler de França, 396, Unidade 411, Centro Cívico, Curitiba/PR, CEP 80030-030. Firmenname: [PREENCHER: razão social]

### Aktualisierungen dieser Richtlinie (id: updates)
- u.p1: Wir können diese Richtlinie aktualisieren.
- u.p2: Gültig ab: [PREENCHER: data de vigência]
- u.p3: Letzte Aktualisierung: [PREENCHER: data]

[AVALIAR GDPR: o site tem foco em empresas europeias; o jurídico deve avaliar se a ferramenta trata dados de pessoas na UE (ex.: pessoas citadas/retratadas em posts) e se isso exige base e informações adicionais. Nada afirmado aqui.]

---

## Pendências [PREENCHER]

Placeholders no texto (únicos, contados uma vez):
1. s1.p8: confirmar uso exclusivamente interno [Map §7.8].
2. s2.p2: se textos/imagens incluem dados pessoais de terceiros e como se obtém autorização [Map §7.4].
3. s2.p4 (NOVO, M3): confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace [Map §7, escopos do Slack].
4. s2.p6 (NOVO, M6): base legal e ciência da pessoa da equipe cujo perfil pessoal do LinkedIn é conectado à ferramenta.
5. s3.p3: base legal (decisão do jurídico; o mapeamento sugere hipótese, não afirmada) [Map §7.2].
6. s4.p6: país/região de n8n/Hostinger, Slack, LinkedIn, Meta e mecanismo de transferência [Map §4, §7.3].
7. s4.p7: existência de DPA com operadores [Map §7.3].
8. s5.p2: prazo de retenção de fila, log e execuções [Map §6, §7.1].
9. s5.p3: política/procedimento de exclusão [Map §6, §7.1].
10. s6.p1 (NOVO, M4): confirmar como os aprovadores são identificados e validados [Map §5, §7].
11. s6.p3 (NOVO, M5): confirmar como as credenciais e os registros de execução da plataforma são protegidos e quem tem acesso.
12. s6.p4: quem acessa o n8n e as execuções, e permissões [Map §7.5].
13. s7.p5: DPO e canal de contato [CLAUDE.md; Map §7.9].
14. s7.p6: razão social [CLAUDE.md].
15. u.p2: data de vigência.
16. u.p3 (NOVO, B6): data da última atualização.
17. Bloco [AVALIAR GDPR].

Pendências internas (NÃO vão ao texto público; origem: Map §5, §7):
- Fragilidades de segurança a tratar pelo responsável técnico antes de a página afirmar controles mais fortes: aprovadores conferidos por nome/usuário e não por ID; token da Página do Facebook visível nos dados das execuções do n8n; token do LinkedIn expira em 60 dias e não renova sozinho; fluxo Meta com modo de simulação desligado (posts reais). (O texto público de s6.p1 e s6.p3 foi reescrito de propósito para não afirmar mais do que o controle documentado.)
- Escopos do Slack incluem leitura de histórico/canais, `users:read.email` etc. (validação pendente). Se `users:read.email` for usado, e-mails entram nos dados tratados e a seção 2 deve ser revisada (ver s2.p4).
- Linhas de teste a limpar na fila/log [Map §6].
- Duração da conexão Meta e efeito de publicar o app Meta (hoje em Modo Desenvolvimento) [Map §7.6].
- Se Instagram e página da empresa no LinkedIn entrarão em produção; ao entrarem, revisar s1, s4 e esta política [Map §7.7].
- Perfil pessoal do LinkedIn de uma pessoa da equipe usado como canal de publicação: o jurídico deve avaliar base legal e ciência dessa pessoa (ver s2.p6).
- Conferir com a equipe de infraestrutura que "hospedada em infraestrutura contratada (Hostinger)" continua verdadeiro (inferido do domínio do host) [Map §4]; o texto já marca "a confirmar".

## Afirmações com evidência (seção do mapeamento)

| Chave | Afirmação | Evidência |
|---|---|---|
| s1.p1–p3 | Ferramenta interna; pedir/aprovar/publicar via Slack e n8n, em contas de redes sociais usadas pela empresa | Map §1, §2 (Drive §1, §3) |
| s1.p4 | Publica no LinkedIn (perfil pessoal) e Facebook (Página) | Map §1 (Drive §1, §7) |
| s1.p5 | Instagram ainda não está em uso (sem detalhar testes) | Map §1 |
| s1.p6 | Página LinkedIn da empresa não incluída | Map §1 |
| s1.p7 | Uso interno (visitantes não usam) | Map §1 ("fluxo interno"); confirmação em s1.p8 / Map §7.8 |
| s2.p2–p3 | Texto e imagens, podem conter pessoas (a confirmar) | Map §3 linha 1 |
| s2.p4, p6 | Nome/usuário Slack de quem pede e aprova; equipe; leitura de e-mail/perfis pelo app Slack a confirmar | Map §3 linha 2; escopos do Slack (Map §7) |
| s2.p6 | Perfil pessoal do LinkedIn de uma pessoa da equipe conectado à ferramenta (base legal e ciência pendentes) | Map §1 (Drive §1, §7) |
| s2.p5 | Log, status, erros | Map §3 linha 3, §2 passo 6 |
| s2.p7 | Posts publicados são públicos | Map §3 (nota final) |
| s3.p1 | Finalidade: pedir/aprovar/publicar | Map §1 |
| s3.p2 | Log/status/erros para acompanhamento e alerta de falhas | Map §2 passo 6, §3 linha 3 |
| s3.p3 | Base legal não definida | Map §7.2 |
| s4.p2 | Slack: entrada, aprovação, notificações | Map §4 |
| s4.p3 | n8n em instância própria, host da Hostinger (a confirmar): orquestração, filas, logs, credenciais | Map §4 |
| s4.p4–p5 | LinkedIn e Meta: publicação | Map §4 |
| s4.p6–p7 | País e DPA não descritos | Map §4 (transferência), §7.3 |
| s5.p1 | Tabelas de fila e log e execuções do n8n existem | Map §3 linha 3, §6 |
| s5.p2–p3 | Prazo e exclusão não constam | Map §6, §7.1 |
| s5.p4 | Posts publicados são públicos e ficam nas redes (afirmação geral sobre redes sociais; sem fonte específica de retenção) | Map §3 (nota final); parte "regras de cada rede" é inferência geral: EVIDÊNCIA FRACA |
| s6.p1 | A publicação depende de aprovação de pessoas autorizadas (existência da etapa; validação dos aprovadores a confirmar) | Map §5, §7 |
| s6.p2 | Canal privado | Map §5 |
| s6.p3 | Usam-se credenciais de acesso para conectar às redes sociais (proteção e acesso a confirmar; sem afirmar onde ficam) | Map §4, §5 |
| s6.p4 | Controle de acesso ao n8n não descrito | Map §7.5 |
| u.p3 | Data da última atualização pendente | n/a |
| s7.p* | Contato, CNPJ, endereço; DPO e razão social pendentes | CLAUDE.md |
