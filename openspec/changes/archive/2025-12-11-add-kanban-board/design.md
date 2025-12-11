# Design: Kanban Board Architecture

## Context
Building a minimal Trello-style kanban board as a learning sandbox for React and OpenSpec. The implementation should follow React best practices with proper component separation and single responsibility principle.

## Goals / Non-Goals

**Goals:**
- Clean, maintainable component architecture
- Separation of concerns (UI, state, persistence, types)
- Reusable components with clear responsibilities
- Type-safe data models with TypeScript
- Simple, understandable code structure

**Non-Goals:**
- Complex state management libraries (Redux, Zustand)
- Backend API integration (localStorage only)
- Advanced drag-and-drop libraries (use native HTML5 DnD)
- Testing infrastructure (manual testing only per project conventions)
- Multi-board or multi-user features

## Decisions

### Component Architecture
**Decision:** Split into separate component files with single responsibilities

**Structure:**
```
src/
├── App.tsx                    # Main entry point, renders Board
├── App.css                    # Global app styles
├── types/
│   └── kanban.ts             # TypeScript interfaces (Card, Column, Board)
├── utils/
│   └── storage.ts            # localStorage persistence utilities
└── components/
    ├── Board.tsx             # State management, column orchestration
    ├── Board.css             # Board layout styles
    ├── Column.tsx            # Column UI, card list, column DnD
    ├── Column.css            # Column styles
    ├── Card.tsx              # Card UI, card DnD
    └── Card.css              # Card styles
```

**Rationale:**
- Each component has a single, clear responsibility
- Easy to test and modify individual components
- Follows React community best practices
- Aligns with project's learning goals

**Alternatives considered:**
- Single-file implementation → Rejected: violates single responsibility principle
- Feature-based folders → Rejected: overkill for this small app
- Shared components folder → Rejected: all components are kanban-specific

### State Management
**Decision:** Use React hooks (useState, useEffect) in Board component

**Rationale:**
- Project conventions prefer React Context API over external libraries
- Board state is simple enough for local component state
- No need for global state management complexity

### Drag and Drop
**Decision:** Use native HTML5 Drag and Drop API

**Rationale:**
- No external dependencies needed
- Sufficient for basic drag-and-drop requirements
- Aligns with "simple and minimal" project goals
- Good learning opportunity for native browser APIs

**Implementation approach:**
- Column component handles column drag-and-drop
- Card component handles card drag-and-drop
- Board component coordinates drop events and state updates

### Data Persistence
**Decision:** Separate storage utilities in `utils/storage.ts`

**Functions:**
- `loadBoardState(): BoardState | null` - Load from localStorage
- `saveBoardState(board: BoardState): void` - Save to localStorage

**Rationale:**
- Separates persistence logic from UI components
- Easy to swap storage mechanism later if needed
- Testable in isolation

### Type Safety
**Decision:** Define all data models in `types/kanban.ts`

**Rationale:**
- Central location for type definitions
- Prevents type duplication across components
- Makes data structure clear and documented

## Component Responsibilities

### App.tsx
- Render Board component
- Provide app-level layout (header, container)
- Minimal logic, just composition

### Board.tsx
- Manage board state (columns array)
- Handle localStorage persistence (load on mount, save on change)
- Coordinate drag-and-drop state (draggedColumn, draggedCard)
- Render Column components
- Provide add column functionality

### Column.tsx
- Render column UI (title, delete button, add card button)
- Render Card components for cards in this column
- Handle column drag-and-drop events
- Handle card drop events (from other columns)
- Emit events to parent (rename, delete, add card)

### Card.tsx
- Render card UI (title, description, color tag)
- Handle card drag-and-drop events
- Emit events to parent (edit card)

## Risks / Trade-offs

**Risk:** Native drag-and-drop can be finicky across browsers
- **Mitigation:** Keep implementation simple, test in target browsers, accept minor UX differences

**Risk:** Component prop drilling if state gets complex
- **Mitigation:** Current design is shallow (Board → Column → Card), acceptable for this scope. Can refactor to Context if needed later.

**Trade-off:** More files vs. simpler navigation
- **Accepted:** Prefer maintainability and learning value over fewer files

## Migration Plan

N/A - This is a new feature with no existing code to migrate.

## Open Questions

None - Design is straightforward for the defined scope.
