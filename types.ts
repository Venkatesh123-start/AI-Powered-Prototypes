export interface CharacterStats {
  strength: number;
  agility: number;
  intelligence: number;
  charisma: number;
  health: number;
  mana: number;
}

export interface Character {
  id?: string; // For keying in lists
  name: string;
  characterClass: string;
  race: string;
  title: string;
  description: string;
  stats: CharacterStats;
  weapon: string;
  portraitUrl?: string; // Optional, for saved deck items
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}