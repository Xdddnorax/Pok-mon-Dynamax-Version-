
export type PokemonType = 'Normal' | 'Fire' | 'Water' | 'Grass' | 'Electric' | 'Ice' | 'Fighting' | 'Poison' | 'Ground' | 'Flying' | 'Psychic' | 'Bug' | 'Rock' | 'Ghost' | 'Dragon' | 'Steel' | 'Dark';

export interface Move {
  name: string;
  type: PokemonType;
  power: number;
  accuracy: number;
  pp: number;
}

export interface StatusEffect {
  type: 'burn' | 'sleep' | 'venom' | 'eletrized';
  endTime: number; // Timestamp de quando o efeito acaba
}

export interface Pokemon {
  id: number;
  name: string;
  types: PokemonType[];
  hp: number;
  maxHp: number;
  attack: number;
  defense: number;
  level: number;
  moves: Move[];
  spriteFront: string;
  spriteBack: string;
  exp: number;
  nextLevelExp: number;
  isUltra?: boolean;
  isAwakened?: boolean;
  isPulseVerse?: boolean;
  isMega?: boolean;
  bonusMove?: Move;
}

export type GameState = 'TITLE' | 'START' | 'WORLD' | 'BATTLE' | 'MENU' | 'POKEDEX' | 'DIALOGUE' | 'STORE' | 'GYMS';

export interface Position {
  x: number;
  y: number;
}

export interface MapTile {
  type: 'GRASS' | 'DIRT' | 'WALL' | 'WATER' | 'PATH';
  walkable: boolean;
  encounterRate: number;
}
