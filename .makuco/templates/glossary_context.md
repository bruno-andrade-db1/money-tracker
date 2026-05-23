# Glossário do Projeto

## Termos do Domínio

| Termo | Tradução EN | Definição | Evitar (sinônimos incorretos) |
|---|---|---|---|
| Conta | Account | Estrutura usada para organizar a origem ou o destino financeiro das transações do usuário, como carteira, conta corrente ou cartão. É utilizada por usuário final e usuário power para segmentar o fluxo financeiro e permitir leitura por contexto. No projeto, uma transação deve estar vinculada a uma conta válida para manter rastreabilidade do saldo por agrupamento. | Carteira única, cofre, fonte genérica |
| Despesa | Expense | Tipo de transação que representa saída de valor financeiro. É registrada no dia a dia para refletir consumo e compromissos financeiros do usuário. Deve ser interpretada como impacto negativo no saldo consolidado do período. | Compra avulsa, débito livre, gasto sem categoria |
| Receita | Income | Tipo de transação que representa entrada de valor financeiro. É usada para registrar salário, recebimentos ou quaisquer créditos no período. Deve ser contabilizada como impacto positivo no saldo consolidado e usada como base para análise de capacidade de gasto. | Entrada genérica, crédito sem origem |
| Relatório | Report | Visão analítica consolidada das transações por período, conta, categoria e tags. É o recurso usado para converter dados operacionais em informação para decisão financeira. No contexto do produto, relatório não substitui registro transacional; ele depende da qualidade dos dados lançados. | Painel informal, consulta sem filtro |
| Saldo | Balance | Resultado líquido entre receitas e despesas em um recorte de tempo e filtros definidos. É o principal indicador para acompanhamento de saúde financeira pessoal. Pode ser observado em dashboards e relatórios, sempre condicionado aos filtros ativos aplicados pelo usuário. | Caixa livre, valor total sem contexto |
| Sincronização | Sync | Processo opcional de envio e atualização de dados locais para ambiente em nuvem, mantendo continuidade de histórico entre sessões e dispositivos compatíveis. Deve preservar a operação offline como prioridade e tratar falhas/conflitos sem bloquear o uso principal. É usada por usuários que desejam maior segurança e continuidade do dado. | Backup automático obrigatório, espelhamento instantâneo garantido |
| Tag | Tag | Marcador complementar aplicado às transações para detalhar contexto além de conta e categoria, como viagem, trabalho ou saúde. É usada para filtros e análises mais específicas. A tag não substitui a categoria principal, mas adiciona um eixo adicional de leitura. | Categoria secundária, etiqueta solta |
| Transação | Transaction | Registro atômico de movimentação financeira com tipo (receita ou despesa), valor, data e classificação por conta/categoria/tags. É a unidade central do domínio e alimenta todos os indicadores do sistema. Sem transação válida, não há cálculo confiável de saldo nem geração útil de relatórios. | Lançamento informal, anotação livre |

---

## Status e Ciclos de Vida

### Transação

Representa o ciclo de criação, manutenção e remoção lógica da movimentação financeira no histórico do usuário.

| Status | Descrição | Transições permitidas |
|---|---|---|
| Registrada | Transação criada com campos obrigatórios válidos e disponível para cálculo em relatórios. | Pode ir para Editada ou Excluída |
| Editada | Transação previamente registrada que teve algum dado alterado mantendo consistência de domínio. | Pode permanecer Editada em novas alterações ou ir para Excluída |
| Excluída | Transação removida do fluxo ativo de consulta e análise. | Não retorna para status anterior |

### Conta

Representa o ciclo de disponibilidade da conta para vínculo em novas transações.

| Status | Descrição | Transições permitidas |
|---|---|---|
| Ativa | Conta disponível para uso em novos registros de transação e filtros. | Pode ir para Inativa |
| Inativa | Conta mantida para histórico, mas sem uso em novos lançamentos. | Pode retornar para Ativa |

### Sincronização

Representa o estado do processo opcional de atualização de dados entre armazenamento local e nuvem.

| Status | Descrição | Transições permitidas |
|---|---|---|
| Pendente | Há alterações locais aguardando processamento de sincronização. | Pode ir para Em processamento |
| Em processamento | Processo de sincronização em execução. | Pode ir para Concluída ou Falha |
| Concluída | Dados sincronizados com sucesso no ciclo atual. | Pode voltar para Pendente ao surgir nova alteração |
| Falha | Não foi possível concluir a sincronização no ciclo atual. | Pode retornar para Pendente para nova tentativa |

---

## Relações Entre Termos

- Uma Transação pertence a exatamente uma Conta e pode conter zero ou mais Tags.
- Uma Conta pode estar vinculada a muitas Transações ao longo do tempo.
- Relatórios são gerados a partir do conjunto de Transações válidas conforme filtros de período, conta, categoria e tags.
- Saldo é calculado como resultado de Receitas menos Despesas dentro do recorte selecionado.
- Sincronização opera sobre dados locais de Transações, Contas e Tags, sem substituir o uso offline como fluxo principal.

---

## Siglas e Abreviações

| Sigla | Significado | Contexto de uso |
|---|---|---|
| UX | Experiência do Usuário | Usada em discussões de evolução de interface e melhoria de usabilidade no escopo do produto. |
| QA | Quality Assurance | Usada para identificar papel de validação de qualidade no projeto e nos stakeholders. |

---

## Histórico de Alterações

| Data | Termo | Alteração | Motivo |
|---|---|---|---|
| 2026-05-23 | Glossário do projeto | Adicionado | Primeira versão preenchida com termos de domínio do Money Tracker para alinhar vocabulário entre negócio e time técnico. |
