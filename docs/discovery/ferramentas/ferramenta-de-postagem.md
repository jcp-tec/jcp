# Mapeamento: Ferramenta de Postagem ("SOC Redes Sociais")

> Substitui a versão anterior ("não encontrada no repositório").
> **Fonte única:** documento interno do Drive "SOC Redes Sociais - Escopo e guia de acesso" (pasta *Soluções Internas JCP > Sistema - SOC Redes Sociais*), atualizado em 07/12/2026, responsável Ronald Roderjan, tarefa Jira EST-14. Citado abaixo como **[Drive §n]**.
> O código dos workflows (n8n) **não foi inspecionado**: tudo é o que o documento afirma. Nada abaixo foi verificado contra a configuração real.
> Não inclui IDs, links de acesso, tokens ou credenciais.

## 1. O que é

Fluxo interno para pedir, aprovar e publicar posts nas redes sociais da empresa usando só o Slack, sem que cada pessoa precise de acesso às páginas da empresa [Drive §1].

Blocos: **Slack, n8n, LinkedIn e Meta (Facebook/Instagram)** [Drive §3].

Estado informado [Drive §1, §7]:
- LinkedIn (perfil pessoal) e Facebook (Página Just Code People): publicam de verdade.
- Instagram (@just.code.people): implementado, **sem teste real**.
- Página da empresa no LinkedIn: **não incluída** (depende de verificação).
- Rede X (Twitter): removida do projeto.
- App Meta em **Modo Desenvolvimento**: só funciona para quem tem função nele [Drive §2.2, §6].

## 2. Fluxo de dados [Drive §3]

1. A pessoa escreve o pedido no canal privado `#redes-sociais` (formato: rede | data | texto, com até 10 imagens opcionais).
2. O Slack envia a mensagem ao n8n por webhook; o fluxo valida e grava na fila como RASCUNHO.
3. É enviada mensagem de aprovação com botões; a decisão volta ao n8n.
4. A cada 5 minutos, o n8n pega os aprovados cujo horário passou.
5. Publica pela API da rede (LinkedIn ou API Graph da Meta). No Facebook, as fotos são baixadas do Slack e anexadas. No Instagram, as fotos sobem à Página do Facebook **sem publicar**, para obter um endereço público, e o post é criado pela API do Instagram.
6. O resultado volta para a fila, para o log e para a thread do Slack. Falhas disparam alerta no canal.

## 3. Dados pessoais tratados

| # | Dado | Titular | Onde | Evidência |
|---|---|---|---|---|
| 1 | Texto do post e imagens enviadas (podem conter pessoas ou dados pessoais, **a confirmar**) | Quem for citado/retratado no conteúdo | Slack, tabela de fila, LinkedIn/Meta | Drive §2.1, §3, §4 |
| 2 | Identificação de quem pede e de quem aprova (nome/usuário do Slack) | Equipe interna (aprovadores: Ronald, Wiliam, Christian) | Slack, n8n (log e fila) | Drive §2.1, §6 |
| 3 | Histórico de eventos (log), status e erros dos pedidos | Equipe interna | Tabelas "SOC Fila" e "SOC Log" no n8n | Drive §4, §5 |
| 4 | Credenciais: token do bot Slack, OAuth2 do LinkedIn (perfil pessoal do Ronald), conexão Meta | Equipe interna | Credenciais do n8n | Drive §4 |
| 5 | Token da Página aparece nos dados das execuções do n8n | Equipe interna | Execuções do n8n | Drive §6 |
| 6 | Escopos do Slack: histórico e leitura de canais, files:read, users:read, reactions:read, users:read.email (validação pendente) | Membros do workspace | App Slack | Drive §4, §7 |

Os posts publicados são **públicos** (LinkedIn, Página do Facebook, perfil do Instagram) [Drive §6].

## 4. Operadores e terceiros (a política deve citar apenas o que está aqui)

| Terceiro | Papel | Evidência |
|---|---|---|
| Slack | Entrada de pedidos, aprovação, notificações | Drive §3, §4 |
| n8n (instância própria, host `*.hstgr.cloud`, ou seja, infraestrutura Hostinger) | Orquestração, filas, logs, credenciais | Drive §4, §8 |
| LinkedIn | Publicação no perfil pessoal | Drive §4 |
| Meta (Facebook e Instagram, API Graph v24.0) | Publicação na Página e no Instagram | Drive §4 |

**Transferência internacional:** não descrita no documento. Slack, LinkedIn e Meta são provedores globais; país do servidor n8n/Hostinger **a confirmar**.

## 5. Segurança e controle de acesso (afirmado no documento)

- Nenhum post sai sem aprovação de uma das três pessoas autorizadas [Drive §6].
- Segredos são digitados direto nas credenciais do n8n, nunca em chat ou tickets [Drive §6].
- Canal `#redes-sociais` é privado [Drive §4].
- Fragilidades registradas: aprovadores conferidos por nome/usuário (e não por ID); token da Página visível nas execuções do n8n; token do LinkedIn dura 60 dias e não renova sozinho [Drive §5, §6].
- Modo de simulação existe; no fluxo Meta está **desligado** (posts reais) [Drive §5].

## 6. Retenção e exclusão

**Não consta no documento.** Existem tabelas de fila e log e execuções do n8n, sem prazo definido. Há pendência de "limpar linhas de teste" [Drive §7]. Tudo mais: **a confirmar**.

## 7. Lacunas ("a confirmar")

1. Prazo de retenção da fila, do log e das execuções do n8n; política de exclusão.
2. Base legal (provável legítimo interesse/execução de atividade institucional: **decisão do jurídico**, não afirmar).
3. País/região de n8n/Hostinger, Slack, Meta; existência de contratos de operador (DPA).
4. Se imagens/textos de posts incluem dados pessoais de terceiros e como se obtém autorização.
5. Quem acessa o n8n (contas da equipe, permissões) e as execuções.
6. Duração da conexão Meta e o que acontece ao publicar o app Meta (hoje em Modo Desenvolvimento).
7. Se o Instagram e a Página da empresa no LinkedIn entrarão em produção.
8. Uso é exclusivamente interno? (o documento indica que sim, mas não afirma expressamente).
9. DPO e canal de contato do titular.

## 8. Evidências

- Fonte: Drive, documento "SOC Redes Sociais - Escopo e guia de acesso" (§1 a §8), lido em 2026-12-11.
- Repositório do site: sem código da ferramenta (busca anterior do mapeador; `docs/PLANO_POLITICA_PRIVACIDADE.md:69`).
