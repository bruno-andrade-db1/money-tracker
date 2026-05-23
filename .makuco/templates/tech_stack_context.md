# Stack de Tecnologia

## Linguagem e Runtime

| Item | Tecnologia | Versão | Observação |
|---|---|---|---|
| Linguagem principal | JavaScript + TypeScript | TypeScript 5.9.3 | Codebase mista JS/TS com adoção incremental de tipagem em módulos de domínio e infraestrutura. |
| Runtime / Plataforma | Node.js | >= 8.12 (engine declarada) | Runtime usado para build, testes e execução do ambiente de desenvolvimento via Vite. |
| Gerenciador de pacotes | npm | >= 6 (engine declarada) | Gerencia dependências, scripts e fluxo de build/deploy local. |

---

## Frameworks e Bibliotecas Principais

| Camada | Framework / Biblioteca | Versão | Finalidade |
|---|---|---|---|
| Frontend | React | 18.2.0 | Base da SPA para composição de interface e fluxo de navegação. |
| Gerenciamento de estado | Redux + React Redux | 4.0.0 + 8.1.3 | Estado global previsível e integração com componentes/containers. |
| Orquestração assíncrona | Redux Saga | 0.16.0 | Tratamento de efeitos colaterais e fluxos assíncronos desacoplados da UI. |
| UI Library | Semantic UI React + Semantic UI CSS | 2.1.4 + 2.5.0 | Componentização visual e padronização de interface. |
| Roteamento | React Router DOM | 4.3.1 | Navegação entre telas e rotas internas da aplicação. |
| Persistência local | PouchDB | 7.1.1 | Armazenamento local offline-first de dados financeiros. |
| Build / Dev Server | Vite + @vitejs/plugin-react | 5.4.1 + 4.7.0 | Build moderno, hot reload e execução local da aplicação. |
| Testes unitários/integrados | Vitest | 1.4.4 | Execução de testes no ambiente jsdom para camadas de UI e lógica. |
| Testes E2E | Playwright | 1.60.0 | Testes end-to-end com navegador Chromium e relatório HTML. |

---

## Banco de Dados

| Tipo | Tecnologia | Versão | Uso no sistema |
|---|---|---|---|
| Local (NoSQL embarcado) | PouchDB | 7.1.1 | Armazena transações, contas, tags e demais dados do usuário para funcionamento offline. |
| Relacional | N/A | N/A | Não há banco relacional dedicado neste projeto no estado atual. |
| Cache | N/A | N/A | Não há camada de cache dedicada no estado atual. |
| Busca | N/A | N/A | Não há engine de busca dedicada no estado atual. |

---

## Infraestrutura e Cloud

| Item | Tecnologia | Observação |
|---|---|---|
| Cloud provider | N/A (frontend estático + serviços externos) | Aplicação principal é SPA com deployment estático; integra com serviços de terceiros. |
| Containers | N/A | Não há uso explícito de Docker/Podman no repositório atual. |
| Orquestração | N/A | Não há Kubernetes/ECS/App Service configurado no estado atual. |
| CI/CD | GitHub Actions | Pipeline em .github/workflows/ci.yaml com npm ci, build e testes. |
| Deploy | Surge | Deploy estático para app.moneytracker.cc e demo.moneytracker.cc via script npm run deploy. |
| Monitoramento | Sentry Browser SDK | Captura e monitoramento de erros do frontend em runtime. |

---

## Sistemas e Componentes Externos

| Sistema / Componente | Tipo | Finalidade | Como integra |
|---|---|---|---|
| Auth0 | SDK / Serviço de identidade | Suporte a autenticação/autorização quando habilitado no fluxo do app. | SDK JavaScript no frontend |
| Sentry | SDK / Observabilidade | Monitorar erros e exceções em produção para diagnóstico. | SDK JavaScript no frontend |
| Lambda Exchange | API externa (serverless) | Fornecer dados de câmbio para funcionalidades financeiras relacionadas a moeda. | Chamada HTTP para endpoint serverless |
| Surge | Plataforma de hospedagem estática | Publicação dos artefatos web gerados no build do frontend. | Deploy via CLI/script npm |

---

## Ferramentas de Desenvolvimento

| Ferramenta | Finalidade |
|---|---|
| VS Code | IDE principal para desenvolvimento e manutenção do projeto. |
| Git + GitHub | Controle de versão, colaboração e revisão por pull request. |
| npm scripts | Orquestração de tarefas locais (start, build, test, test:e2e, deploy). |
| Vite | Ambiente de desenvolvimento local com recarga rápida e build de produção. |
| Vitest | Testes de unidade/integração no fluxo local e de CI. |
| Playwright | Automação de testes E2E e geração de relatório HTML de execução. |
