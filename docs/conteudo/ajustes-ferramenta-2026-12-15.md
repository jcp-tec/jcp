# Ajustes de texto: Ferramenta de Postagem (15/12/2026)

> RASCUNHO para revisão jurídica/DPO. Não publicar sem revisão.
> Escopo: 3 ajustes em `privacy-social-posting-tool.html` (EN) e nas traduções PT/DE de `assets/js/i18n.js` (chave = texto EN exato). Nenhum HTML/JS foi alterado.
> Evidência: `docs/discovery/ferramentas/ferramenta-de-postagem.md` ([Map §n], que cita o Drive "SOC Redes Sociais - Escopo e guia de acesso" como [Drive §n]) e `PENDENCIAS_PRIVACIDADE_atualizado.md` (itens 3.1, 3.4, 3.11). O código do n8n não foi inspecionado.
> Cada linha abaixo é uma chave de tradução independente. Marcadores `[PREENCHER]` ficam em português nos 3 idiomas.

---

## Ajuste A: Seção "Personal data processed" (id: data-and-subjects), linha s2.p5

**Linha EN atual (privacy-social-posting-tool.html:77):**
`Operation records: history of events, status and errors of each request.`

**Substituir por 2 linhas (uma ideia por linha):**

| Chave | EN | PT-BR | DE |
|---|---|---|---|
| A1 | Request queue: for each request, we keep the author, the social network, the text, the media link, the scheduled time, the status, the approver and any error. | Fila de pedidos: de cada pedido, guardamos o autor, a rede social, o texto, o link da mídia, o horário, o status, o aprovador e o erro, se houver. | Anfragewarteschlange: Zu jeder Anfrage speichern wir den Autor, das soziale Netzwerk, den Text, den Medienlink, die Uhrzeit, den Status, die freigebende Person und einen etwaigen Fehler. |
| A2 | Event log: we record the date and time, the request identifier, the event, the user and a detail of each event. | Registro de eventos: anotamos a data e a hora, o identificador do pedido, o evento, o usuário e um detalhe de cada evento. | Ereignisprotokoll: Wir erfassen Datum und Uhrzeit, die Kennung der Anfrage, das Ereignis, den Benutzer und ein Detail zu jedem Ereignis. |

**Evidência:**
- Campos da fila "SOC Fila" (id, autor, rede, texto, link da mídia, horário, status, aprovador, erro) e do log "SOC Log" (data e hora, id do post, evento, usuário, detalhe): `PENDENCIAS_PRIVACIDADE_atualizado.md:143-144` (item 3.4); [Map §3 linha 3] (Drive §4, §5).
- Observação: "horário" na fila é o horário do post (pedido com data); o Drive fala em "horário" sem detalhar. Se o jurídico quiser precisão, confirmar com o Ronald se é horário agendado.
- Não foram incluídos o fuso (UTC/-03:00), o identificador interno da linha nem a menção a linhas de teste, por serem detalhes internos sem valor para o titular.
- O parágrafo s2.p6 ("Esses dados dizem respeito a membros da nossa equipe...") continua valendo: autor, aprovador e usuário do log são membros da equipe.

---

## Ajuste B: Seção "Personal data processed", linha s2.p4 (Team identification)

**Linha EN atual (privacy-social-posting-tool.html:76):**
`Team identification: the Slack name or username of who requests a post and of who approves it. [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace]`

**Manter a linha atual como está e acrescentar uma linha logo depois, antes do marcador, ou seja, a linha fica em 2 partes:**

| Chave | EN | PT-BR | DE |
|---|---|---|---|
| B1 (linha atual, sem mudança) | Team identification: the Slack name or username of who requests a post and of who approves it. | Identificação da equipe: o nome ou usuário no Slack de quem pede e de quem aprova um post. | Identifikation des Teams: der Slack-Name oder Benutzername der Person, die einen Beitrag anfordert, und der Person, die ihn freigibt. |
| B2 (nova) | The Slack app has permission to read member profiles. This may include the email address. | O aplicativo do Slack tem permissão para ler perfis de membros. Isso pode incluir o endereço de e-mail. | Die Slack-App hat die Berechtigung, Mitgliederprofile zu lesen. Dies kann die E-Mail-Adresse umfassen. |
| B3 (marcador, mantido) | [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace] | idem | idem |

Alternativa se a implementação preferir manter uma única linha (a chave EN atual muda, então o dicionário precisa de nova entrada): `Team identification: the Slack name or username of who requests a post and of who approves it. The Slack app has permission to read member profiles, which may include the email address. [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace]`. Recomendação: usar as 3 linhas (B1 mantém a tradução atual).

**Evidência:**
- O diagrama lista o escopo `users:read(+email)` no bot, e o fluxo SOC 01 consulta os dados do autor (users.info): `PENDENCIAS_PRIVACIDADE_atualizado.md:124` (item 3.1).
- Escopos do Slack incluem `users:read` e `users:read.email`: [Map §3 linha 6] (Drive §4, §7).
- Orientação do item 3.1 (`PENDENCIAS_PRIVACIDADE_atualizado.md:126`): até a conferência, tratar o e-mail como dado lido. Por isso "pode incluir", sem afirmar que o e-mail é efetivamente lido ou guardado.
- A pendência técnica fica só no marcador [PREENCHER], sem a expressão "pendente" no texto público.

---

## Ajuste C: Seção "Who receives the data" (id: sharing), linha da Meta (s4.p5)

**Linha EN atual (privacy-social-posting-tool.html:96):**
`Meta (Facebook and Instagram): receives the posts published on the Facebook Page and, when Instagram is in production, on Instagram.`

**Manter a linha atual (ressalva do Instagram preservada) e acrescentar 2 linhas logo depois:**

| Chave | EN | PT-BR | DE |
|---|---|---|---|
| C1 (linha atual, sem mudança) | Meta (Facebook and Instagram): receives the posts published on the Facebook Page and, when Instagram is in production, on Instagram. | Meta (Facebook e Instagram): recebe os posts publicados na Página do Facebook e, quando o Instagram estiver em produção, no Instagram. | Meta (Facebook und Instagram): erhält die Beiträge, die auf der Facebook-Seite und, sobald Instagram im Produktivbetrieb ist, auf Instagram veröffentlicht werden. |
| C2 (nova) | To publish on Instagram, the photos are first sent to the Facebook Page. They are not published there. | Para publicar no Instagram, as fotos são enviadas antes à Página do Facebook. Elas não são publicadas lá. | Um auf Instagram zu veröffentlichen, werden die Fotos zuerst an die Facebook-Seite gesendet. Dort werden sie nicht veröffentlicht. |
| C3 (nova) | The public address of each photo is then used to publish the post on Instagram. | O endereço público de cada foto é então usado para publicar o post no Instagram. | Die öffentliche Adresse jedes Fotos wird anschließend verwendet, um den Beitrag auf Instagram zu veröffentlichen. |

**Evidência:**
- Fluxo das fotos do Instagram (sobem à Página do Facebook sem publicar, para obter endereço público; post criado pela API do Instagram): [Map §2 passo 5] (Drive §3 passo 5); `PENDENCIAS_PRIVACIDADE_atualizado.md:189-194` (item 3.11, "Respondido, entra no texto").
- Instagram ainda não em produção: `privacy-social-posting-tool.html:96` e `docs/conteudo/privacy-ferramenta-de-postagem.md` s1.p5/s4.p5 (mantido em C1); [Map §1].
- Não foi incluído o status de teste do Instagram nem a hospedagem própria futura (item 3.11), por serem informação interna.

---

## Decisões de redação

1. Nenhum texto novo menciona modo de desenvolvimento, simulação desligada, token, falta de teste, escopos técnicos ou fragilidades de segurança (itens 3.12 e 3.7 ficam fora do texto público, conforme a restrição recebida).
2. Todas as linhas novas são frases curtas, uma ideia por linha. Cada uma é uma chave nova no dicionário (`i18n.js`), com o EN exato como chave. As linhas B1 e C1 já existem e não mudam (B1 hoje é a mesma linha com o marcador no fim: se a implementação separar o marcador, B1 precisa de uma chave nova).
3. "Fotos" (e não "imagens") no ajuste C, porque o Drive fala em fotos no fluxo do Instagram. O resto da página usa "images"; o jurídico pode uniformizar.
4. DE: "freigebende Person" evita o masculino genérico; "Anfragewarteschlange" para "request queue". Revisão por falante nativo pendente (item 4.8 das pendências).

## Pendências para o jurídico/DPO

1. B3: confirmar tecnicamente se o aplicativo do Slack lê e-mails ou perfis (item 3.1; conferir em api.slack.com/apps). Se confirmado, rever s2.p4 e a base legal.
2. Ajuste A: confirmar se "horário" na fila é o horário agendado do post.
3. Ajuste C: a Meta passa a receber as fotos antes da publicação no Instagram, e elas ficam em endereço público. O jurídico deve avaliar se isso muda a informação de retenção (s5) e de transferência internacional (s4.p6).
4. Os dados do log e da fila continuam sem prazo de retenção e sem política de exclusão (s5.p2, s5.p3: itens 3.4 e 4.5).
5. Revisão em EN e DE por falante nativo antes de publicar.
6. Quando o Instagram entrar em produção, rever s1.p5, s4.p5 e os itens C1 a C3.

## Evidência fraca

- "Horário" (ajuste A): interpretação do campo "horário" da fila.
- "Permissão para ler perfis" (ajuste B): vem do escopo listado no diagrama e do uso do users.info, sem verificação no console do Slack.
