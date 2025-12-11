import { useState, useEffect } from 'react';
import type { Column as ColumnType, Card, ColorTag } from '../types/kanban';
import { loadBoardState, saveBoardState } from '../utils/storage';
import Column from './Column';
import './Board.css';

export default function Board() {
  const [columns, setColumns] = useState<ColumnType[]>([]);
  const [draggedColumn, setDraggedColumn] = useState<string | null>(null);
  const [draggedCard, setDraggedCard] = useState<{ cardId: string; sourceColumnId: string } | null>(null);

  // Load initial state from localStorage
  useEffect(() => {
    const savedState = loadBoardState();
    if (savedState) {
      setColumns(savedState.columns);
    }
  }, []);

  // Save state to localStorage whenever columns change
  useEffect(() => {
    if (columns.length > 0) {
      saveBoardState({ columns });
    }
  }, [columns]);

  const addColumn = () => {
    const title = prompt('Enter column title:');
    if (!title?.trim()) return;

    const newColumn: ColumnType = {
      id: `col-${Date.now()}`,
      title: title.trim(),
      cards: [],
    };

    setColumns([...columns, newColumn]);
  };

  const renameColumn = (columnId: string, newTitle: string) => {
    if (!newTitle.trim()) return;

    setColumns(columns.map(col =>
      col.id === columnId ? { ...col, title: newTitle.trim() } : col
    ));
  };

  const deleteColumn = (columnId: string) => {
    if (!confirm('Delete this column and all its cards?')) return;

    setColumns(columns.filter(col => col.id !== columnId));
  };

  const addCard = (columnId: string, title: string, description: string, colorTag: ColorTag) => {
    const newCard: Card = {
      id: `card-${Date.now()}`,
      title,
      description,
      colorTag,
    };

    setColumns(columns.map(col =>
      col.id === columnId
        ? { ...col, cards: [...col.cards, newCard] }
        : col
    ));
  };

  // Column drag-and-drop handlers
  const handleDragColumnStart = (e: React.DragEvent, columnId: string) => {
    setDraggedColumn(columnId);
    e.dataTransfer.effectAllowed = 'move';
    (e.target as HTMLElement).classList.add('dragging');
  };

  const handleDragColumnEnd = (e: React.DragEvent) => {
    setDraggedColumn(null);
    (e.target as HTMLElement).classList.remove('dragging');
  };

  const handleDragColumnOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDropColumn = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedColumn || draggedColumn === targetColumnId) return;

    const draggedIndex = columns.findIndex(col => col.id === draggedColumn);
    const targetIndex = columns.findIndex(col => col.id === targetColumnId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newColumns = [...columns];
    const [removed] = newColumns.splice(draggedIndex, 1);
    newColumns.splice(targetIndex, 0, removed);

    setColumns(newColumns);
  };

  // Card drag-and-drop handlers
  const handleDragCardStart = (e: React.DragEvent, cardId: string, sourceColumnId: string) => {
    setDraggedCard({ cardId, sourceColumnId });
    e.dataTransfer.effectAllowed = 'move';
    (e.target as HTMLElement).classList.add('dragging');
  };

  const handleDragCardEnd = (e: React.DragEvent) => {
    setDraggedCard(null);
    (e.target as HTMLElement).classList.remove('dragging');
  };

  const handleDragCardOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDropCard = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    e.stopPropagation();

    if (!draggedCard) return;

    const { cardId, sourceColumnId } = draggedCard;

    // Find source column and card
    const sourceColumn = columns.find(col => col.id === sourceColumnId);
    const card = sourceColumn?.cards.find(c => c.id === cardId);

    if (!card) return;

    // Remove card from source column
    const newColumns = columns.map(col => {
      if (col.id === sourceColumnId) {
        return { ...col, cards: col.cards.filter(c => c.id !== cardId) };
      }
      return col;
    });

    // Add card to target column
    const updatedColumns = newColumns.map(col => {
      if (col.id === targetColumnId) {
        return { ...col, cards: [...col.cards, card] };
      }
      return col;
    });

    setColumns(updatedColumns);
  };

  return (
    <div className="board">
      <div className="board-header">
        <h1>Kanban Board</h1>
        <button className="add-column-btn" onClick={addColumn}>
          + Add Column
        </button>
      </div>

      <div className="board-columns">
        {columns.map(column => (
          <Column
            key={column.id}
            column={column}
            onRenameColumn={renameColumn}
            onDeleteColumn={deleteColumn}
            onAddCard={addCard}
            onDragColumnStart={handleDragColumnStart}
            onDragColumnEnd={handleDragColumnEnd}
            onDragColumnOver={handleDragColumnOver}
            onDropColumn={handleDropColumn}
            onDragCardStart={handleDragCardStart}
            onDragCardEnd={handleDragCardEnd}
            onDragCardOver={handleDragCardOver}
            onDropCard={handleDropCard}
          />
        ))}

        {columns.length === 0 && (
          <div className="empty-board">
            <p>No columns yet. Click "Add Column" to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}
