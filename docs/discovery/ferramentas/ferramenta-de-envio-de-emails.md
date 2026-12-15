# Ferramenta de Envio de E-mails — mapeamento de descoberta

Data: 2026-12-11 | Modo: ferramenta:ferramenta-de-envio-de-emails

## 1. Conclusão

**Ferramenta NÃO encontrada no repositório.** Nenhum código, configuração, README ou página descreve uma "Ferramenta de Envio de E-mails". Todo o conteúdo abaixo de "Perguntas" é "a confirmar".

## 2. Busca realizada (evidência de ausência)

- Arquivos versionados (`git ls-files`): só HTML estático, `assets/css/style.css`, `assets/js/{hero-motion,i18n,main}.js`, imagens, `deploy.sh`, `stamp-assets.sh`, `README.md`. Não há backend, `package.json`, `.env.example`, nem pasta de serviços.
- Busca por `mailer|smtp|newsletter|sendgrid|mailchimp|brevo|envio de e-mail|sendmail|formspree|emailjs|ferramenta` em todo o repositório (exceto `.git`): nenhuma ocorrência de ferramenta de envio. Ocorrências irrelevantes: `mailto:info@justcodepeople.com` (rodapés e `contact.html:120`), `about.html:504` ("ferramentas e plataformas", texto de serviço), e menções no plano (`docs/PLANO_POLITICA_PRIVACIDADE.md:11,77,111,129`) e `CLAUDE.md`.
- Branches remotas verificadas: `origin/feat/formulário` contém apenas os mesmos arquivos do site (+ `talent.html`); sem código de ferramenta. Outras: `feature/portfolio`, `fix/mobile-language-selector`, `main`.
- O plano já registra que a ferramenta "não aparece no site" (`docs/PLANO_POLITICA_PRIVACIDADE.md:69`) e a pergunta de localização está em aberto (`:77`).

## 3. Evidência relacionada (NÃO é a ferramenta)

Apenas o formulário de contato do site, que envia e-mail, mas não é a ferramenta interna:
- `contact.html:85` (`<form id="contact-form">`).
- `assets/js/main.js:18` `const CONTACT_ENDPOINT = ''` (vazio); `main.js:322` sem endpoint, usa fallback `mailto:` (abre o cliente de e-mail do visitante); `main.js:334` `fetch` só se endpoint preenchido. README.md:100-115 descreve isso e cita Formspree/Basin/Netlify apenas como opções, não configuradas. Confiança: alta (código); se produção difere do repositório: a confirmar (README.md:7 diz que a produção é bundle gerado por Hostinger Horizons).
- Deploy: `deploy.sh:3,11` rsync/SSH para Hostinger (hospedagem do site estático, não da ferramenta).

## 4. Matriz de itens exigidos (todos "a confirmar")

| Item | Situação |
|---|---|
| O que é / finalidade | a confirmar |
| Dados pessoais tratados e titulares (destinatários, remetentes, usuários internos) | a confirmar |
| Origem dos dados (listas, CRM/Salesforce, planilhas, formulário do site) | a confirmar |
| Destino / provedor de envio (SMTP, SES, SendGrid, Gmail/Workspace, outro) e país | a confirmar |
| Operadores/terceiros | a confirmar |
| Retenção e exclusão | a confirmar |
| Autenticação, permissões, criptografia, logs | a confirmar |
| Descadastro (opt-out) e base legal | a confirmar |
| Transferência internacional | a confirmar |

## 5. Perguntas ao responsável técnico

1. Onde está a ferramenta (repositório, URL, servidor/hospedagem)? Pode dar acesso ao código?
2. Para que é usada (marketing/prospecção, comunicação com clientes, transacional, interna)?
3. Quem a usa (equipe interna, quais pessoas) e como autentica (login, SSO, chave)?
4. Quem são os destinatários (clientes, leads, candidatos, parceiros, europeus/UE)? Quais dados de cada um (nome, e-mail, empresa, cargo, outros)?
5. De onde vêm as listas (Salesforce, planilha, formulário do site, compra de lista, LinkedIn)? Como foi obtido o consentimento/qual a base legal?
6. Qual provedor de envio (SMTP, SES, SendGrid, Mailchimp, Gmail/Workspace…), em qual país, e há contrato/DPA?
7. Existe link de descadastro e lista de supressão? Como são atendidos pedidos de titulares?
8. Há rastreamento de abertura/clique (pixels, links rastreados)? Com qual serviço?
9. Onde ficam logs, histórico de envios, bounces e listas? Em qual banco/armazenamento e país?
10. Qual o prazo de retenção e como é feita a exclusão?
11. Que segredos são usados (chaves de API/SMTP) e como são guardados? Há criptografia em trânsito/repouso, backups e controle de acesso?
12. Há suboperadores ou integrações (CRM, IA/geração de texto, planilhas)?
13. O formulário de contato do site alimenta essa ferramenta? Qual o destino real em produção?

## 6. Recomendação

Não redigir a política desta ferramenta com fatos; usar `[PREENCHER: ...]` até as respostas acima. Reavaliar este relatório quando o código for disponibilizado.
