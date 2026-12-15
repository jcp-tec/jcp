# Pendências das telas de privacidade: respostas encontradas

## 1. Direção / Administrativo

- **Achei. Razão social:** JCP - JUST CODE PEOPLE LTDA, CNPJ 67.097.293/0001-48, inscrição municipal 1.332.594-5. Sede: Rua Heitor Stockler de França, 396, cj. 411 (4º andar), Cond. NeoSuper, Centro Cívico, Curitiba/PR, CEP 80030-030. Fonte: NFS-e 1059 da Moore CWB (Drive, 09/11/2026); o rodapé do site traz o mesmo CNPJ e endereço. Confirmar no contrato social ou cartão CNPJ, porque o nome veio de nota fiscal da contabilidade.
- **Falta. Encarregado (DPO):** nenhuma designação encontrada. Direção: Christian Michael Lemke (COO) e Wiliam Martins Aquino (CMO). Ronald Roderjan é responsável pela Ferramenta de Postagem (EST-14) e pelo POP de memória corporativa.
- **Parcial. Canal oficial para titulares:** aparecem `info@justcodepeople.com` (o POP-JCP-001 manda usar para todas as contas corporativas), `kontakt@justcodepeople.com` (apresentação Sindelfingen) e dois e-mails ocultos pelo Cloudflare no site. Não há decisão sobre qual vale para titulares.
- **Parcial. Telefone/WhatsApp +49:** +49 157 54436602 é o WhatsApp Business da empresa. Em 10/11/2026 Christian pediu ao Ronald que o colocasse no site (Slack). Não há decisão sobre ser canal de titulares.
- **Falta. Data de vigência e última atualização:** sem definição. Em 10/12/2026 Christian ("até por lei a gente precisa dessa página") e Wiliam aprovaram por e-mail a criação da página. Sugestão: usar a data da publicação.
- **Falta. Prazo de resposta aos titulares:** sem definição interna. Cabe ao jurídico fixar, conforme LGPD e, se aplicável, GDPR.
- **Parcial. Autorização para nome, foto e depoimento:**
  - Thorsten Bento Harras: e-mail de 11/11/2026 dele ao Christian aprovando a citação ("Zitat passt"), sugerindo ajuste de texto e enviando o retrato. Christian encaminhou ao Ronald em 12/11 para pôr no site como depoimento. É evidência por e-mail, não um termo formal.
  - Christian, Wiliam e Ronald: nenhum termo ou aceite encontrado. Os dois primeiros são da direção; Ronald atua no projeto "Estágio" do Jira.

## 2. Responsável técnico: site

- **Parcial. Site em produção igual ao repositório? Cookies, analytics, pixel, chat:** não consegui verificar o código. O site usa Cloudflare (e-mails ocultos) e oferece EN, PT-BR e DE.
- **Parcial. Hostinger:** o n8n roda em um servidor Hostinger (`srv1916136.hstgr.cloud`) e há MySQL na Hostinger citado em proposta. País do servidor, logs e contrato de operador: não encontrei. Conferir no hPanel.
- **Parcial. Provedor do `info@`:** pelos conectores em uso, o e-mail da empresa está no Google Workspace (Gmail, Drive, Calendar; aliases `agente@` e `social@` no mesmo domínio). É inferência, não confirmei o plano. Wiliam disse em 01/12 que não é superadmin da conta Google.
- **Falta. Formulário de contato:** campos Nome, E-mail, Assunto e Mensagem. Endpoint não identificado (nenhum Formspree ou Basin nas buscas). O n8n é um possível backend, mas não há decisão registrada.
- **Falta. Google Fonts e Unsplash:** nada encontrado. Decisão do responsável técnico, com a aprovação exigida pela regra 3 do `CLAUDE.md`.
- **Falta. Contratos com operadores (DPA):** nenhum encontrado no Drive ou no e-mail. O PDF comercial da Sindelfingen afirma ao cliente "GDPR/LGPD, data processing agreements, applicable contractual clauses and access controls"; a política precisa ser coerente com essa promessa.
- **Parcial. Segurança e incidente:** existe o POP-JCP-001 (19/11/2026), que exige e-mail institucional nas contas, gerenciador de senhas e menor privilégio, e recomenda verificação em duas etapas (já ativada na conta do Ronald). Nenhum procedimento de incidente encontrado.

## 3. Responsável técnico: Ferramenta de Postagem

Fonte principal: doc "SOC Redes Sociais - Escopo e guia de acesso" (Drive, atualizado em 07/12/2026).

- **Achei. Uso exclusivamente interno?** Sim, pelo desenho: pedidos e aprovações no canal privado #redes-sociais, aprovação restrita a Ronald, Wiliam e Christian. A publicação, porém, é pública nas páginas da empresa.
- **Parcial. Dados pessoais de terceiros nos posts:** não há regra. Exemplo: o post do World Tour (18/11) usaria fotos da equipe no evento ("temos apenas 2 fotos, pode usar", Christian, 24/11), sem registro de autorização de quem aparece.
- **Parcial. Slack lê e-mails ou perfis?** Escopos documentados: chat:write, histórico e leitura de canais, files:read, users:read, reactions:read. O doc lista como pendência "confirmar que o escopo users:read.email está funcionando", então ele provavelmente foi pedido. Confirmar em api.slack.com/apps (app A0CMCTPCFFF).
- **Falta. País/região dos servidores e mecanismo de transferência:** só se sabe que o n8n está na Hostinger. Slack, LinkedIn e Meta (API Graph v24.0): sem informação. Região do n8n a conferir no hPanel.
- **Falta. DPA com fornecedores:** nenhum encontrado.
- **Parcial. Retenção:** fila (SOC Fila) e log (SOC Log) ficam em tabelas do n8n, sem prazo definido. O doc lista como pendência "limpar as linhas de teste". O token da Página aparece nos dados das execuções do n8n.
- **Parcial. Quem acessa o n8n:** conta de equipe; Wiliam convidou Ronald em 26/11. Permissões por usuário não documentadas.
- **Achei. Aprovadores:** Ronald, Wiliam e Christian, conferidos por nome ou usuário do Slack. Melhoria prevista: conferir por ID do Slack.
- **Parcial. Credenciais:** ficam em Credentials do n8n; senhas e tokens não circulam em chat. O token do LinkedIn dura 60 dias e não renova sozinho. Falta confirmar a proteção das execuções e o uso de gerenciador de senhas.
- **Parcial. LinkedIn no perfil pessoal:** hoje a conexão OAuth é o perfil pessoal do Ronald, em teste. Ele mesmo montou e conectou, então está ciente, mas não há registro escrito nem base legal. Em 03/12/2026 Wiliam decidiu seguir pela API de Community Management para a Página da empresa; o app "SOC Redes Sociais Empresa" está verificado e nenhuma solicitação foi enviada ainda. Risco registrado pelo Ronald: os termos do LinkedIn proíbem automatizar postagens (seção 3.1).

## 4. Jurídico / DPO

Nada encontrado sobre decisões jurídicas. Só há contexto para embasar a análise.

- **Falta. Base legal (LGPD, art. 7º) por finalidade:** sem registro. Finalidades a revisar: contato por formulário e e-mail, idioma, entrega do site, anti-spam, exibição da equipe e depoimento, Ferramenta de Postagem.
- **Falta. GDPR:** decisão jurídica. Indícios nos materiais da própria empresa: foco declarado em empresas europeias (DACH), site em alemão, telefone +49, apresentação "Sindelfingen" com promessa de GDPR e projeto de referência CRM Change / Powerful Change UG (Alemanha). Representante na UE e autoridade de controle: sem informação.
- **Falta. Transferência internacional (art. 33):** sem decisão.
- **Falta. `localStorage` e "não exibimos banner de cookies":** sem avaliação.
- **Falta. Prazos de retenção:** sem definição.
- **Falta. Crianças e adolescentes:** sem procedimento.
- **Falta. Idioma que prevalece:** sem decisão. O site oferece EN, PT-BR e DE.
- **Falta. Aviso de privacidade no formulário:** sem decisão.
- **Falta. Revisão por falante nativo (EN e DE):** sem registro. Thorsten Harras escreve em alemão e já ajustou o texto do depoimento; pode ser consultado.
