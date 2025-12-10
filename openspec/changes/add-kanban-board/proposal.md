# Change: Add Kanban Board Feature

## Why
The application currently has no functionality beyond the default Vite + React starter template. Users need a minimal Trello-style kanban board to organize tasks into columns with draggable cards, enabling basic task management workflows.

## What Changes
- Add kanban board UI with columns and cards
- Implement drag-and-drop functionality for columns and cards
- Add localStorage persistence for board state
- Create column management (create, rename, delete, reorder)
- Create card management (create, edit, move, reorder with color tags)
- Replace default App.tsx starter content with kanban board

## Impact
- Affected specs: `kanban-board` (new capability)
- Affected code: 
  - `src/App.tsx` - Main app entry point with board integration
  - `src/App.css` - Global styles
  - `src/components/Board.tsx` - Board container and state management
  - `src/components/Column.tsx` - Column component with drag-and-drop
  - `src/components/Card.tsx` - Card component with drag-and-drop
  - `src/types/kanban.ts` - TypeScript interfaces for data models
  - `src/utils/storage.ts` - localStorage persistence utilities
  - Component-specific CSS files for styling
