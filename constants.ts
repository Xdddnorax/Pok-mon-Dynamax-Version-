
import { PokemonType, Move } from './types';

export const GRID_SIZE = 40;
export const WORLD_WIDTH = 20;
export const WORLD_HEIGHT = 20;

export interface ExtendedMove extends Move {
  animation: 'attack' | 'status';
}

export const BASE_MOVES: ExtendedMove[] = [
  { name: 'Investida', type: 'Normal', power: 40, accuracy: 100, pp: 35, animation: 'attack' },
  { name: 'Ataque Rápido', type: 'Normal', power: 40, accuracy: 100, pp: 30, animation: 'attack' },
  { name: 'Hiper Raio', type: 'Normal', power: 150, accuracy: 90, pp: 5, animation: 'attack' },
  { name: 'Brasa', type: 'Fire', power: 40, accuracy: 100, pp: 25, animation: 'attack' },
  { name: 'Lança-Chamas', type: 'Fire', power: 90, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Explosão de Fogo', type: 'Fire', power: 110, accuracy: 85, pp: 5, animation: 'attack' },
  { name: 'Jato d\'Água', type: 'Water', power: 40, accuracy: 100, pp: 25, animation: 'attack' },
  { name: 'Surfar', type: 'Water', power: 90, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Hidro Bomba', type: 'Water', power: 110, accuracy: 80, pp: 5, animation: 'attack' },
  { name: 'Folha Navalha', type: 'Grass', power: 55, accuracy: 95, pp: 25, animation: 'attack' },
  { name: 'Lâmina de Folha', type: 'Grass', power: 90, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Tempestade de Folhas', type: 'Grass', power: 130, accuracy: 90, pp: 5, animation: 'attack' },
  { name: 'Choque do Trovão', type: 'Electric', power: 40, accuracy: 100, pp: 30, animation: 'attack' },
  { name: 'Raio', type: 'Electric', power: 90, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Trovão', type: 'Electric', power: 110, accuracy: 70, pp: 10, animation: 'attack' },
  { name: 'Confusão', type: 'Psychic', power: 50, accuracy: 100, pp: 25, animation: 'attack' },
  { name: 'Psíquico', type: 'Psychic', power: 90, accuracy: 100, pp: 10, animation: 'attack' },
  { name: 'Raio de Gelo', type: 'Ice', power: 90, accuracy: 100, pp: 10, animation: 'attack' },
  { name: 'Nevasca', type: 'Ice', power: 110, accuracy: 70, pp: 5, animation: 'attack' },
  { name: 'Sopro do Dragão', type: 'Dragon', power: 60, accuracy: 100, pp: 20, animation: 'attack' },
  { name: 'Garra Dragão', type: 'Dragon', power: 80, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Tiro de Lama', type: 'Ground', power: 55, accuracy: 95, pp: 15, animation: 'attack' },
  { name: 'Terremoto', type: 'Ground', power: 100, accuracy: 100, pp: 10, animation: 'attack' },
  { name: 'Picada Venenosa', type: 'Poison', power: 15, accuracy: 100, pp: 35, animation: 'attack' },
  { name: 'Bomba de Lodo', type: 'Poison', power: 90, accuracy: 100, pp: 10, animation: 'attack' },
  { name: 'Sinal de Inseto', type: 'Bug', power: 75, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Tesoura X', type: 'Bug', power: 80, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Bola Sombria', type: 'Ghost', power: 80, accuracy: 100, pp: 15, animation: 'attack' },
  { name: 'Punho Sombrio', type: 'Ghost', power: 60, accuracy: 100, pp: 20, animation: 'attack' },
];

export const RARITY_MAP: Record<number, { tier: string, color: string, weight: number }> = {
  10: { tier: 'COMUM', color: '#9ca3af', weight: 250 }, // Caterpie
  13: { tier: 'COMUM', color: '#9ca3af', weight: 250 }, // Weedle
  16: { tier: 'COMUM', color: '#9ca3af', weight: 250 }, // Pidgey
  19: { tier: 'COMUM', color: '#9ca3af', weight: 250 }, // Rattata
  14: { tier: 'RARO', color: '#60a5fa', weight: 45 },   // Kakuna
  41: { tier: 'RARO', color: '#60a5fa', weight: 45 },   // Zubat
  112: { tier: 'ULTRA', color: '#eab308', weight: 5.0 }, // Rhydon
  152: { tier: 'RARO', color: '#60a5fa', weight: 35 },   // Chikorita
  15: { tier: 'EPICO', color: '#c084fc', weight: 20 },   // Beedrill
  23: { tier: 'EPICO', color: '#c084fc', weight: 20 },   // Ekans
  37: { tier: 'EPICO', color: '#c084fc', weight: 20 },   // Vulpix
  55: { tier: 'EPICO', color: '#c084fc', weight: 18 },   // Golduck (NOVO)
  91: { tier: 'EPICO', color: '#c084fc', weight: 18 },   // Cloyster (NOVO)
  539: { tier: 'EPICO', color: '#c084fc', weight: 18 },  // Sawk (NOVO)
  676: { tier: 'EPICO', color: '#c084fc', weight: 18 },  // Furfrou (NOVO)
  63: { tier: 'EPICO', color: '#c084fc', weight: 15 },   // Abra
  306: { tier: 'ULTRA', color: '#eab308', weight: 6.0 }, // Aggron
  34: { tier: 'ULTRA', color: '#eab308', weight: 6.0 },  // Nidoking
  31: { tier: 'ULTRA', color: '#eab308', weight: 6.0 },  // Nidoqueen
  64: { tier: 'ULTRA', color: '#eab308', weight: 6.0 },  // Kadabra
  76: { tier: 'ULTRA', color: '#eab308', weight: 6.0 },  // Golem
  68: { tier: 'ULTRA', color: '#eab308', weight: 5.5 },  // Machamp
  89: { tier: 'ULTRA', color: '#eab308', weight: 5.5 },  // Muk
  126: { tier: 'ULTRA', color: '#eab308', weight: 5.5 }, // Magmar
  140: { tier: 'MITICO', color: '#f472b6', weight: 2.5 }, // Kabuto
  141: { tier: 'MITICO', color: '#f472b6', weight: 2.5 }, // Kabutops
  26: { tier: 'MITICO', color: '#f472b6', weight: 3.0 },  // Raichu
  775: { tier: 'MITICO', color: '#f472b6', weight: 2.5 }, // Komala (NOVO)
  526: { tier: 'MITICO', color: '#f472b6', weight: 2.5 }, // Gigalith (NOVO)
  807: { tier: 'MITICO', color: '#f472b6', weight: 2.2 }, // Gorochu (Representado por Zeraora) (NOVO)
  158: { tier: 'MITICO', color: '#f472b6', weight: 2.0 }, // Totodile
  229: { tier: 'MITICO', color: '#f472b6', weight: 1.5 }, // Houndoom
  332: { tier: 'MITICO', color: '#f472b6', weight: 1.5 }, // Cacturne
  387: { tier: 'MITICO', color: '#f472b6', weight: 1.0 }, // Turtwig
  24: { tier: 'LENDARIO', color: '#f97316', weight: 0.5 }, // Arbok
  25: { tier: 'LENDARIO', color: '#f97316', weight: 0.5 }, // Pikachu
  65: { tier: 'LENDARIO', color: '#f97316', weight: 0.5 }, // Alakazam (NOVO)
  675: { tier: 'LENDARIO', color: '#f97316', weight: 0.5 }, // Pangoro (NOVO)
  770: { tier: 'LENDARIO', color: '#f97316', weight: 0.5 }, // Palossand (NOVO)
  125: { tier: 'LENDARIO', color: '#f97316', weight: 0.4 }, // Electabuzz
  123: { tier: 'LENDARIO', color: '#f97316', weight: 0.4 }, // Scyther
  143: { tier: 'LENDARIO', color: '#f97316', weight: 0.3 }, // Snorlax
  442: { tier: 'MASTER', color: '#6366f1', weight: 0.2 }, // Spiritomb
  359: { tier: 'MASTER', color: '#6366f1', weight: 0.2 }, // Absol
  553: { tier: 'MASTER', color: '#6366f1', weight: 0.2 }, // Krookodile
  248: { tier: 'MASTER', color: '#6366f1', weight: 0.15 }, // Tyranitar
  376: { tier: 'MASTER', color: '#6366f1', weight: 0.15 }, // Metagross
  373: { tier: 'MASTER', color: '#6366f1', weight: 0.15 }, // Salamence
  487: { tier: 'GODLY', color: '#ffffff', weight: 0.05 }, // Giratina
  493: { tier: 'GODLY', color: '#ffffff', weight: 0.02 }, // Arceus
};

export const WILD_POKEMON_IDS = Object.keys(RARITY_MAP).map(Number);

export const TYPE_TRANSLATIONS: Record<string, string> = {
  Normal: 'Normal', Fire: 'Fogo', Water: 'Água', Grass: 'Grama', Electric: 'Elétrico', Ice: 'Gelo',
  Fighting: 'Lutador', Poison: 'Veneno', Ground: 'Terra', Flying: 'Voador', Psychic: 'Psíquico',
  Bug: 'Inseto', Rock: 'Pedra', Ghost: 'Fantasma', Dragon: 'Dragão', Steel: 'Aço', Dark: 'Sombrio',
};

export const TYPE_COLORS: Record<string, string> = {
  Normal: '#A8A878', Fire: '#F08030', Water: '#6890F0', Grass: '#78C850', Electric: '#F8D030', Ice: '#98D8D8',
  Fighting: '#C03028', Poison: '#A040A0', Ground: '#E0C068', Flying: '#A890F0', Psychic: '#F85888',
  Bug: '#A8B820', Rock: '#B8A038', Ghost: '#705898', Dragon: '#7038F8', Steel: '#B8B8D0', Dark: '#705848',
};

export const TYPE_EMOJIS: Record<string, string> = {
  Normal: '⚪', Fire: '🔥', Water: '💧', Grass: '🌿', Electric: '⚡', Ice: '❄️',
  Fighting: '🥊', Poison: '☣️', Ground: '⛰️', Flying: '🌪️', Psychic: '👁️',
  Bug: '🐛', Rock: '🪨', Ghost: '👻', Dragon: '🐲', Steel: '🛡️', Dark: '🌑',
};

export const TYPE_WEAKNESSES: Record<string, string[]> = {
  Normal: ['Fighting'], Fire: ['Water', 'Ground', 'Rock'], Water: ['Grass', 'Electric'],
  Grass: ['Fire', 'Ice', 'Poison', 'Flying', 'Bug'], Electric: ['Ground'], Ice: ['Fire', 'Fighting', 'Rock', 'Steel'],
  Fighting: ['Flying', 'Psychic'], Poison: ['Ground', 'Psychic'], Ground: ['Water', 'Grass', 'Ice'],
  Flying: ['Electric', 'Ice', 'Rock'], Psychic: ['Bug', 'Ghost', 'Dark'], Bug: ['Fire', 'Flying', 'Rock'],
  Rock: ['Water', 'Grass', 'Fighting', 'Ground', 'Steel'], Ghost: ['Ghost', 'Dark'], Dragon: ['Dragon', 'Ice'],
  Steel: ['Fire', 'Fighting', 'Ground'], Dark: ['Fighting', 'Bug'],
};

export const STARTERS = [{ id: 252, name: 'Treecko' }, { id: 255, name: 'Torchic' }, { id: 258, name: 'Mudkip' }];

export const EVOLUTION_MAP: Record<number, number> = {
  252: 253, 253: 254, 255: 256, 256: 257, 258: 259, 259: 260, 10: 11, 11: 12, 13: 14, 14: 15, 16: 17, 17: 18, 19: 20, 63: 64, 64: 65,
};

export const RIVAL_TYPE_MAP: Record<string, PokemonType> = {
  'Fire': 'Water', 'Water': 'Grass', 'Grass': 'Fire', 'Electric': 'Ground', 'Ice': 'Fire',
  'Fighting': 'Psychic', 'Poison': 'Ground', 'Ground': 'Ice', 'Flying': 'Electric',
  'Psychic': 'Dark', 'Bug': 'Fire', 'Rock': 'Water', 'Ghost': 'Dark', 'Dragon': 'Ice',
  'Steel': 'Fighting', 'Dark': 'Fighting', 'Normal': 'Fighting'
};

export const CASINO_TRADES: { sourceId: number; targetId: number | string; sourceName: string; targetName: string; chance: number }[] = [
  { sourceId: 25, targetId: 140, sourceName: 'Pikachu', targetName: 'Kabuto', chance: 20 },
  { sourceId: 13, targetId: 26, sourceName: 'Weedle', targetName: 'Raichu', chance: 5 }
];

export const GYM_LEADERS = [
  {
    name: 'Spark',
    theme: 'Focado em DANO',
    description: 'Um mestre elétrico que não conhece limites de poder.',
    pokemon: [
      { id: 181, level: 13 }, { id: 26, level: 20 }, { id: 125, level: 22 }, { id: 101, level: 30 }, { id: 135, level: 42 }
    ],
    reward: 500
  },
  {
    name: 'Luna',
    theme: 'Focado em SUPORTE',
    description: 'A mente é a arma mais poderosa em sua equipe psíquica.',
    pokemon: [
      { id: 103, level: 20 }, { id: 122, level: 13 }, { id: 196, level: 25 }, { id: 199, level: 36 }
    ],
    reward: 1000
  },
  {
    name: 'Brock Jr',
    theme: 'RESISTIR e DANO',
    description: 'Uma muralha de pedra que esmaga quem tenta passar.',
    pokemon: [
      { id: 217, level: 30 }, { id: 232, level: 37 }, { id: 248, level: 40 }, { id: 260, level: 38 }
    ],
    reward: 1500
  },
  {
    name: 'Shadow',
    theme: 'Focado em SUPORTE',
    description: 'Sombras e veneno que drenam a esperança do adversário.',
    pokemon: [
      { id: 442, level: 32 }, { id: 452, level: 43 }, { id: 601, level: 48 }, { id: 623, level: 50 }
    ],
    reward: 2000
  },
  {
    name: 'Cynthia Echo',
    theme: 'Focado em RESISTIR',
    description: 'A campeã definitiva. Sobrevivência é seu único lema.',
    pokemon: [
      { id: 658, level: 47 }, { id: 713, level: 56 }, { id: 794, level: 63 }, { id: 553, level: 74 }
    ],
    reward: 5000
  }
];
