# Gestão do Projeto e Ciclo de Desenvolvimento

## Plataforma de Gestão

**Plataforma:** GitHub (Issues + Pull Requests + Actions)
**URL / Acesso:** https://github.com/ayastreb/money-tracker
**Como solicitar acesso:** abrir issue de contribuição e solicitar permissão aos mantenedores do repositório para colaboração contínua.

---

## Modelo de Organização do Trabalho

| Nível | Nome utilizado | O que representa | Exemplo |
|---|---|---|---|
| 1 - mais alto | Módulo / Epic | Agrupa um conjunto de features de um mesmo objetivo de negócio. | Gestão de Transações, Contas e Tags |
| 2 | Feature | Entrega uma funcionalidade completa percebida pelo usuário. | Cadastro e Edição de Transações |
| 3 | PBI / Story / Task | Entrega pequena, implementável em um único ciclo curto de desenvolvimento. | Validar campos obrigatórios de transação |
| 4 - mais baixo | Sub-task técnica | Atividade técnica específica dentro de um PBI. | Ajustar selector de saldo após edição |

---

## Tamanho e Critérios de um PBI

**Tamanho máximo:** Um PBI deve ser concluível em até 2 dias úteis por um desenvolvedor, incluindo implementação e testes.

**Um bom PBI deve:**
- Ter critério de aceite claro e verificável.
- Poder ser desenvolvido e testado de forma independente.
- Caber em um ciclo curto sem depender de múltiplos merges paralelos.
- Ter valor de negócio ou técnico explícito.

**Um PBI deve ser quebrado quando:**
- A estimativa ultrapassar 2 dias úteis ou envolver múltiplas áreas da aplicação.
- Tiver mais de uma responsabilidade principal.
- Não puder ser validado de forma isolada (funcional ou tecnicamente).

---

## Modelo de Desenvolvimento

**Metodologia:** Scrumban (backlog estruturado com fluxo contínuo de entrega)

**Duração do ciclo:** Fluxo contínuo com checkpoints semanais de priorização e revisão.

**Início do ciclo:** Segunda-feira (revisão do backlog da semana).

---

## Cerimônias e Rituais

| Cerimônia | Frequência | Duração | Objetivo |
|---|---|---|---|
| Planejamento semanal | Semanal | 45min | Priorizar itens da semana e alinhar capacidade do time. |
| Daily async | Diária (assíncrona) | 10-15min | Compartilhar progresso, próximos passos e bloqueios. |
| Refinamento | Semanal | 45min | Detalhar próximos PBIs e revisar critérios de aceite. |
| Review técnica (PR) | Contínua | Conforme demanda | Garantir qualidade de implementação antes do merge. |
| Retro de processo | Quinzenal | 45min | Identificar melhorias de fluxo, qualidade e colaboração. |

---

## Fluxo de Status

| Status | Descrição | Quem move para cá |
|---|---|---|
| Backlog | Item criado e ainda não priorizado para execução. | Responsável de produto / mantenedor |
| Ready | Item refinado, com critério de aceite definido e pronto para execução. | Time no refinamento |
| In Progress | Item em desenvolvimento ativo. | Desenvolvedor responsável |
| In Review | Implementação concluída, PR aberto aguardando revisão. | Desenvolvedor responsável |
| In Test | Item validado funcionalmente e em testes automatizados/manuais. | QA / responsável por validação |
| Done | Item entregue, aceito e integrado ao fluxo principal. | QA + mantenedor após validação final |

---

## Definição de Pronto (Definition of Done)

- Código revisado por pelo menos uma pessoa além do autor.
- Testes relevantes atualizados e passando (unitários/integrados e E2E quando aplicável).
- Build local sem erros e sem regressões evidentes no fluxo principal.
- Critérios de aceite do item validados.
- Documentação atualizada quando houver impacto em arquitetura, escopo ou operação.
- Sem bloqueios abertos de segurança/qualidade considerados críticos para a entrega.

---

## Acompanhamento e Monitoramento

**Responsável pelo acompanhamento:** Mantenedores do projeto e responsável de QA (Bruno Andrade).

**Métricas acompanhadas:**

| Métrica | O que mede | Onde é acompanhada | Frequência |
|---|---|---|---|
| Lead Time | Tempo médio do item entre Ready e Done | Issues/PRs no GitHub | Semanal |
| Throughput | Quantidade de itens concluídos por semana | Board/consulta de Issues | Semanal |
| Taxa de bugs | Bugs abertos x bugs fechados no período | GitHub Issues | Semanal |
| Estabilidade de build | Sucesso/falha em build e testes | GitHub Actions (CI) | A cada PR |

**Reporte para stakeholders:** resumo semanal em texto (status, riscos e próximos passos) e demonstração quinzenal das entregas concluídas.
