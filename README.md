De<p align="center">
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
├── assets/
│   ├── css/style.css                  # Todo o estilo do site
│   ├── js/i18n.js                     # Traduções EN / PT-BR / DE
│   ├── js/main.js                     # Tradutor, menu, carrossel, formulário
│   ├── js/hero-motion.js              # Movimento de cor no hero
│   └── images/                        # Logo, sede, projetos, equipe, tecnologias
├── deploy.sh                          # Publicação via rsync
├── stamp-assets.sh                    # Versão (?v=hash) de CSS e JS
└── docs/                              # Documentação interna (não é publicada)
```

## Rodar localmente

```bash
python3 -m http.server 8080
```

Acesse `http://localhost:8080`. Use um servidor, não `file://`.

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
./stamp-assets.sh        # rode depois de mudar style.css, i18n.js ou main.js
./deploy.sh              # simulação (não envia nada)
./deploy.sh --apply      # publica
```

O `deploy.sh` nunca envia `.git`, `docs/`, `CLAUDE.md`, `.claude/` nem o README.

## Formulário de contato

Sem configuração, o formulário abre o e-mail do visitante com a mensagem preenchida. Para receber direto na caixa de entrada, preencha `CONTACT_ENDPOINT` no topo de `assets/js/main.js` com a URL de um serviço que aceite `POST` em JSON (Formspree, Basin ou uma função sua). Isso envia dados pessoais a um terceiro: atualize a política de privacidade antes.

## Contato

Just Code People · CNPJ 67.097.293/0001-48 · [info@justcodepeople.com](mailto:info@justcodepeople.com)
