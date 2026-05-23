# Restrições e Decisões Técnicas

## Tecnologias Proibidas

| O que não usar | Motivo | Alternativa recomendada |
|---|---|---|
| Novo estado global fora de Redux (ex: MobX, Zustand, Recoil) | Introduz múltiplas fontes de verdade e aumenta acoplamento entre módulos já estruturados em actions/reducers/selectors/sagas. | Manter Redux como estado central da aplicação. |
| Nova camada de efeitos assíncronos fora de Saga (ex: thunks ad hoc espalhados na UI) | Fragmenta regras de orquestração e reduz previsibilidade/testabilidade de fluxos de sincronização e persistência. | Implementar fluxos assíncronos em Redux-Saga. |
| Substituir Vite por toolchain legado sem ADR (ex: reintrodução de react-scripts) | Reversão aumenta custo de build, manutenção e onboarding, além de desalinhar scripts atuais do projeto. | Manter Vite e plugin React como padrão de build/dev server. |
| Persistir dados financeiros apenas em memória de sessão | Quebra requisito offline-first e aumenta risco de perda de dados no uso real. | Persistir localmente com PouchDB e sincronização opcional. |

---

## Restrições de Ambiente

| Restrição | Descrição | Impacto no projeto |
|---|---|---|
| Aplicação web offline-first | O sistema precisa continuar funcional sem conectividade constante. | Decisões de arquitetura e dados devem priorizar persistência local e sincronização desacoplada. |
| Execução principal no navegador (SPA) | Não há backend monolítico dedicado no repositório para centralizar regras de negócio. | Regras de domínio, validações e orquestração precisam ser bem estruturadas no frontend. |
| Codebase mista JavaScript/TypeScript | Nem todos os módulos estão totalmente tipados. | Mudanças devem ser incrementais, evitando migração em massa sem planejamento. |
| Compatibilidade com fluxo npm existente | Scripts e pipeline atuais dependem de npm, Vite, Vitest e Playwright. | Novas automações devem integrar ao ecossistema já adotado, sem duplicar ferramentas. |

---

## Restrições de Segurança e Compliance

| Requisito | Descrição | Como é atendido |
|---|---|---|
| Dados financeiros do usuário | Informações de transações exigem tratamento cuidadoso para evitar exposição indevida. | Persistência local controlada, minimização de dados enviados a serviços externos e uso de integrações específicas (quando habilitadas). |
| Criptografia em trânsito | Comunicação com serviços externos deve ocorrer em canal seguro. | Uso de endpoints HTTPS para serviços externos e ambientes publicados. |
| Controle de acesso (quando aplicável) | Fluxos autenticados não podem ser implementados com lógica caseira insegura. | Uso do SDK Auth0 para autenticação/autorização quando o fluxo exigir identidade. |
| Observabilidade segura | Erros devem ser monitorados sem vazar informação sensível. | Integração com Sentry com revisão de payload e boas práticas de mascaramento de dados sensíveis. |

---

## Decisões Tomadas e Não Reverter

| Decisão | Contexto | Por que não reverter |
|---|---|---|
| Arquitetura SPA com React + Redux + Saga | Estrutura consolidada no código atual, com separação entre UI, estado e efeitos. | Reverter exigiria retrabalho amplo em fluxos centrais, testes e organização de módulos. |
| Estratégia offline-first com PouchDB | Requisito de negócio do produto para funcionamento sem internet. | Abandonar essa decisão compromete valor principal do produto e a experiência em mobilidade. |
| Toolchain Vite + Vitest + Playwright | Fluxo de build/testes já operacional no projeto e validado em execução local. | Trocar sem ADR aumenta custo operacional, cria regressão de produtividade e exige reconfiguração extensa. |
| Deploy estático com Surge (ambientes app/demo) | Pipeline e scripts já apontam para publicação estática em domínio existente. | Reverter altera operação de release e exige redefinição completa de entrega/infraestrutura. |
