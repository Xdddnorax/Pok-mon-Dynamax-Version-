
import React, { useState, useEffect } from 'react';
import { GameState, Pokemon, Position, Move } from './types';
import { GRID_SIZE, WILD_POKEMON_IDS, BASE_MOVES, RARITY_MAP, GYM_LEADERS } from './constants';
import World from './components/World';
import Battle from './components/Battle';
import DialogueBox from './components/DialogueBox';
import StarterSelection from './components/StarterSelection';
import TitleScreen from './components/TitleScreen';
import Menu from './components/Menu';
import Store from './components/Store';
import GymMenu from './components/GymMenu';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [playerTeam, setPlayerTeam] = useState<Pokemon[]>([]);
  const [playerPos, setPlayerPos] = useState<Position>({ x: 5, y: 5 });
  const [opponentTeam, setOpponentTeam] = useState<Position | any>([]); // Adjusted type slightly for flex
  const [isGymBattle, setIsGymBattle] = useState(false);
  
  const [dialogue, setDialogue] = useState<string>('');
  const [isDialogueActive, setIsDialogueActive] = useState(false);
  const [capturedCount, setCapturedCount] = useState(0);
  const [score, setScore] = useState(1500);
  const [isBattleTransition, setIsBattleTransition] = useState(false);

  // Modal de Save
  const [saveKey, setSaveKey] = useState<string | null>(null);

  // Teclas Especiais: O (Ginásios) e Shift (Save)
  useEffect(() => {
    const handleKeys = (e: KeyboardEvent) => {
      if (gameState === 'WORLD') {
        if (e.key.toLowerCase() === 'o') {
          setGameState('GYMS');
        }
        if (e.key === 'Shift') {
          const gameData = {
            team: playerTeam,
            pos: playerPos,
            score: score,
            count: capturedCount
          };
          const encoded = btoa(JSON.stringify(gameData));
          setSaveKey(encoded);
        }
      }
    };
    window.addEventListener('keydown', handleKeys);
    return () => window.removeEventListener('keydown', handleKeys);
  }, [gameState, playerTeam, playerPos, score, capturedCount]);

  const fetchPokemon = async (id: number, level: number = 5): Promise<Pokemon> => {
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
    const data = await res.json();
    const pokeTypes = data.types.map((t: any) => t.type.name.charAt(0).toUpperCase() + t.type.name.slice(1));
    const moves: Move[] = [];
    const sameTypeMoves = BASE_MOVES.filter(m => pokeTypes.includes(m.type));
    
    for (let i = 0; i < 4; i++) {
        const moveSource = sameTypeMoves.length > 0 && Math.random() < 0.6 ? sameTypeMoves : BASE_MOVES;
        moves.push(moveSource[Math.floor(Math.random() * moveSource.length)]);
    }

    return {
      id: data.id,
      name: data.name.charAt(0).toUpperCase() + data.name.slice(1),
      types: pokeTypes,
      hp: Math.floor(data.stats[0].base_stat * (level / 15) + 30),
      maxHp: Math.floor(data.stats[0].base_stat * (level / 15) + 30),
      attack: data.stats[1].base_stat + (level * 2),
      defense: data.stats[2].base_stat + (level * 2),
      level,
      moves,
      spriteFront: data.sprites.front_default,
      spriteBack: data.sprites.back_default,
      exp: 0,
      nextLevelExp: 200,
    };
  };

  const handleLoadKey = (key: string) => {
    try {
      const decoded = JSON.parse(atob(key));
      setPlayerTeam(decoded.team);
      setPlayerPos(decoded.pos);
      setScore(decoded.score);
      setCapturedCount(decoded.count);
      setGameState('WORLD');
      setDialogue("Jogo carregado com sucesso!");
      setIsDialogueActive(true);
    } catch (e) {
      setDialogue("Chave de acesso inválida!");
      setIsDialogueActive(true);
    }
  };

  const startGymBattle = async (gymIndex: number) => {
    setIsBattleTransition(true);
    const gymData = GYM_LEADERS[gymIndex];
    const teamPromises = gymData.pokemon.map(p => fetchPokemon(p.id, p.level));
    const fullTeam = await Promise.all(teamPromises);
    
    setTimeout(() => {
      setOpponentTeam(fullTeam);
      setIsGymBattle(true);
      setGameState('BATTLE');
      setDialogue(`Líder de Ginásio ${gymData.name} desafia você!`);
      setIsDialogueActive(true);
      setIsBattleTransition(false);
    }, 1500);
  };

  const triggerEncounter = async () => {
    setIsBattleTransition(true); 
    const weights = WILD_POKEMON_IDS.map(id => RARITY_MAP[id]?.weight || 1);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    let selectedId = WILD_POKEMON_IDS[0];
    for (let i = 0; i < WILD_POKEMON_IDS.length; i++) {
      random -= weights[i];
      if (random <= 0) {
        selectedId = WILD_POKEMON_IDS[i];
        break;
      }
    }
    const wildPoke = await fetchPokemon(selectedId, Math.floor(Math.random() * 25) + 5);
    setTimeout(() => {
      setOpponentTeam([wildPoke]);
      setIsGymBattle(false);
      setGameState('BATTLE');
      setDialogue(`Um ${wildPoke.name} selvagem apareceu!`);
      setIsDialogueActive(true);
      setIsBattleTransition(false);
    }, 1500);
  };

  const handleBattleEnd = (victory: boolean, captured?: Pokemon, penalty: boolean = false) => {
    if (victory) {
        setScore(s => s + (isGymBattle ? 500 : 100));
        setDialogue(isGymBattle ? `Vitória contra o Líder! +500 Pontos!` : `Vitória! +100 Pontos!`);
        if (captured) {
            setPlayerTeam(prev => prev.length < 6 ? [...prev, captured] : prev);
            setCapturedCount(c => c + 1);
        }
    } else {
        setDialogue(`Sua equipe desmaiou...`);
        if (penalty) setScore(s => Math.max(0, s - 100));
    }
    setIsDialogueActive(true);
    setGameState('WORLD');
  };

  const removeFromTeam = (index: number) => {
    if (playerTeam.length <= 1) {
      setDialogue("Você precisa de pelo menos um Pokémon na equipe!");
      setIsDialogueActive(true);
      return;
    }
    setPlayerTeam(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="flex items-center justify-center w-full h-screen bg-black overflow-hidden font-pixel select-none">
      {/* Modal de Exportação de Chave */}
      {saveKey && (
        <div className="absolute inset-0 z-[600] flex items-center justify-center bg-black/90 backdrop-blur-md p-6">
          <div className="bg-[#1a2b3c] border-[6px] border-blue-500 rounded-3xl p-8 max-w-xl w-full flex flex-col items-center">
            <h2 className="text-white text-xl font-black mb-4 uppercase tracking-widest">Sua Chave de Acesso</h2>
            <p className="text-blue-400 text-[10px] mb-6 font-bold uppercase text-center">Copie e guarde esta chave para carregar seu jogo depois!</p>
            <textarea 
              readOnly 
              className="w-full h-32 bg-black/50 border-2 border-white/10 rounded-xl p-4 text-white text-[8px] font-mono break-all focus:outline-none"
              value={saveKey}
            />
            <div className="flex gap-4 mt-6 w-full">
              <button 
                onClick={() => { navigator.clipboard.writeText(saveKey); setDialogue("Copiado!"); setIsDialogueActive(true); }}
                className="flex-1 py-4 bg-blue-600 text-white font-black text-[12px] rounded-xl border-b-4 border-blue-900 active:translate-y-1"
              >
                COPIAR CHAVE
              </button>
              <button 
                onClick={() => setSaveKey(null)}
                className="flex-1 py-4 bg-zinc-700 text-white font-black text-[12px] rounded-xl border-b-4 border-zinc-900 active:translate-y-1"
              >
                FECHAR
              </button>
            </div>
          </div>
        </div>
      )}

      {isBattleTransition && (
        <div className="absolute inset-0 z-[500] pointer-events-none">
          <div className="absolute inset-0 bg-white animate-fire-red-flash z-10"></div>
          <div className="flex flex-col w-full h-full relative z-20">
            {[...Array(15)].map((_, i) => (
              <div 
                key={i} 
                className={`h-[6.66%] bg-black w-full`}
                style={{ 
                    animation: `fire-red-bar 0.7s forwards`, 
                    animationDelay: `${i * 40}ms`,
                    transform: 'scaleX(0)',
                    transformOrigin: i % 2 === 0 ? 'left' : 'right'
                }}
              ></div>
            ))}
          </div>
        </div>
      )}
      
      {gameState === 'TITLE' && <TitleScreen onStart={() => setGameState('START')} onLoadKey={handleLoadKey} />}
      {gameState === 'START' && <StarterSelection onSelect={async (id) => { const p = await fetchPokemon(id, 5); setPlayerTeam([p]); setGameState('WORLD'); }} />}
      {gameState === 'WORLD' && <World playerPos={playerPos} setPlayerPos={setPlayerPos} onEncounter={triggerEncounter} onOpenMenu={() => setGameState('MENU')} onOpenStore={() => setGameState('STORE')} />}
      {gameState === 'GYMS' && <GymMenu onClose={() => setGameState('WORLD')} onSelectGym={startGymBattle} />}
      {gameState === 'BATTLE' && <Battle playerTeam={playerTeam} opponentTeam={opponentTeam} onBattleEnd={handleBattleEnd} isGym={isGymBattle} />}
      {gameState === 'STORE' && <Store team={playerTeam} setTeam={setPlayerTeam} score={score} setScore={setScore} onClose={() => setGameState('WORLD')} fetchPokemon={fetchPokemon} />}
      {gameState === 'MENU' && <Menu team={playerTeam} onClose={() => setGameState('WORLD')} capturedCount={capturedCount} onRemovePokemon={removeFromTeam} />}
      {isDialogueActive && <DialogueBox text={dialogue} onClose={() => setIsDialogueActive(false)} />}

      <style>{`
        @keyframes fire-red-flash {
          0% { opacity: 0; }
          10% { opacity: 1; }
          20% { opacity: 0; }
          30% { opacity: 1; }
          40% { opacity: 0; }
          50% { opacity: 1; }
          100% { opacity: 0; }
        }
        @keyframes fire-red-bar {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }
        .animate-fire-red-flash { animation: fire-red-flash 0.8s ease-in-out forwards; }
      `}</style>
    </div>
  );
};

export default App;
