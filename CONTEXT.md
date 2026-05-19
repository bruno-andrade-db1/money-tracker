# Project Context

## Project
- Name: money-tracker
- Type: React single-page application (Progressive Web App)
- Purpose: Track income and expenses with local storage and optional cloud sync
- License: MIT

## Repository structure
- `package.json` — project metadata, dependencies, scripts
- `README.md` — project overview, install and deployment instructions
- `tsconfig.json` — TypeScript configuration
- `public/` — static web assets and PWA manifest
- `src/` — application source code
  - `actions/` — Redux action creators and tests
  - `components/` — React UI components and shared widgets
  - `containers/` — connected UI containers and pages
  - `entities/` — domain models and types
  - `reducers/` — Redux reducers and tests
  - `router/` — application routes
  - `sagas/` — Redux Saga side effects and async workflows
  - `selectors/` — Redux selectors
  - `store/` — store configuration
  - `util/` — utility helpers
- `lambda-exchange/` — serverless exchange handler and configuration
- `docs/` — documentation and site/web assets
- `webtasks/` — CouchDB provisioning and currency exchange helpers

## Technology stack
- React 18
- Redux with `redux-actions`, `redux-saga`, `react-redux`
- TypeScript (v3.7.5) in parts of the codebase
- Semantic UI for UI components
- PouchDB for local storage and sync
- React Router v4
- Create React App (`react-scripts`)
- Sentry browser integration
- Auth0 React SDK for authentication

## Key dependencies
- `react`, `react-dom`, `react-scripts`
- `redux`, `react-redux`, `redux-saga`, `redux-actions`
- `pouchdb`
- `semantic-ui-react`, `semantic-ui-css`
- `react-day-picker`, `chartist`, `chartist-plugin-tooltips`
- `date-fns`, `lodash`
- `typescript`

## Scripts
- `npm start` — run development server
- `npm build` — create production build
- `npm test` — run tests with Create React App
- `npm eject` — eject CRA configuration
- `npm run pretty` — format JS files with Prettier
- `npm run deploy` — build and deploy to Surge

## Notes
- The app is configured for offline-first usage and works on desktop, tablet and mobile.
- Data model includes transactions, accounts, tags, and reports.
- The repository contains both JavaScript and TypeScript files.
- Node engine requirement: `>=8.12`, npm `>=6`.
