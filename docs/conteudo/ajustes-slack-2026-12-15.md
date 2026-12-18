# Ajuste de texto: leitura de dados pelo aplicativo do Slack (15/12/2026)

> RASCUNHO para revisão jurídica/DPO. Não publicar sem revisão.
> Escopo: substitui as linhas B2 e B3 da seção "Personal data processed" (id: data-and-subjects) de `privacy-social-posting-tool.html` (linhas 77 e 78) e as traduções PT/DE em `assets/js/i18n.js` (chave = texto EN exato). Nenhum HTML/JS foi alterado.
> Substitui o Ajuste B de `docs/conteudo/ajustes-ferramenta-2026-12-15.md` (B2 e B3). B1 não muda.
> Cada linha é uma chave de tradução independente. O marcador `[PREENCHER]` fica em português nos 3 idiomas.

---

## Linhas atuais (a remover)

| Linha | EN atual | Onde |
|---|---|---|
| B2 | The Slack app has permission to read member profiles. This may include the email address. | HTML:77; i18n.js PT:423, DE:819 |
| B3 | [PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace] | HTML:78; i18n.js PT:424, DE:820 |

## Linhas novas (substituem B2 e B3)

| Chave | EN novo | PT-BR | DE |
|---|---|---|---|
| B2 (substitui B2) | The Slack app reads the name, username and email address of the members of the workspace. | O aplicativo do Slack lê o nome, o usuário e o endereço de e-mail dos membros do workspace. | Die Slack-App liest den Namen, den Benutzernamen und die E-Mail-Adresse der Mitglieder des Workspace. |
| B3 (substitui B3) | The Slack app also has permission to read the message history of the channels, public and private, where it operates. | O aplicativo do Slack também tem permissão para ler o histórico de mensagens dos canais, públicos e privados, em que atua. | Die Slack-App hat außerdem die Berechtigung, den Nachrichtenverlauf der öffentlichen und privaten Kanäle zu lesen, in denen sie aktiv ist. |
| B4 (nova, marcador único) | [PREENCHER: informar a finalidade e a base legal da leitura do histórico de mensagens dos canais e se o conteúdo é guardado] | idem | idem |

Ordem na página: B1 (inalterada), B2, B3, B4. O marcador B4 é opcional na página: se a equipe preferir não expor marcador, move-se o conteúdo para as pendências abaixo (item 1) e a linha B4 não entra.

## Chaves de i18n.js que deixam de existir

Remover dos blocos PT e DE (4 entradas no total), pois o EN exato muda e nenhuma outra página as usa (busca em `*.html` e `assets/js/i18n.js` só encontrou `privacy-social-posting-tool.html:77-78`):

1. `'The Slack app has permission to read member profiles. This may include the email address.'` (PT linha 423; DE linha 819)
2. `'[PREENCHER: confirmar se o aplicativo do Slack lê e-mails ou perfis dos membros do workspace]'` (PT linha 424; DE linha 820)

Chaves novas a criar (PT e DE): B2 novo, B3 novo e B4 (marcador, valor idêntico à chave nos dois idiomas).

## Evidência

- Escopo `users:read.email` ativo; escopos do bot incluem `channels:history`, `groups:history`, `users:read` e `users:read.email`: varredura de 15/12/2026 no console do Slack, informada pelo orquestrador (confirmação direta; não reverificada por este redator).
- Leitura de nome e usuário: o fluxo SOC 01 consulta os dados do autor (users.info) e o escopo `users:read` está listado: `PENDENCIAS_PRIVACIDADE_atualizado (1).md` item 3.1; `docs/conteudo/ajustes-ferramenta-2026-12-15.md` Ajuste B ([Map §3 linha 6]).
- `channels:history` e `groups:history` dão a permissão de ler o histórico de canais públicos e privados. A frase diz "tem permissão" e não "lê", porque a evidência é o escopo e não o uso efetivo (o código do n8n não foi inspecionado).
- "Em que atua" (canais em que o aplicativo está presente): redação cautelosa, sem afirmar quais canais. Os escopos por si só não provam a lista de canais.
- "Endereço de e-mail" agora é afirmativo (antes "pode incluir"): o escopo está confirmado ativo. O e-mail ser guardado não é afirmado.
- Token, modo de desenvolvimento e fragilidades não são mencionados, conforme a restrição.

## Decisões de redação

1. Duas frases curtas em duas linhas (dados de membros; histórico de canais), uma ideia por linha.
2. "Workspace" mantido sem tradução, como já usado no marcador antigo e no uso corrente do Slack. DE: "Workspace" com artigo neutro.
3. DE: "aktiv ist" para "atua"; "Benutzernamen" para "usuário". Revisão por falante nativo pendente (item 4.8 das pendências).
4. O parágrafo s2.p6 ("Esses dados dizem respeito a membros da nossa equipe...") pode ficar impreciso com o histórico de canais.

## Pendências para o jurídico/DPO

1. B4: definir finalidade e base legal (art. 7º) da leitura do histórico de mensagens e se o conteúdo é guardado ou só processado. Sem isso a permissão não tem finalidade declarada (minimização, art. 6º).
2. s2.p6 e título/sujeitos da seção: o histórico de canais pode conter mensagens de pessoas que não pedem nem aprovam posts, e conteúdo de canais privados. Avaliar se a frase "membros da nossa equipe" continua correta.
3. Rever s3 (finalidade e base legal) e s5 (retenção) à luz do nome, e-mail e histórico lidos, e o ajuste B2 (antes "pode incluir").
4. Verificar tecnicamente (Ronald/Wiliam) se o fluxo de fato usa `channels:history`/`groups:history` ou se o escopo pode ser reduzido. Se reduzido, B3 deve ser revisto.
5. Item 3.1 das pendências passa de "a confirmar" para "confirmado em 15/12/2026"; atualizar o arquivo de pendências.
6. Revisão em EN e DE por falante nativo antes de publicar.

## Evidência fraca

- "Em que atua" e "tem permissão": derivam dos escopos, não do uso efetivo nem da lista de canais.
- A varredura do console do Slack não consta nos arquivos do repositório; vem do relato do orquestrador.
