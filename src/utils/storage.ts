import type { BoardState } from '../types/kanban';

const STORAGE_KEY = 'kanban-board-state';

export function loadBoardState(): BoardState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return null;
    return JSON.parse(stored) as BoardState;
  } catch (error) {
    console.error('Failed to load board state:', error);
    return null;
  }
}

export function saveBoardState(board: BoardState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
  } catch (error) {
    console.error('Failed to save board state:', error);
  }
}
