
export interface WordItem {
  id: number;
  word: string;
  definition: string;
  hint?: string;
  icon?: string;
  color?: string;
}

export interface Option {
  word: string;
  definition: string;
}

export interface Question {
  id: number;
  correctWord: string;
  correctDefinition: string;
  options: Option[];
}

export enum GameState {
  WELCOME = 'WELCOME',
  PLAYING = 'PLAYING',
  SUMMARY = 'SUMMARY',
  EDIT_WORDS = 'EDIT_WORDS'
}
