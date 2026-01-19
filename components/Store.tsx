
import React, { useState } from 'react';
import { Pokemon, Move } from '../types';
import { BASE_MOVES, RIVAL_TYPE_MAP, CASINO_TRADES, RARITY_MAP } from '../constants';

interface StoreProps {
  team: Pokemon[];
  setTeam: React.Dispatch<React.SetStateAction<Pokemon[]>>;
  score: number;
  setScore: React.Dispatch<React.SetStateAction<number>>;
  onClose: () => void;
  fetchPokemon: (id: number, level?: number) => Promise<Pokemon>;
}

const Store: React.FC<StoreProps> = ({ team, setTeam, score, setScore, onClose, fetchPokemon }) => {
  const [activeTab, setActiveTab] = useState<'ITEMS' | 'CASINO'>('ITEMS');
  const [selectedPokeIdx, setSelectedPokeIdx] = useState<number | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinCount, setSpinCount] = useState(0);
  const [spinMessage, setSpinMessage] = useState('');
  const [megaAnim, setMegaAnim] = useState(false);

  const buyBanana = (idx: number) => {
    if (score < 300) return;
    setScore(s => s - 300);
    setTeam(prev => {
      const newTeam = [...prev];
      newTeam[idx].hp = Math.min(newTeam[idx].maxHp, newTeam[idx].hp + 50);
      return newTeam;
    });
  };

  const buyAwakening = (idx: number) => {
    if (score < 500) return;
    setScore(s => s - 500);
    setTeam(prev => {
      const newTeam = [...prev];
      newTeam[idx].isAwakened = true;
      newTeam[idx].attack = Math.floor(newTeam[idx].attack * 1.5);
      return newTeam;
    });
  };

  const buyPulseVerse = (idx: number) => {
    if (score < 1000) return;
    setScore(s => s - 1000);
    setTeam(prev => {
      const newTeam = [...prev];
      newTeam[idx].isPulseVerse = true;
      newTeam[idx].maxHp += 100;
      newTeam[idx].hp += 100;
      return newTeam;
    });
  };

  const buyMegaEvolution = (idx: number) => {
    if (score < 5000) return;
    setScore(s => s - 5000);
    setMegaAnim(true);
    
    setTimeout(() => {
      setTeam(prev => {
        const newTeam = [...prev];
        const poke = newTeam[idx];
        poke.isMega = true;
        if (!poke.name.startsWith('Mega ')) {
            poke.name = `Mega ${poke.name}`;
        }
        poke.maxHp += 300;
        poke.hp = poke.maxHp;
        poke.attack = Math.floor(poke.attack * 2);
        
        // Novos ataques supremos
        const megaMoves: Move[] = [
            { name: 'Impacto Giga', type: 'Normal', power: 150, accuracy: 90, pp: 5 },
            { name: 'Fúria Mega', type: poke.types[0], power: 120, accuracy: 100, pp: 10 },
            { name: 'Canhão de Energia', type: 'Electric', power: 110, accuracy: 100, pp: 10 },
            { name: 'Explosão Estelar', type: 'Psychic', power: 130, accuracy: 95, pp: 5 }
        ];
        poke.moves = megaMoves;
        
        return newTeam;
      });
      setMegaAnim(false);
    }, 2500);
  };

  const buyMasterHat = (idx: number) => {
    if (score < 500) return;
    setScore(s => s - 500);
    setTeam(prev => {
      const newTeam = [...prev];
      const poke = newTeam[idx];
      const rivalType = RIVAL_TYPE_MAP[poke.types[0]] || 'Normal';
      const movesOfType = BASE_MOVES.filter(m => m.type === rivalType);
      const newMove = movesOfType[Math.floor(Math.random() * movesOfType.length)] || BASE_MOVES[0];
      
      poke.bonusMove = newMove;
      if (poke.moves.length < 4) poke.moves.push(newMove);
      else poke.moves[3] = newMove;
      
      return newTeam;
    });
  };

  const buyUltraBaff = (idx: number) => {
    if (score < 1300) return;
    setScore(s => s - 1300);
    setTeam(prev => {
      const newTeam = [...prev];
      const poke = newTeam[idx];
      poke.isUltra = true;
      poke.level += 40;
      poke.maxHp += 100;
      poke.hp = poke.maxHp;
      poke.attack += 40;
      poke.defense += 40;
      return newTeam;
    });
  };

  const spinTrade = async () => {
    if (selectedPokeIdx === null || isSpinning) return;
    if (spinCount > 0 && score < 200) return;
    if (spinCount >= 30) {
      setSpinMessage('Limite de giros atingido!');
      return;
    }

    if (spinCount > 0) setScore(s => s - 200);
    
    setIsSpinning(true);
    setSpinMessage('Rodando a roleta...');
    
    // Capture the current index to ensure safe usage inside the async setTimeout callback.
    const currentIdx = selectedPokeIdx;

    setTimeout(async () => {
      const sourcePoke = team[currentIdx];
      const validTrade = CASINO_TRADES.find(t => t.sourceId === sourcePoke.id);

      if (validTrade) {
        const roll = Math.random() * 100;
        if (roll < validTrade.chance) {
          let targetId: number;
          // Fix: targetId comparison now works correctly with the updated type for CASINO_TRADES in constants.ts.
          if (validTrade.targetId === 'RANDOM_MYTHIC') {
            const mythics = Object.entries(RARITY_MAP).filter(([id, data]) => data.tier === 'MITICO').map(([id]) => Number(id));
            targetId = mythics[Math.floor(Math.random() * mythics.length)];
          } else {
            targetId = validTrade.targetId as number;
          }

          const newPoke = await fetchPokemon(targetId, sourcePoke.level + 5);
          setTeam(prev => {
            const nt = [...prev];
            nt[currentIdx] = newPoke;
            return nt;
          });
          setSpinMessage(`SUCESSO! ${sourcePoke.name} tornou-se ${newPoke.name}!`);
        } else {
          setSpinMessage(`Falhou! Tente novamente.`);
        }
      } else {
        setSpinMessage(`${sourcePoke.name} não tem trocas disponíveis neste cassino.`);
      }
      
      setIsSpinning(false);
      setSpinCount(prev => prev + 1);
    }, 2000);
  };

  return (
    <div className="absolute inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-xl p-6">
      {megaAnim && (
        <div className="absolute inset-0 z-[300] bg-white/20 backdrop-blur-3xl flex items-center justify-center overflow-hidden">
          <div className="absolute w-[800px] h-[800px] bg-cyan-500/40 rounded-full animate-ping"></div>
          <div className="absolute w-[600px] h-[600px] bg-purple-500/40 rounded-full animate-pulse"></div>
          <div className="relative text-center animate-bounce">
            <h2 className="text-white text-6xl font-black italic tracking-widest drop-shadow-[0_0_30px_#fff]">MEGA EVOLUINDO...</h2>
            <div className="mt-8 text-8xl">🧬</div>
          </div>
        </div>
      )}

      <div className="bg-[#1e0a2e] border-[6px] border-[#a855f7] rounded-[40px] w-full max-w-5xl h-[85%] flex flex-col overflow-hidden shadow-[0_0_100px_rgba(168,85,247,0.3)]">
        
        <div className="p-6 bg-[#a855f7] flex justify-between items-center text-white">
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('ITEMS')}
              className={`px-6 py-2 rounded-full font-black text-[12px] uppercase transition-all ${activeTab === 'ITEMS' ? 'bg-white text-[#a855f7]' : 'bg-black/20 text-white hover:bg-black/40'}`}
            >
              🛍️ ITENS DYNAMAX
            </button>
            <button 
              onClick={() => setActiveTab('CASINO')}
              className={`px-6 py-2 rounded-full font-black text-[12px] uppercase transition-all ${activeTab === 'CASINO' ? 'bg-white text-[#a855f7]' : 'bg-black/20 text-white hover:bg-black/40'}`}
            >
              🎰 CASSINO DE TROCAS
            </button>
          </div>
          <div className="flex items-center gap-6">
            <div className="bg-black/30 px-4 py-1 rounded-full border border-white/20">
              <span className="text-yellow-400 font-bold text-[14px]">SCORE: {score}</span>
            </div>
            <button onClick={onClose} className="text-white hover:text-red-400 font-bold text-xl">✖</button>
          </div>
        </div>

        <div className="flex-1 overflow-hidden flex">
          <div className="w-80 bg-black/40 border-r-4 border-[#a855f7]/30 p-6 flex flex-col gap-3 overflow-y-auto">
            <h3 className="text-purple-400 text-[10px] font-black uppercase mb-2">Selecione o Pokémon:</h3>
            {team.map((poke, i) => (
              <button 
                key={i}
                onClick={() => setSelectedPokeIdx(i)}
                className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all relative overflow-hidden group
                  ${selectedPokeIdx === i ? 'border-purple-500 bg-purple-500/20' : 'border-white/5 bg-white/5 hover:bg-white/10'}`}
              >
                <div className={`relative ${poke.isPulseVerse ? 'invert brightness-125 contrast-125' : ''}`}>
                    <img src={poke.spriteFront} className={`w-12 h-12 ${poke.isUltra ? 'brightness-200 contrast-150' : ''}`} alt={poke.name} />
                </div>
                <div className="text-left flex-1">
                  <p className={`text-[9px] font-black uppercase ${poke.isMega ? 'text-cyan-300' : 'text-purple-200'}`}>{poke.name}</p>
                  <div className="flex gap-1 mt-1">
                    {poke.isAwakened && <span className="text-[6px] bg-red-600 text-white px-1 rounded">ATTACK+</span>}
                    {poke.isMega && <span className="text-[6px] bg-cyan-600 text-white px-1 rounded">MEGA</span>}
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="flex-1 p-8 overflow-y-auto custom-scroll">
            {activeTab === 'ITEMS' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Banana Fill */}
                <div className="bg-white/5 p-6 rounded-3xl border border-white/10 flex flex-col items-center gap-4 group">
                  <span className="text-5xl group-hover:scale-110 transition-transform">🍌</span>
                  <div className="text-center">
                    <h4 className="text-yellow-400 font-black text-[12px] uppercase tracking-tighter">Banana Fill</h4>
                    <p className="text-white/40 text-[8px] mt-1 font-bold">RESTAURA +50 HP</p>
                  </div>
                  <button disabled={selectedPokeIdx === null || score < 300} onClick={() => buyBanana(selectedPokeIdx!)} className="w-full py-3 bg-yellow-500 text-black font-black text-[9px] rounded-xl hover:brightness-110 disabled:opacity-20">300 PTS</button>
                </div>

                {/* Awakening */}
                <div className="bg-red-900/10 p-6 rounded-3xl border border-red-500/30 flex flex-col items-center gap-4 group">
                  <span className="text-5xl group-hover:scale-110 transition-transform">🔥</span>
                  <div className="text-center">
                    <h4 className="text-red-400 font-black text-[12px] uppercase tracking-tighter">Awakening</h4>
                    <p className="text-white/40 text-[8px] mt-1 font-bold">DANO MUITO MAIOR (+50%)</p>
                  </div>
                  <button disabled={selectedPokeIdx === null || score < 500 || (selectedPokeIdx !== null && team[selectedPokeIdx]?.isAwakened)} onClick={() => buyAwakening(selectedPokeIdx!)} className="w-full py-3 bg-red-600 text-white font-black text-[9px] rounded-xl hover:brightness-110 disabled:opacity-20">500 PTS</button>
                </div>

                {/* Pulse Verse */}
                <div className="bg-zinc-900/50 p-6 rounded-3xl border border-white/20 flex flex-col items-center gap-4 group">
                  <span className="text-5xl group-hover:scale-110 transition-transform">☯️</span>
                  <div className="text-center">
                    <h4 className="text-white font-black text-[12px] uppercase tracking-tighter">Pulse Verse</h4>
                    <p className="text-white/40 text-[8px] mt-1 font-bold">YIN YANG: +100 HP MÁXIMO</p>
                  </div>
                  <button disabled={selectedPokeIdx === null || score < 1000 || (selectedPokeIdx !== null && team[selectedPokeIdx]?.isPulseVerse)} onClick={() => buyPulseVerse(selectedPokeIdx!)} className="w-full py-3 bg-zinc-700 text-white font-black text-[9px] rounded-xl hover:brightness-110 disabled:opacity-20">1000 PTS</button>
                </div>

                {/* Master Hat */}
                <div className="bg-blue-900/10 p-6 rounded-3xl border border-blue-500/30 flex flex-col items-center gap-4 group">
                  <span className="text-5xl group-hover:scale-110 transition-transform">🎩</span>
                  <div className="text-center">
                    <h4 className="text-blue-400 font-black text-[12px] uppercase tracking-tighter">Master Hat</h4>
                    <p className="text-white/40 text-[8px] mt-1 font-bold">HABILIDADE RIVAL</p>
                  </div>
                  <button disabled={selectedPokeIdx === null || score < 500} onClick={() => buyMasterHat(selectedPokeIdx!)} className="w-full py-3 bg-blue-500 text-white font-black text-[9px] rounded-xl hover:brightness-110 disabled:opacity-20">500 PTS</button>
                </div>

                {/* Ultra Baff */}
                <div className="bg-white/10 p-6 rounded-3xl border border-white/30 flex flex-col items-center gap-4 group">
                  <span className="text-5xl group-hover:scale-110 transition-transform">💎</span>
                  <div className="text-center">
                    <h4 className="text-white font-black text-[12px] uppercase tracking-tighter">Ultra Baff</h4>
                    <p className="text-white/40 text-[8px] mt-1 font-bold">BRANCO: +40 LVS + STATUS</p>
                  </div>
                  <button disabled={selectedPokeIdx === null || score < 1300 || (selectedPokeIdx !== null && team[selectedPokeIdx]?.isUltra)} onClick={() => buyUltraBaff(selectedPokeIdx!)} className="w-full py-3 bg-white text-black font-black text-[9px] rounded-xl hover:brightness-110 disabled:opacity-20">1300 PTS</button>
                </div>

                {/* Mega Evolution */}
                <div className="bg-cyan-900/20 p-6 rounded-3xl border-2 border-cyan-400/50 flex flex-col items-center gap-4 group relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-1 bg-cyan-400 text-black text-[6px] font-black uppercase">ULTIMATE</div>
                  <span className="text-5xl group-hover:scale-110 transition-transform animate-pulse">🧬</span>
                  <div className="text-center">
                    <h4 className="text-cyan-400 font-black text-[12px] uppercase tracking-tighter">Mega Evolution</h4>
                    <p className="text-white/40 text-[7px] mt-1 font-bold uppercase">NOVO NOME +300 HP +DANO X2 +ATQS SUPREMOS</p>
                  </div>
                  <button disabled={selectedPokeIdx === null || score < 5000 || (selectedPokeIdx !== null && team[selectedPokeIdx]?.isMega)} onClick={() => buyMegaEvolution(selectedPokeIdx!)} className="w-full py-3 bg-cyan-500 text-black font-black text-[9px] rounded-xl hover:brightness-110 disabled:opacity-20 shadow-[0_0_20px_rgba(6,182,212,0.5)]">5000 PTS</button>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center gap-8">
                <div className={`w-64 h-64 rounded-full border-8 border-purple-500/40 flex items-center justify-center relative shadow-[0_0_50px_rgba(168,85,247,0.2)] ${isSpinning ? 'animate-spin' : ''}`}>
                  <div className="absolute inset-0 flex items-center justify-center text-6xl">🎡</div>
                  {selectedPokeIdx !== null && (
                    <img src={team[selectedPokeIdx].spriteFront} className="absolute z-10 w-32 h-32" alt="Selected" />
                  )}
                </div>
                <div className="text-center max-w-lg">
                  <h2 className="text-white text-[16px] font-black uppercase tracking-[4px]">CASSINO DE TROCAS</h2>
                  <p className="text-purple-400 text-[10px] font-bold mt-2 uppercase">Gire para tentar trocar por um raro ou superior!</p>
                  <div className={`mt-6 p-4 rounded-2xl bg-black/50 border-2 border-purple-500/20 text-white font-bold text-[11px] min-h-[50px] flex items-center justify-center uppercase`}>{spinMessage || 'Aguardando giro...'}</div>
                </div>
                <button disabled={selectedPokeIdx === null || isSpinning || (spinCount > 0 && score < 200) || spinCount >= 30} onClick={spinTrade} className="px-12 py-5 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-black text-[14px] rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-[0_10px_40px_rgba(168,85,247,0.4)] disabled:opacity-30 disabled:grayscale">{spinCount === 0 ? 'GIRAR ROLETA!' : 'GIRAR NOVAMENTE! (-200)'}</button>
              </div>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 0.5s linear infinite; }
        .custom-scroll::-webkit-scrollbar { width: 5px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #a855f7; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Store;
