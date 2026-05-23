# Detalhamento do Escopo Macro do Projeto

## Visão Geral do Produto

Money Tracker é um aplicativo web progressivo para gestão financeira pessoal com foco em uso diário, simplicidade e operação offline-first.
O produto resolve a fragmentação do controle financeiro em planilhas e anotações dispersas, centralizando receitas, despesas, contas e categorias em um único fluxo.
Ao final do projeto, espera-se um sistema confiável para registro, análise e acompanhamento financeiro, com persistência local robusta e sincronização opcional em nuvem.
Toda decisão de escopo deve priorizar clareza para o usuário final, consistência de dados e continuidade de uso em desktop, tablet e mobile.

---

## Roadmap

| Ordem | ID | Módulo | O que entrega ao negócio |
|---|---|---|---|
| 1 | MODULE-001 | Gestão de Transações, Contas e Tags | Base operacional do produto para registrar e organizar movimentações financeiras com consistência. |
| 2 | MODULE-002 | Relatórios e Visão Analítica | Visibilidade do comportamento financeiro para apoiar decisões e planejamento. |
| 3 | MODULE-003 | Persistência Local e Sincronização em Nuvem | Continuidade de uso offline e proteção de histórico com sincronização opcional. |
| 4 | MODULE-004 | Configurações, Importação/Exportação e Evolução de UX | Flexibilidade de uso, portabilidade de dados e melhoria contínua da experiência. |

---

## Módulos e Features

---

### MODULE-001 — Gestão de Transações, Contas e Tags

Este módulo cobre o núcleo transacional do sistema e resolve a necessidade de registrar receitas e despesas com estrutura mínima para análise futura.
É usado principalmente por usuários finais e usuários power, que precisam organizar movimentações por conta, categoria e contexto.
Entrega valor imediato ao transformar registros financeiros dispersos em uma base padronizada e consultável.

#### FEATURE-001 — Cadastro e Edição de Transações

Permite criar, editar e excluir transações de receita e despesa com valor, data, descrição e vinculação a conta/categoria.
Atende o usuário final no uso diário e garante que os dados mínimos para análise estejam sempre disponíveis.
Como regra de negócio, a transação precisa manter consistência de tipo (entrada/saída) e não pode ser persistida sem os campos obrigatórios definidos pelo domínio.

#### FEATURE-002 — Gestão de Contas e Tags

Permite cadastrar e manter contas financeiras e tags para organização das transações.
Atende usuários que precisam segmentar gastos e receitas por origem, finalidade ou contexto pessoal.
Entrega melhor rastreabilidade e facilita filtragem e agrupamento nos relatórios, mantendo nomenclatura consistente e evitando duplicidades semânticas no cadastro.

---

### MODULE-002 — Relatórios e Visão Analítica

Este módulo transforma os dados operacionais em informação útil para tomada de decisão financeira.
É voltado a usuários que desejam acompanhar tendências de gasto, distribuição por categoria e saldo ao longo do tempo.
Entrega valor ao reduzir esforço de consolidação manual e aumentar previsibilidade de planejamento pessoal.

#### FEATURE-003 — Dashboard de Indicadores Financeiros

Apresenta visão consolidada de receitas, despesas, saldo e principais variações em período selecionado.
Atende tanto consulta rápida do usuário final quanto análises mais frequentes do usuário power.
Como regra, os indicadores devem respeitar filtros aplicados e manter consistência com os dados transacionais já persistidos.

#### FEATURE-004 — Relatórios por Período, Conta e Categoria

Permite explorar dados com recortes por data, conta, categoria e tags para identificar padrões de comportamento financeiro.
A feature apoia análise mensal/semanal e comparação de períodos para decisões de ajuste de orçamento.
Entrega valor por oferecer leitura detalhada sem necessidade de exportar para ferramentas externas em tarefas comuns de acompanhamento.

---

### MODULE-003 — Persistência Local e Sincronização em Nuvem

Este módulo garante o funcionamento offline-first e a continuidade de uso em diferentes contextos de conectividade.
É crítico para confiabilidade do produto e para usuários que registram movimentações em mobilidade.
Entrega valor ao preservar histórico local e possibilitar sincronização opcional sem comprometer a experiência principal.

#### FEATURE-005 — Persistência Local com PouchDB

Mantém dados financeiros no dispositivo para uso contínuo mesmo sem internet.
Atende todos os perfis de usuário, pois é a base de disponibilidade e responsividade da aplicação.
Como restrição, o armazenamento local deve manter integridade das entidades e suportar leitura/escrita consistente durante uso offline prolongado.

#### FEATURE-006 — Sincronização Opcional em Nuvem

Permite sincronizar dados locais com backend/nuvem quando o usuário optar por esse comportamento.
A feature reduz risco de perda de histórico e facilita continuidade entre sessões/dispositivos compatíveis.
Como regra, conflitos e falhas de comunicação devem ser tratados com feedback claro ao usuário, sem bloquear o uso offline do sistema.

---

### MODULE-004 — Configurações, Importação/Exportação e Evolução de UX

Este módulo reúne capacidades de personalização e portabilidade de dados, além de melhorias contínuas de usabilidade.
Atende usuários que precisam ajustar comportamento do app e mover dados entre contextos.
Entrega valor ao aumentar autonomia do usuário e reduzir fricção de adoção e manutenção de longo prazo.

#### FEATURE-007 — Configurações Gerais da Aplicação

Disponibiliza preferências e ajustes de funcionamento do app em uma área dedicada.
Atende usuários que desejam adaptar a experiência ao próprio fluxo de uso.
Como regra, alterações de configuração devem ser persistidas de forma segura e refletidas de forma consistente nas telas relacionadas.

#### FEATURE-008 — Importação e Exportação de Dados

Permite exportar dados financeiros para backup e importar conteúdo previamente estruturado.
A feature atende cenários de migração, recuperação e interoperabilidade básica entre ambientes.
Como restrição, o processo deve validar formato e integridade dos dados para evitar corrupção da base local.

---

## Fora do Escopo

| Item excluído | Motivo |
|---|---|
| Integração bancária automática via Open Finance | Aumenta complexidade regulatória, de segurança e de manutenção para o escopo atual. |
| Gestão financeira corporativa multiempresa | Produto é orientado a finanças pessoais, não gestão empresarial. |
| Emissão de documentos fiscais e obrigações contábeis oficiais | Escopo atual não contempla conformidade fiscal formal. |
