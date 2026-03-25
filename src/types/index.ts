export type Category = 'Smileys' | 'Gestures' | 'Animals';

export interface Emoji {
  id: string;
  char: string;
  name: string;
  category: Category;
}
