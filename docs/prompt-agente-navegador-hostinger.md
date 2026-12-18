# Prompt para o agente do navegador (Wiliam): levantamento na Hostinger

Como usar: abra o navegador do Wiliam já logado no painel da Hostinger (hPanel), cole o texto abaixo (a partir de "Você é um assistente...") no agente e peça para ele executar. Depois cole a resposta dele no chat para atualizarmos a política.

---

Você é um assistente de navegador que vai ajudar a Just Code People (Curitiba/PR) a completar a Política de Privacidade do site justcodepeople.com, conforme a LGPD. Preciso que você consulte, no painel da Hostinger (hPanel) desta conta e nas páginas públicas da Hostinger, as informações abaixo, e me devolva um relatório.

## Regras de segurança (obrigatórias)

1. Só leia e observe. Não altere nenhuma configuração, não ative nem desative nada, não clique em botões como Salvar, Ativar, Desativar, Renovar, Comprar, Restaurar, Excluir ou Criar backup, e não faça upgrades.
2. Não copie nem reproduza senhas, chaves, tokens, códigos de verificação, números de cartão nem dados de cobrança. Se aparecerem na tela, escreva apenas "existe, não reproduzido".
3. Se o painel pedir login, senha, código de 2FA ou confirmação extra, pare e me avise. Não tente contornar.
4. Não invente. Se não achar uma informação, escreva "NÃO ENCONTRADO" e diga onde procurou. Se algo estiver ambíguo, mostre o texto exato que viu.
5. Para cada resposta, diga onde viu (caminho de menus do hPanel ou endereço da página pública) e a data em que consultou.

## O que preciso descobrir

### 1. Contrato de operador (DPA) com a Hostinger
 1.1. A Hostinger oferece um Termo de Tratamento de Dados (Data Processing Agreement) para esta conta? Procure na página pública de termos legais da Hostinger e dentro do hPanel (configurações da conta, privacidade, legal).
 1.2. Esse termo é aceito automaticamente pelos Termos de Serviço, ou é preciso assinar ou aceitar à parte? Se houver aceite registrado nesta conta, diga a data.
 1.3. O termo cita as cláusulas-padrão da Comissão Europeia ou outro mecanismo de transferência internacional? Copie a frase exata, curta.

### 2. Logs de acesso do site
 2.1. Esta hospedagem (domínio justcodepeople.com) guarda logs de acesso? Procure no hPanel em Hospedagem > Gerenciar > Métricas, Logs de acesso, Estatísticas ou similar.
 2.2. Se guarda: quais dados cada registro contém (por exemplo, endereço IP, data e hora, página acessada, navegador) e por quanto tempo são mantidos. Mostre um exemplo de cabeçalho de coluna, sem copiar endereços IP reais de visitantes.
 2.3. Se o painel não diz o prazo, procure na política de privacidade ou na documentação pública da Hostinger sobre logs e retenção, e cite o trecho.

### 3. Mensagens de e-mail (info@justcodepeople.com)
 3.1. Em hPanel > E-mails, o e-mail da empresa está em qual plano ou serviço de e-mail da Hostinger?
 3.2. Existe alguma configuração de retenção, exclusão automática ou limite de armazenamento para as caixas de e-mail? Descreva o que há.
 3.3. O prazo de guarda e o critério de apagar das mensagens de visitantes e clientes são regras da empresa, e podem não estar no painel. Se não achar nenhuma regra escrita, diga "NÃO ENCONTRADO NO PAINEL" e não invente.

### 4. Segurança da hospedagem
 4.1. Certificado SSL: o domínio justcodepeople.com e o www têm certificado SSL ativo? Qual tipo, emitido por quem e com que validade? (hPanel > Segurança > SSL.)
 4.2. HTTPS forçado: a opção "Forçar HTTPS" está ligada? Abra também http://justcodepeople.com e http://www.justcodepeople.com e diga se o navegador redireciona para https://.
 4.3. Backups: existem backups automáticos? Com que frequência (diário, semanal) e por quanto tempo ficam guardados? Quem pode restaurar? (hPanel > Arquivos > Backups.) Não crie nem restaure backup.
 4.4. Autenticação em duas etapas (2FA): está ativa na conta da Hostinger (conta do Wiliam)? Quem mais tem acesso à conta ou ao hPanel (usuários convidados, acesso delegado)?
 4.5. Outras proteções visíveis no painel: firewall ou WAF, proteção contra DDoS, verificador de malware, proteção de diretórios, Cloudflare. Liste só as que estiverem ativas ou disponíveis no plano.
 4.6. Em hPanel > Avançado ou Segurança, existem opções de proteção de hotlink, bloqueio de IP ou cabeçalhos de segurança configurados? Descreva o que viu.

## Formato da resposta

Devolva uma tabela com as colunas:

| Item | Resposta | Certeza | Onde viu (menu ou URL) |
|---|---|---|---|

Na coluna Certeza use CONFIRMADO (está escrito na tela), INFERIDO (deduzi do contexto) ou NÃO ENCONTRADO.

Depois da tabela, liste:
 A. O que ficou sem resposta e por quê (por exemplo, exige permissão de outra pessoa).
 B. Qualquer coisa que pareceu um risco de segurança ou privacidade (por exemplo, 2FA desligado, sem backup, SSL vencendo), sem corrigir.
