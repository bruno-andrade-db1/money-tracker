# Definição de Arquitetura

## Padrão Arquitetural Adotado

**Padrão:** Monólito Frontend em Camadas (SPA) com arquitetura orientada a estado (Redux + Saga)

**Justificativa:**
O projeto é uma aplicação única (PWA) com domínio bem definido e foco em evolução incremental, o que favorece um monólito frontend em vez de decomposição distribuída.
A combinação React + Redux + Saga organiza responsabilidades entre UI, estado e efeitos colaterais, reduzindo acoplamento entre tela e regras de orquestração.
Para o contexto atual (time enxuto, ritmo contínuo de entregas e necessidade de manutenção simples), esse padrão oferece boa previsibilidade, baixo custo operacional e clareza para onboarding.

---

## Como o Sistema está Organizado

O sistema está organizado em uma SPA React com separação por responsabilidades dentro de src/: componentes de UI em components/, páginas e composição em containers/, estado global com actions/, reducers/, selectors/ e sagas/.
As entidades de domínio ficam em entities/, concentrando tipos e contratos de negócio usados entre camadas.
Rotas ficam em router/, utilitários em util/ e configuração de store em store/.
A comunicação principal ocorre pelo fluxo unidirecional: UI dispara actions, reducers atualizam estado síncrono, sagas executam efeitos assíncronos (incluindo persistência/sincronização) e selectors expõem dados derivados para renderização.

---

## Decisões Arquiteturais Importantes

| Decisão | O que foi decidido | Justificativa |
|---|---|---|
| Gestão de estado | Uso de Redux como fonte central de estado da aplicação | Permite previsibilidade de transições de estado, facilita depuração e mantém fluxo consistente em uma aplicação orientada a dados financeiros. |
| Efeitos assíncronos | Uso de Redux-Saga para orquestração de side effects | Separa regras assíncronas da UI, melhora testabilidade e mantém lógica de sincronização/persistência desacoplada dos componentes visuais. |
| Persistência offline-first | Dados financeiros persistidos localmente via PouchDB com sincronização opcional | Atende requisito principal de funcionamento offline e garante continuidade de uso em cenários de conectividade limitada. |
| Arquitetura de interface | Separação entre components (apresentação) e containers (composição/conexão com estado) | Reduz acoplamento entre renderização e regras de integração com store, facilitando manutenção e reuso. |
| Observabilidade e identidade | Integração com Sentry (monitoramento) e Auth0 (autenticação, quando habilitado) | Suporta qualidade operacional e evolução do produto com capacidade de diagnóstico e controle de acesso em cenários que exigirem autenticação. |
| Build e execução | Toolchain Vite + TypeScript em codebase mista JS/TS | Garante build e dev server modernos com adoção incremental de tipagem sem exigir migração disruptiva do legado em JavaScript. |

---

## Diagramas

**Visão arquitetural atual (alto nível):** `ARCHITECTURE.puml` - diagrama de componentes e integrações do sistema.
**C1 — Contexto:** ainda não materializado neste repositório.
**C2 — Containers:** ainda não materializado neste repositório.
**C3 — Componentes:** representado atualmente por `ARCHITECTURE.puml`.

---

**Lembrete:** este documento descreve a intenção arquitetural. Quando houver divergência entre o que está aqui e o que está no código, o código deve ser corrigido - ou este documento deve ser atualizado com um ADR justificando a mudança.
