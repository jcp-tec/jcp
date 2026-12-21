---
description: Roda a bateria de QA visual e de responsividade (regressão, links, console, acessibilidade, accordion) com o agente devops-qa-visual
argument-hint: "[páginas ou pastas a testar] (vazio = todas as páginas .html do site)"
---

Use o agente `devops-qa-visual` para validar o site e, se houver, as páginas novas da Central de Políticas de Privacidade.

Escopo informado: `$ARGUMENTS` (vazio = todas as páginas `.html`).

Instruções ao agente:
1. Descobrir os breakpoints reais do site (`@media`) e montar a matriz de viewports (breakpoints ± 1px, mobile, tablet, desktop, ultra-wide).
2. Capturar o **baseline** se ainda não existir em `docs/qa/screenshots/baseline/` (usando a versão anterior do código, por exemplo a branch limpa) e comparar com o estado atual.
3. Executar a bateria A–G definida no seu prompt e gerar `docs/qa/relatorio-qa.md` com veredito, matriz página × viewport, falhas com evidência e itens não verificados.
4. Não alterar o código do site.

Ao terminar, resuma para mim: veredito, falhas Bloqueantes/Altas e o que não foi possível verificar.
