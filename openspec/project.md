# Project Context

## Purpose
Simple Trello-style kanban board built as a learning sandbox for React and OpenSpec.

The goal is to experiment with frontend patterns, OpenSpec-driven development, and AI-assisted workflows while building a basic board with columns and cards for organizing tasks. The focus is on learning and iteration, not production-hardening.

## Tech Stack
- **Language & Runtime:** TypeScript, Node.js
- **Framework:** React (function components only)
- **Bundler/Dev Server:** Vite
- **Styling:** Tailwind CSS
- **State Management:** React hooks and Context API (no external state library planned)
- **Linting:** ESLint (flat config) with TypeScript, React Hooks, and Vite/React Refresh presets
- **Build:** `tsc -b` for type-checking plus `vite build` for bundling

There is intentionally **no testing stack** configured for this project.

## Project Conventions

### Code Style
- **Components:** React function components only. No class components.
- **Naming:**
  - `PascalCase` for React components and context providers.
  - `camelCase` for variables, functions, hooks, and context values.
- **Files & Modules:**
  - Use TypeScript (`.ts`/`.tsx`) for all new code.
  - Prefer named exports over default exports when reasonable.
- **Hooks:**
  - Follow React Hooks rules (only call hooks at the top level of function components or custom hooks).
  - Use `useEffect` dependencies carefully; avoid disabling lint rules unless absolutely necessary.

Formatting is handled by the ESLint + TypeScript + React configs in this repo; new code should respect existing lint rules.

### Architecture Patterns
- The app is a **single-page React application**.
- Use **presentational components** for UI and **container/logic components** (or hooks) for stateful behavior where it helps clarity.
- Use **React Context** for cross-cutting state that needs to be shared across multiple sections of the UI (e.g., current text being analyzed, detection results, app-level settings).
- Keep concerns separated by folder where it makes sense (e.g., components, hooks, context, and domain-specific logic), but the structure can evolve as this is an experimentation sandbox.

### Testing Strategy
- No automated tests are required for this project.
- Manual testing in the browser (via `npm run dev` / equivalent) is sufficient.
- If tests are added later, they can use a lightweight setup (e.g., Vitest + React Testing Library), but there is **no current requirement** to do so.

### Git Workflow
- This is an **experimentation sandbox**, so the workflow is intentionally simple:
  - All changes can go directly to `main`.
  - Feature branches are optional and used only if they help organize work.
- Commit messages can be informal but should still describe the change clearly.

## Domain Context
- The domain is **lightweight kanban task management**.
- The app is intended to mimic a simple Trello-style board with columns (lists) and cards (tasks) that can move between columns.
- The primary audience is the developer's **work teammates**, who will use this as a playground to explore ideas rather than as a production tool.

Important concepts:
- Board → collection of columns/lists.
- Column/List → grouping of cards (e.g., "To Do", "In Progress", "Done").
- Card → individual task item, potentially with title, description, and simple metadata.

There is no strict requirement today to support multi-board, multi-user, or real-time collaboration; this can evolve as experiments continue.

## Important Constraints
- This is **not** a production system; learning and iteration speed are prioritized over robustness.
- No formal accessibility, performance, or compatibility targets are enforced, but reasonable defaults (e.g., responsive layout, readable text) are encouraged.
- The project may remain **frontend-only** or use mock data while experiments are in progress.

If external services (e.g., storage or auth) are introduced later, secrets should not be embedded directly in the frontend (use environment variables and/or a minimal backend proxy if needed).

## External Dependencies
- Currently, there are **no required external APIs or backend services**; the app can operate with local state and/or mocked persistence.
- Future experiments may integrate with:
  - Simple persistence (e.g., local storage, backend API) for boards and cards.
  - Authentication or multi-user features.

Any such dependencies should be documented here as they are added.
