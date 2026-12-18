# Ajuste: idiomas da política e prevalência do português (seção 12)

Rascunho para revisão jurídica/DPO. Base: decisão da direção confirmada pelo usuário em 15/12/2026 (política publicada em PT-BR, EN e DE; o português prevalece em caso de diferença).

## Onde entra

`privacy.html`, seção 12 (`id="atualizacoes"`, linhas 220-226). Novo `<p>` logo após a linha 223 ("The current version is always on this page.") e antes de "Effective date".

```html
<p>The current version is always on this page.</p>
<p>This policy is available in Portuguese, English and German. If the versions differ, the Portuguese version prevails.</p>
<p>Effective date: [PREENCHER: data de vigência]</p>
```

## Chave EN exata (para `assets/js/i18n.js`)

`This policy is available in Portuguese, English and German. If the versions differ, the Portuguese version prevails.`

## Traduções

| Idioma | Texto |
|---|---|
| EN (original) | This policy is available in Portuguese, English and German. If the versions differ, the Portuguese version prevails. |
| PT-BR | Esta política está disponível em português, inglês e alemão. Se houver diferença entre as versões, prevalece a versão em português. |
| DE | Diese Richtlinie ist auf Portugiesisch, Englisch und Deutsch verfügbar. Bei Abweichungen zwischen den Fassungen gilt die portugiesische Fassung. |

## Linhas para o dicionário (inserir após a chave 'The current version is always on this page.')

Bloco PT (junto a ~linha 388):

```js
'This policy is available in Portuguese, English and German. If the versions differ, the Portuguese version prevails.': 'Esta política está disponível em português, inglês e alemão. Se houver diferença entre as versões, prevalece a versão em português.',
```

Bloco DE (junto a ~linha 785):

```js
'This policy is available in Portuguese, English and German. If the versions differ, the Portuguese version prevails.': 'Diese Richtlinie ist auf Portugiesisch, Englisch und Deutsch verfügbar. Bei Abweichungen zwischen den Fassungen gilt die portugiesische Fassung.',
```

## Pendências para o jurídico/DPO

- Confirmar se a cláusula de prevalência do português é suficiente para o público europeu (consumidores/titulares na UE podem exigir informação em língua compreensível). `[AVALIAR GDPR: idioma da informação ao titular e eficácia da cláusula de prevalência]`
- Aplicar a mesma frase nas políticas por ferramenta (ex.: `privacy-social-posting-tool.html`), se a decisão valer para elas; não foi pedido aqui.
- Conferir a tradução alemã (rascunho, sem revisão por falante nativo/jurídico).

## Evidências

- `privacy.html:220-226`: seção 12 e posição da frase "The current version is always on this page." (linha 223).
- `assets/js/i18n.js:388` (PT) e `:785` (DE): chave existente usada como âncora de inserção; estilo de tradução existente ("política"/"Richtlinie", "versão"/"Fassung").
- Decisão da direção: informada no pedido (15/12/2026); nada além disso foi acrescentado.
