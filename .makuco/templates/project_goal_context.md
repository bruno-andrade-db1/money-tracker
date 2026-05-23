# Objetivo do Projeto

## Identificação do Sistema

**Nome do sistema:** Money Tracker

**Status:** Em desenvolvimento

**Repositório de código:** https://github.com/ayastreb/money-tracker

**Última atualização:** 2026-05-23 - Bruno Andrade (a confirmar)

### Ambientes

| Ambiente | URL |
|---|---|
| Desenvolvimento | http://localhost:5173 |
| Homologação | https://demo.moneytracker.cc |
| Produção | https://app.moneytracker.cc |

---

## Problema a Ser Resolvido

**Situação atual:** O controle financeiro pessoal ainda costuma ser feito em planilhas manuais, anotações dispersas ou aplicativos com baixa flexibilidade offline. Isso dificulta o acompanhamento consistente de receitas, despesas e saldo por conta/categoria no dia a dia.

**Causa raiz:** Falta uma solução simples, orientada ao uso recorrente, que funcione em modo offline-first e ofereça sincronização opcional em nuvem sem comprometer a experiência principal.

**Impacto:** Usuários têm baixa visibilidade da vida financeira, dificuldade para consolidar histórico e menor capacidade de tomar decisões com base em dados. O custo aparece em perda de tempo, baixa previsibilidade de caixa pessoal e menor qualidade no planejamento financeiro.

---

## Objetivo do Projeto

**Onde devemos chegar com o projeto entregue:**

- Permitir registro e gestão completa de receitas e despesas com categorização por contas e tags.
- Garantir uso contínuo offline em desktop, tablet e mobile, sem perda da funcionalidade principal.
- Disponibilizar relatórios financeiros que apoiem análise de comportamento de gastos e tomada de decisão.
- Oferecer sincronização opcional em nuvem para continuidade de uso entre sessões e dispositivos.

---

## Visão Geral do Sistema

### Propósito

O Money Tracker é um aplicativo web progressivo para controle financeiro pessoal.
Seu foco é permitir que o usuário registre receitas e despesas, organize transações por contas e categorias e acompanhe sua evolução por relatórios.
A solução funciona com persistência local no dispositivo e suporte a sincronização opcional em nuvem, priorizando disponibilidade offline e simplicidade de uso.

### Público-Alvo e Usuários

**Perfil 1 - Usuário Final Individual**
Descrição: pessoa que deseja controlar o próprio orçamento pessoal ou familiar no dia a dia.
O que faz e quando faz: registra despesas e receitas diariamente, consulta saldo e relatórios em fechamentos semanais/mensais.

**Perfil 2 - Usuário Power (controle detalhado)**
Descrição: usuário que utiliza múltiplas contas, tags e filtros para análise granular de gastos.
O que faz e quando faz: configura estrutura de contas/categorias e acompanha indicadores por períodos e recortes específicos.

**Perfil 3 - Mantenedor/Contribuidor Técnico**
Descrição: desenvolvedor responsável por evolução, correções e manutenção do projeto open source.
O que faz e quando faz: implementa funcionalidades, mantém qualidade e garante estabilidade de build, testes e integrações.

### Contexto de Mercado e Posicionamento

**Contexto de mercado:** O sistema atua no segmento de finanças pessoais digitais, com demanda crescente por ferramentas leves, acessíveis e com mobilidade.

**Posicionamento:** Diferencia-se por ser open source, PWA e offline-first, com foco em simplicidade de operação e autonomia do usuário sobre seus dados.

**Público-alvo de mercado:** Pessoas físicas e entusiastas de controle financeiro pessoal que precisam de uma solução prática para uso recorrente, inclusive em cenários com conexão instável.

### Contexto de Uso pelo Cliente

O sistema é usado como ferramenta operacional diária para registrar movimentações financeiras e revisar desempenho por período.
No ecossistema do usuário, ele pode coexistir com bancos e planilhas, mas funciona como ponto central de consolidação de receitas, despesas, contas e categorias.
No projeto atual, a persistência local é suportada por PouchDB e há suporte a sincronização opcional em nuvem.

---

## Contexto de Negócio

**Sobre o negócio:** Produto digital open source voltado à gestão financeira pessoal, com objetivo de reduzir fricção no registro e aumentar clareza na tomada de decisão financeira.

**Domínio e segmento:** Finanças pessoais, orçamento individual/familiar e análise de fluxo de caixa pessoal.

**Processo atual (como as pessoas fazem hoje):** Usuários registram gastos de forma manual ou distribuída em ferramentas diferentes, com baixa padronização e pouca rastreabilidade histórica consolidada.

**Restrições e regras de negócio relevantes:**

- Operação offline deve ser suportada como requisito principal.
- Dados financeiros devem manter consistência em operações locais e sincronizadas.
- Experiência deve funcionar em desktop, tablet e mobile.
- Projeto segue licença MIT e fluxo colaborativo open source.

---

## Escopo Macro do Projeto

| # | Módulo / Epic | Prioridade |
|---|---|---|
| 1 | Gestão de Transações, Contas e Tags | Alta |
| 2 | Relatórios e Visão Analítica | Alta |
| 3 | Persistência Local e Sincronização em Nuvem | Alta |
| 4 | Configurações, Importação/Exportação e Evolução de UX | Média |

---

## Escopo Negativo do Projeto

| O que não será feito | Motivo |
|---|---|
| Integração bancária automática via Open Finance | Aumenta complexidade regulatória e de segurança; fora do foco inicial |
| Gestão financeira corporativa multiempresa | Produto focado em finanças pessoais |
| Funcionalidades fiscais/contábeis oficiais | Escopo atual é controle financeiro pessoal, não conformidade fiscal |

---

## Pessoas e Interesses (Stakeholders)

| Nome | Empresa / Área | Papel no Projeto |
|---|---|---|
| A definir | Produto / Negócio | Patrocinador / Priorização |
| Bruno Andrade | DB1 / TI | QA |
| Jose Francisco da Silva Neto | DB1 / TI | Desenvolvedor |
| Marcos Vinicius de Oliveira | DB1 / TI | QA |
| Comunidade de contribuidores (open source) | Engenharia | Contribuidores / Revisores |
| Usuários finais do app | Cliente final | Usuário final / Validação de valor |

---

**Próximo passo:** com este documento preenchido e revisado, acione o makuco-specify referenciando este arquivo para gerar as specs de cada módulo listado no Escopo Macro.
