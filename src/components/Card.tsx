import type { Card as CardType } from '../types/kanban';
import './Card.css';

interface CardProps {
  card: CardType;
  onDragStart: (e: React.DragEvent) => void;
  onDragEnd: (e: React.DragEvent) => void;
}

export default function Card({ card, onDragStart, onDragEnd }: CardProps) {
  return (
    <div
      className="card"
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      data-card-id={card.id}
    >
      <div className={`card-color-tag ${card.colorTag}`}></div>
      <div className="card-content">
        <h3 className="card-title">{card.title}</h3>
        {card.description && (
          <p className="card-description">{card.description}</p>
        )}
      </div>
    </div>
  );
}
