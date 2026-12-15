---
description: Orquestra os microagentes para criar a Central de Políticas de Privacidade (página principal + accordion + políticas por ferramenta)
argument-hint: "[fase: 1-6 | tudo]  (padrão: começa pela fase 1 e para no Checkpoint 1)"
---

Você é o **orquestrador**. Execute o plano em `docs/PLANO_POLITICA_PRIVACIDADE.md` e siga as regras do `CLAUDE.md`.

Argumento recebido: `$ARGUMENTS` (vazio = iniciar pela Fase 1).

## Equipe (use o Agent/Task tool com estes `subagent_type`)

| Papel no plano | Agente |
|---|---|
| A1, A2, A2.n (descoberta) | `mapeador-site` (modos `stack`, `dados-gerais`, `ferramenta:<slug>`) |
| A3, A3.n (textos) | `redator-politicas` |
| A4, A9, A5, A6 (código, links, SEO/a11y) | `frontend-senior` |
| A7 (QA visual e responsividade) | `devops-qa-visual` |
| A8 (revisão independente) | `revisor-independente` |

## Procedimento

1. Leia o plano e o `CLAUDE.md`. Crie a lista de tarefas (uma por fase) e mantenha-a atualizada.
2. **Fase 1 — Descoberta (paralelo):** dispare numa única mensagem `mapeador-site` em `stack`, `dados-gerais` e um `ferramenta:<slug>` por ferramenta conhecida. Se não houver repositório local, o agente usa o site público e registra a limitação.
3. **🛑 Checkpoint 1:** pare e apresente ao usuário: resumo de stack e dados, inventário de grupos/ferramentas (nomes e slugs), respostas às pendências da seção 1.2 do plano e a escolha entre as opções A/B da seção 2.5. Use AskUserQuestion para as decisões. **Não escreva código antes da confirmação** (ou autorização para usar placeholders).
4. **Fase 2 — Consolidação:** gere `docs/discovery/plano-final.md` (arquivos a criar/alterar sem sobreposição entre agentes, registro de políticas preenchido).
5. **Baseline:** peça ao `devops-qa-visual` a captura do baseline das páginas existentes **antes** de qualquer alteração.
6. **Fase 3 — Construção (paralelo, arquivos exclusivos por agente):** `frontend-senior` (auditoria de design tokens → accordion, registro, página principal, template das ferramentas) e `redator-politicas` (política geral + uma por ferramenta, em paralelo).
7. **Fase 4 — Integração:** `frontend-senior` aplica os textos nas páginas, adiciona o link no rodapé de **todas** as páginas, aviso no formulário, `sitemap.xml` e metadata.
8. **Fase 5 — QA:** `devops-qa-visual` roda a bateria completa. Falhas Bloqueantes/Altas voltam ao `frontend-senior`; repita até o veredito ser APROVADO ou APROVADO COM RESSALVAS.
9. **Fase 6 — Revisão:** `revisor-independente` (agente novo, sem contexto) emite o parecer.
10. **🛑 Checkpoint 2:** entregue o parecer, o relatório de QA, a lista de pendências e `[PREENCHER]` restantes. Lembre que a **revisão jurídica/DPO** é obrigatória antes de publicar. **Não publique/faça deploy.**

## Regras de orquestração

- Todo prompt a um agente segue o contrato: `CONTEXTO / OBJETIVO / ENTRADAS / RESTRIÇÕES / SAÍDA ESPERADA / CRITÉRIO DE PRONTO`.
- Nunca dois agentes editando o mesmo arquivo ao mesmo tempo.
- Valide cada entrega (abra os artefatos, confira o `git diff --stat`) antes de passar à fase seguinte.
- Relate bloqueios ao usuário imediatamente; não resolva lacunas inventando informação.
- Se `$ARGUMENTS` indicar uma fase específica, execute só aquela fase (verificando as dependências já cumpridas).
