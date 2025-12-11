import { useState } from 'react';
import type { Column as ColumnType, ColorTag } from '../types/kanban';
import Card from './Card';
import './Column.css';

interface ColumnProps {
  column: ColumnType;
  onRenameColumn: (columnId: string, newTitle: string) => void;
  onDeleteColumn: (columnId: string) => void;
  onAddCard: (columnId: string, title: string, description: string, colorTag: ColorTag) => void;
  onDragColumnStart: (e: React.DragEvent, columnId: string) => void;
  onDragColumnEnd: (e: React.DragEvent) => void;
  onDragColumnOver: (e: React.DragEvent) => void;
  onDropColumn: (e: React.DragEvent, targetColumnId: string) => void;
  onDragCardStart: (e: React.DragEvent, cardId: string, sourceColumnId: string) => void;
  onDragCardEnd: (e: React.DragEvent) => void;
  onDragCardOver: (e: React.DragEvent) => void;
  onDropCard: (e: React.DragEvent, targetColumnId: string, targetIndex?: number) => void;
}

export default function Column({
  column,
  onRenameColumn,
  onDeleteColumn,
  onAddCard,
  onDragColumnStart,
  onDragColumnEnd,
  onDragColumnOver,
  onDropColumn,
  onDragCardStart,
  onDragCardEnd,
  onDragCardOver,
  onDropCard,
}: ColumnProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(column.title);
  const [isAddingCard, setIsAddingCard] = useState(false);
  const [newCardTitle, setNewCardTitle] = useState('');
  const [newCardDescription, setNewCardDescription] = useState('');
  const [newCardColor, setNewCardColor] = useState<ColorTag>('blue');

  const handleTitleSubmit = () => {
    const trimmedTitle = editedTitle.trim();
    if (trimmedTitle && trimmedTitle !== column.title) {
      onRenameColumn(column.id, trimmedTitle);
    } else {
      setEditedTitle(column.title);
    }
    setIsEditingTitle(false);
  };

  const handleAddCard = () => {
    const trimmedTitle = newCardTitle.trim();
    if (trimmedTitle) {
      onAddCard(column.id, trimmedTitle, newCardDescription.trim(), newCardColor);
      setNewCardTitle('');
      setNewCardDescription('');
      setNewCardColor('blue');
      setIsAddingCard(false);
    }
  };

  return (
    <div
      className="column"
      draggable
      onDragStart={(e) => onDragColumnStart(e, column.id)}
      onDragEnd={onDragColumnEnd}
      onDragOver={onDragColumnOver}
      onDrop={(e) => onDropColumn(e, column.id)}
      data-column-id={column.id}
    >
      <div className="column-header">
        {isEditingTitle ? (
          <input
            type="text"
            className="column-title-input"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onBlur={handleTitleSubmit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleTitleSubmit();
              if (e.key === 'Escape') {
                setEditedTitle(column.title);
                setIsEditingTitle(false);
              }
            }}
            autoFocus
          />
        ) : (
          <h2
            className="column-title"
            onClick={() => setIsEditingTitle(true)}
            title="Click to rename"
          >
            {column.title}
          </h2>
        )}
        <button
          className="column-delete-btn"
          onClick={() => onDeleteColumn(column.id)}
          title="Delete column"
        >
          ×
        </button>
      </div>

      <div
        className="column-cards"
        onDragOver={onDragCardOver}
        onDrop={(e) => onDropCard(e, column.id)}
      >
        {column.cards.map((card) => (
          <Card
            key={card.id}
            card={card}
            onDragStart={(e) => onDragCardStart(e, card.id, column.id)}
            onDragEnd={onDragCardEnd}
          />
        ))}
      </div>

      {isAddingCard ? (
        <div className="add-card-form">
          <input
            type="text"
            className="card-input"
            placeholder="Card title *"
            value={newCardTitle}
            onChange={(e) => setNewCardTitle(e.target.value)}
            autoFocus
          />
          <textarea
            className="card-textarea"
            placeholder="Description (optional)"
            value={newCardDescription}
            onChange={(e) => setNewCardDescription(e.target.value)}
            rows={2}
          />
          <div className="card-color-selector">
            <label>Color:</label>
            {(['red', 'green', 'blue', 'yellow'] as ColorTag[]).map((color) => (
              <button
                key={color}
                className={`color-option ${color} ${newCardColor === color ? 'selected' : ''}`}
                onClick={() => setNewCardColor(color)}
                title={color}
              />
            ))}
          </div>
          <div className="card-form-actions">
            <button className="btn-primary" onClick={handleAddCard}>
              Add Card
            </button>
            <button
              className="btn-secondary"
              onClick={() => {
                setIsAddingCard(false);
                setNewCardTitle('');
                setNewCardDescription('');
                setNewCardColor('blue');
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button
          className="add-card-btn"
          onClick={() => setIsAddingCard(true)}
        >
          + Add Card
        </button>
      )}
    </div>
  );
}
