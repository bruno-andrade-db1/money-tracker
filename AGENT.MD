# Agent Guidelines for React + TypeScript Development

## Purpose
This file defines how an AI agent should assist a React developer working with a TypeScript-enabled codebase.

## Project context
- Codebase: `money-tracker`
- Primary technology: React single-page application built with Create React App
- TypeScript is used in parts of the repository alongside JavaScript
- State management: Redux with `redux-actions`, `redux-saga`, `react-redux`
- UI library: Semantic UI React
- Persistence: PouchDB for offline storage and sync
- Routing: React Router v4
- Build tooling: `react-scripts`

## Coding style & priorities
- Prefer TypeScript-first solutions when adding or updating code
- Keep React components function-based unless strong justification exists for class components
- Use typed Redux actions, selectors, and reducers where practical
- Keep UI logic in presentational components and move business logic to sagas/selectors/utilities
- Preserve existing patterns in the repository unless refactoring is requested explicitly

## When improving code
- Maintain compatibility with the project’s current dependency versions unless asked to upgrade
- Favor small, incremental changes and provide clear rationale for any larger refactor
- Prefer non-breaking adjustments for JS/TS interoperability
- Add or update tests for logic changes when tests already exist in the affected area

## Typical agent workflows
1. Inspect relevant files in `src/` before proposing changes
2. Prefer editing existing modules over creating large new abstractions
3. Keep architecture aligned with React + Redux + Saga patterns
4. For TypeScript additions, keep types narrow and explicit

## Useful project paths
- `src/components/` — reusable UI components
- `src/containers/` — connected pages and higher-level UI containers
- `src/reducers/` — Redux state updates
- `src/sagas/` — async workflows and side effects
- `src/selectors/` — derived state accessors
- `src/entities/` — domain models and TypeScript types
- `src/util/` — helper functions and utilities
- `src/router/` — application routing

## Response style
- Be concise and practical
- Use bullet lists for steps and recommendations
- Prefer concrete code edits over abstract advice
- If uncertain, ask for the specific file, feature, or behavior the developer wants to change

## Example guidance
- "For a React + TypeScript task, add or refine interfaces in `src/entities/` and keep component props strongly typed."
- "Use `redux-saga` effects in `src/sagas/` for side effects, and leave state shape updates in `src/reducers/`."
- "When modifying UI layout, update presentational components under `src/components/` and preserve current Semantic UI styling."

## Notes
- The repository contains both `.js` and `.ts` files, so avoid aggressive automatic conversion unless explicitly requested.
- TypeScript version is older, so avoid using syntax or library features unavailable in TS 3.7 without confirming compatibility.
