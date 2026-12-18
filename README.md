<p align="center">
  <img src="assets/images/logo-jcp.svg" alt="Just Code People" width="480" />
</p>

# Just Code People — Website

Site institucional da Just Code People, consultoria Salesforce de Curitiba/PR com foco em empresas europeias. HTML, CSS e JavaScript puros, sem build, em inglês, português (BR) e alemão.

Produção: [justcodepeople.com](https://www.justcodepeople.com). Este repositório é uma reconstrução editável do site, que em produção é um bundle gerado pelo Hostinger Horizons.

## Tecnologias

- **HTML5**: uma página por arquivo, na raiz.
- **CSS3**: um único arquivo (`assets/css/style.css`), com variáveis CSS e layout responsivo (Flexbox e Grid).
- **JavaScript puro**: sem framework, sem bundler, sem `package.json`.
- **Fonte Inter** (Google Fonts) e algumas fotos do Unsplash, as únicas requisições externas.
- **Hospedagem**: Hostinger, via `rsync` (`deploy.sh`).

## Estrutura

```
.
├── index.html  solutions.html  team.html  about.html  portfolio.html  contact.html
├── privacy.html                       # Política de Privacidade geral
├── privacy-social-posting-tool.html   # Política da Ferramenta de Postagem
├── partials/                         # head, header, footer e WhatsApp (fonte única)
├── assets/
│   ├── css/style.css                  # Todo o estilo do site
│   ├── js/i18n.js                     # Traduções EN / PT-BR / DE
│   ├── js/main.js                     # Tradutor, menu, carrossel, formulário
│   ├── js/hero-motion.js              # Movimento de cor no hero
│   └── images/                        # Logo, sede, projetos, equipe, tecnologias
├── deploy.sh                          # Publicação via rsync
├── sync-partials.sh                   # Grava partials/ dentro das páginas
├── stamp-assets.sh                    # Versão (?v=hash) de CSS e JS
└── docs/                              # Documentação interna (não é publicada)
```

## Rodar localmente

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080`. Use um servidor, não `file://`.

## Como editar header/footer/WhatsApp/head

Esses blocos aparecem nas 8 páginas e vivem em `partials/` (`head-start`, `head-end`, `header`, `footer`, `whatsapp`). Cada página continua sendo um `.html` completo na raiz, com o bloco entre marcadores `<!-- @partial X -->` e `<!-- @end X -->`.

1. Edite o arquivo em `partials/`, nunca o trecho entre os marcadores nas páginas.
2. Rode `./sync-partials.sh` para gravar a mudança nas páginas (`./sync-partials.sh --check` só confere, sem gravar).
3. Rode `./stamp-assets.sh`.

## Como funciona a tradução

O HTML é escrito em **inglês**, e o JavaScript troca os textos no navegador, sem recarregar a página. Não há um arquivo por idioma.

- **Dicionário:** `assets/js/i18n.js`. A chave é o texto em inglês exatamente como está no HTML, e o valor é a tradução em `pt` e em `de`.
- **Aplicação:** o `main.js` guarda os textos originais e troca os que tiverem entrada no dicionário. Texto sem entrada fica em inglês, e a página nunca quebra.
- **Idioma:** escolhido no botão do cabeçalho (no celular, dentro do menu), guardado em `localStorage["jcp-lang"]`. Na primeira visita vale o idioma do navegador.
- **Título e description:** ficam no mapa `meta` do mesmo arquivo.

Para traduzir um texto novo, adicione a frase em `pt` e em `de`:

```js
pt: { 'Your new headline': 'Sua nova chamada' },
de: { 'Your new headline': 'Ihre neue Überschrift' }
```

Parágrafos com `<a>` ou `<strong>` no meio viram vários textos, e cada trecho precisa da própria chave.

## Política de Privacidade

O link fica na área **Legal & Privacy**, no rodapé de todas as páginas. `privacy.html` traz a política geral e, no final, grupos expansíveis com as políticas específicas.

> Os textos são **rascunhos** com marcadores `[PREENCHER]` e `[AVALIAR GDPR]`. Não publique sem a revisão do jurídico ou do DPO.

## Cache e deploy

```bash
./sync-partials.sh      # rode depois de editar algo em partials/
./stamp-assets.sh        # rode depois de mudar style.css, i18n.js ou main.js
./deploy.sh              # simulação (não envia nada)
./deploy.sh --apply      # publica
```

O `deploy.sh` roda `sync-partials.sh` e `stamp-assets.sh` antes de publicar e nunca envia `.git`, `docs/`, `partials/`, `CLAUDE.md`, `.claude/` nem o README.

## Formulário de contato

Sem configuração, o formulário abre o e-mail do visitante com a mensagem preenchida. Para receber direto na caixa de entrada, preencha `CONTACT_ENDPOINT` no topo de `assets/js/main.js` com a URL de um serviço que aceite `POST` em JSON (Formspree, Basin ou uma função sua). Isso envia dados pessoais a um terceiro: atualize a política de privacidade antes.

## Contato

Just Code People · CNPJ 67.097.293/0001-48 · [info@justcodepeople.com](mailto:info@justcodepeople.com)
