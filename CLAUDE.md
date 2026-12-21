# Contexto do projeto: justcodepeople.com

Site institucional da **Just Code People** (consultoria Salesforce, Curitiba/PR, foco em empresas europeias).
Site **estático em HTML puro** (URLs `.html`): `index`, `solutions`, `team`, `about`, `contact`, `portfolio`.
Idiomas: inglês (padrão), português (BR) e alemão.

## Iniciativa em andamento

Criar a **Central de Políticas de Privacidade**: uma página principal e, no final dela, grupos expansíveis (accordion) que listam as políticas específicas (ex.: "Política de Privacidade de Ferramentas internas" → Ferramenta de Postagem, Ferramenta de Envio de E-mails), cada item levando à sua própria página.

- Plano completo: `docs/PLANO_POLITICA_PRIVACIDADE.md` (**leia antes de agir**).
- Para executar: `/politica-privacidade`
- Para só testar visual/responsividade: `/qa-visual`

## Equipe de microagentes (`.claude/agents/`)

| Agente | Papel |
|---|---|
| `mapeador-site` | Descoberta somente leitura: stack, dados pessoais, terceiros, ferramentas |
| `redator-politicas` | Redige os textos das políticas (LGPD) sem inventar fatos |
| `frontend-senior` | Implementa HTML/CSS/JS replicando exatamente a estrutura e a identidade visual do site |
| `devops-qa-visual` | Testa regressão visual, links, console, acessibilidade e responsividade |
| `revisor-independente` | Revisão final sem contexto prévio |

O Claude principal é o **orquestrador**: planeja, delega, valida e integra. Não implementa diretamente o que um agente pode fazer.

## Regras permanentes

1. **Identidade visual intocável.** Novas páginas usam as mesmas cores, fontes, espaçamentos, componentes, menu, rodapé e breakpoints do site atual. Nunca inventar valores de design.
2. **Estrutura idêntica.** Toda página nova parte de uma página existente como modelo.
3. **Sem novas dependências** (frameworks, bibliotecas, CDNs, fontes) sem aprovação.
4. **Não inventar fatos jurídicos ou de negócio.** O que faltar vira `[PREENCHER: ...]` e entra na lista de pendências. Todo texto de política depende de evidência (arquivo:linha) ou fica "a confirmar".
5. **Escopo mínimo.** Alterar só os arquivos da tarefa.
6. **Nada vai ao ar sem revisão jurídica/DPO.** O Claude não substitui assessoria jurídica.
7. Agentes devolvem artefatos verificáveis (arquivos, diffs, relatórios), nunca só "feito".

## Dados da empresa (fonte: site público)

- Nome fantasia: Just Code People. Razão social: `[PREENCHER]`
- CNPJ: 67.097.293/0001-48
- Endereço: R. Heitor Stockler de França, 396, Unidade 411, Centro Cívico, Curitiba/PR, CEP 80030-030
- E-mail: info@justcodepeople.com
- Encarregado (DPO): `[PREENCHER]`

## Convenções de pastas geradas pelos agentes

- `docs/discovery/` — mapeamentos (stack, dados, design tokens, ferramentas)
- `docs/qa/` — relatórios, screenshots e scripts de teste
- `docs/revisao/` — parecer do revisor independente
