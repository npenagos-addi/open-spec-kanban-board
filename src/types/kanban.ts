export type ColorTag = 'red' | 'green' | 'blue' | 'yellow';

export interface Card {
  id: string;
  title: string;
  description: string;
  colorTag: ColorTag;
}

export interface Column {
  id: string;
  title: string;
  cards: Card[];
}

export interface BoardState {
  columns: Column[];
}
