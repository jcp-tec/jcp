# Mapeamento de dados pessoais (modo dados-gerais) — justcodepeople.com

Fonte: código-fonte local (HTML/CSS/JS estático). Somente leitura. Não foi analisado o site em produção (o README informa que a produção é um bundle Hostinger Horizons e que este repositório é uma reconstrução: `README.md:5-7`). Diferenças entre repositório e produção: **a confirmar**.

## 1. Tabela principal

| Dado | Onde é coletado | Finalidade provável | Terceiro envolvido | Evidência | Confiança |
|---|---|---|---|---|---|
| Nome, e-mail, assunto, mensagem (formulário de contato) | `contact.html`, form `#contact-form` | Responder a contatos/propostas comerciais | Hoje: o cliente de e-mail do visitante (mailto). Futuro possível: Formspree/Basin/Netlify (apenas comentário de exemplo) | `contact.html:85-104`; `assets/js/main.js:13-17`, `main.js:20` (`CONTACT_ENDPOINT = ''`), `main.js:322-328` (fallback mailto) | alta (comportamento do repo); produção: a confirmar |
| Mesmos dados, caso `CONTACT_ENDPOINT` seja preenchido | POST JSON via `fetch` | Idem | Endpoint não definido; **nenhum provedor configurado** | `main.js:334-338` | alta |
| Campo honeypot `_gotcha` (anti-spam) | `contact.html` | Filtrar bots; descartado no cliente | nenhum | `contact.html:103`; `main.js:318-319` | alta |
| E-mail da empresa recebe a mensagem (via mailto) | Cliente de e-mail do visitante → `info@justcodepeople.com` | Recebimento | Provedor de e-mail da empresa: **a confirmar** | `main.js:21`, `main.js:325` | média |
| Preferência de idioma (`jcp-lang`: en/pt/de) | `localStorage` do navegador, gravado a cada troca de idioma e lido ao carregar | Lembrar idioma escolhido | nenhum (fica no dispositivo; não é enviada) | `main.js:36` (chave), `main.js:120`, `main.js:132` | alta |
| Idioma do navegador (`navigator.language`) | Lido pelo JS para escolher o idioma inicial | Idioma padrão | nenhum | `main.js:134-137` | alta |
| Cookies | Nenhum cookie definido pelo código; nenhum `document.cookie` | — | — | busca em `*.html`/`*.js`: sem ocorrências de `cookie` (exceto comentário em `portfolio.html:58`); **cookies de terceiros (Google Fonts, Unsplash, hospedagem) a confirmar** | média |
| `sessionStorage`, IndexedDB | Não usados | — | — | busca sem ocorrências | alta |
| Banner/gestão de consentimento | Inexistente | — | — | busca por `consent`/`banner` em HTML/JS: nada (só `quote-banner` e banner de imagem, não relacionados) | alta |
| Analytics / pixel / tag manager / chat / reCAPTCHA / mapas / iframes | Não encontrados | — | — | busca por `gtag`, `analytics`, `pixel`, `recaptcha`, `<iframe` em HTML/JS: sem ocorrências. Scripts carregados: só `i18n.js`, `main.js`, `hero-motion.js` (import dinâmico) (`index.html:321-322`; `main.js` fim) | alta (repo); produção a confirmar |
| IP e dados de conexão do visitante | Requisição a Google Fonts (`fonts.googleapis.com`, `fonts.gstatic.com`) em todas as páginas | Carregar a fonte Inter | Google (EUA) | `index.html:9-11` (idem `about/solutions/team/contact/portfolio.html:9-11`) | alta |
| IP e dados de conexão do visitante | Imagens em `images.unsplash.com` (hotlink) | Ilustração | Unsplash (a confirmar operador/CDN e país) | `index.html:166`; `solutions.html:114,260,285`; `about.html:331` | alta |
| IP/logs de acesso do servidor | Hospedagem estática (rsync para Hostinger) | Servir o site; logs: a confirmar | Hostinger (a confirmar país do servidor) | `deploy.sh:11-12` (`HOST`, `REMOTE`); `README.md:5` | média |
| Telefone/WhatsApp da empresa +49 157 54436602 (dado da empresa, número alemão) | Links `wa.me` em todas as páginas, botão flutuante com texto pré-preenchido no idioma ativo | Contato por WhatsApp | WhatsApp/Meta: ao clicar, o visitante sai do site e o tratamento passa a seguir a política do WhatsApp | `contact.html:116,149,170`; `index.html:295,316`; `main.js:122-125` | alta |
| E-mail `info@justcodepeople.com` | Links `mailto:` em todas as páginas | Contato | Provedor do cliente de e-mail do visitante | `contact.html:120,148`; `index.html:294` | alta |
| Links de saída: LinkedIn e Instagram (`just.code.people`) | Rodapé de todas as páginas, `contact.html:122-125`, JSON-LD `sameAs` | Presença social | LinkedIn (Microsoft), Instagram (Meta); são links simples, sem widget/SDK embutido | `contact.html:122,125,151-152`; `index.html:33-34,297-298`; `team.html:32-33` | alta |
| Links de saída para sites de clientes: ohlandbotanica.com, mariacafareli.com.br, crm.justcodepeople.com | `portfolio.html` (`noopener noreferrer`) | Referência de projetos | sites dos clientes | `portfolio.html:121,145,169` | alta |
| Nome + foto + cargo + bio: Christian Michael Lemke (COO), Wiliam Martins Aquino (CMO) | Página pública `team.html`; fotos locais | Apresentar liderança | nenhum | `team.html:93-103`; fotos em `assets/images/team/` | alta (dado exibido); base legal/consentimento dos titulares: a confirmar |
| Nome + foto: Ronald Roderjan (desenvolvedor) | `about.html` (seção "Our development team"); também aparece como autor git do repositório | Apresentar equipe | nenhum | `about.html:209-213` | alta; consentimento a confirmar |
| Depoimento de cliente: nome Thorsten Bento Harras, foto, texto | `index.html` seção Voices | Prova social | nenhum | `index.html:251-267` | alta; autorização de uso de nome/foto/texto: a confirmar |
| Dados corporativos: CNPJ, endereço, telefone no JSON-LD (schema.org) | `<head>` de index e demais páginas | SEO | buscadores (Google etc.) | `index.html:13-34` (telefone `:21`, endereço `:24-30`) | alta |
| Fotos do escritório (HQ) | `about.html`, locais | Institucional | nenhum | `about.html:170-178`; `assets/images/hq/` | alta (pessoas identificáveis nas fotos: a confirmar) |
| Pedido de privacidade/DPO/cookies já existente no site | Nenhuma página/link de privacidade existe | — | — | busca por `privacy`/`privacidade`/`datenschutz`/`cookie` em HTML e `i18n.js`: sem resultados | alta |

## 2. Recursos externos carregados no navegador (resumo)

- Google Fonts (Inter, pesos 300-800): `fonts.googleapis.com` + `fonts.gstatic.com`, em 6 páginas (linhas 9-11 de cada HTML).
- Unsplash: 5 imagens (`index.html:166`; `solutions.html:114,260,285`; `about.html:331`).
- Favicon inline (data URI): sem requisição externa (`index.html:8`).
- Sem CDN de JS/CSS, sem frameworks (CSS e JS locais: `index.html:321-322`).
- Estilos/animações SVG inline em `solutions.html`; sem requisição externa.

## 3. Transferência internacional provável (hipóteses; confirmar)

- Google Fonts: requisição ao Google (provável servidor fora do Brasil/UE; país exato a confirmar). Visitantes UE: tribunal alemão (LG München, 2022) considerou o uso remoto de Google Fonts problemático sob GDPR; considerar self-hosting (exigiria aprovação, regra 3 do CLAUDE.md). Hipótese jurídica, não verificada no código.
- Unsplash: imagens hotlinkadas; operador/CDN e país a confirmar.
- WhatsApp (Meta) e LinkedIn/Instagram: ocorrem apenas se o usuário clicar; tratamento regido pelas políticas deles.
- Hostinger: hospedagem; localização do servidor a confirmar.
- Empresa no Brasil (Curitiba) com foco em clientes europeus (`CLAUDE.md`; `about.html:331`, imagem "European Union"): possível aplicação do GDPR (art. 3(2)), a confirmar com assessoria jurídica; número de contato é alemão (`contact.html:116`).
- Se um endpoint de formulário for ativado (ex.: Formspree, EUA), haverá transferência internacional adicional.

## 4. Outras observações

- O formulário NÃO tem checkbox de consentimento nem aviso/link de privacidade (`contact.html:85-105`).
- Nenhum back-end, banco de dados, fila ou e-mail transacional no repositório (só HTML/CSS/JS estático; `README.md:5-12`, `deploy.sh`).
- Mensagens de erro do formulário exibem o e-mail da empresa (`main.js:347`).
- Não há `.env` nem segredos versionados (`.gitignore` ignora `.env`).

## 5. A confirmar (perguntas objetivas)

1. O site em produção (Hostinger Horizons) é idêntico a este repositório? Há cookies, analytics, pixel ou chat lá? (`README.md:5-7`)
2. Haverá `CONTACT_ENDPOINT` (Formspree/Basin/outro)? Qual provedor e país? Hoje é apenas mailto.
3. Qual provedor hospeda o e-mail `info@justcodepeople.com` (país)? Quem lê e por quanto tempo guarda as mensagens? Prazo de retenção?
4. Hostinger: país do servidor, logs de acesso e prazo de retenção (a Hostinger define; a empresa não).
5. Há autorização (consentimento/contrato) para exibir nome, foto e cargo de Christian, Wiliam e Ronald, e nome, foto e depoimento de Thorsten Bento Harras? Quem pode pedir remoção?
6. Razão social e Encarregado (DPO): nomes e canal. Existe representante na UE (GDPR art. 27)?
7. Base legal e finalidades: contato comercial = legítimo interesse/medidas pré-contratuais? Definir com jurídico.
8. Google Fonts e Unsplash serão mantidos como externos ou hospedados localmente?
9. O número +49 é WhatsApp Business? Quem atende e onde fica armazenado o histórico?
10. Pessoas identificáveis nas fotos do HQ (`assets/images/hq/`)?
11. Outros sistemas internos (CRM, Salesforce, e-mail marketing) usados no atendimento de contatos do site: a confirmar (os dois "tools" internos serão mapeados em modo `ferramenta`).

## 6. Limitações

- Não foi consultado o site em produção nem cabeçalhos HTTP (cookies de servidor, logs).
- A hospedagem (Hostinger) é inferida pelo `deploy.sh`, sem confirmação contratual.
