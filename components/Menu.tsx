
import React, { useState } from 'react';
import { Pokemon } from '../types';
import { TYPE_COLORS, TYPE_TRANSLATIONS, WILD_POKEMON_IDS, STARTERS, RARITY_MAP } from '../constants';

interface MenuProps {
  team: Pokemon[];
  onClose: () => void;
  capturedCount: number;
  onRemovePokemon: (index: number) => void;
}

const Menu: React.FC<MenuProps> = ({ team, onClose, capturedCount, onRemovePokemon }) => {
  const [activeTab, setActiveTab] = useState<'TEAM' | 'POKEDEX'>('TEAM');

  const allAvailableIds = [...STARTERS.map(s => s.id), ...WILD_POKEMON_IDS];

  const getRarityInfo = (id: number) => {
    if (STARTERS.some(s => s.id === id)) return { label: 'INICIAL', color: '#facc15' };
    const r = RARITY_MAP[id];
    return r ? { label: r.tier, color: r.color } : { label: 'COMUM', color: '#9ca3af' };
  };

  return (
    <div className="w-full h-full bg-black/90 flex items-center justify-center p-4 md:p-8 z-[100] animate-in fade-in duration-300">
      <div className="bg-[#1a2b3c] w-full max-w-[1000px] h-full max-h-[700px] border-[6px] border-[#305070] rounded-3xl flex flex-col overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.8)]">
        
        <div className="bg-[#305070] p-4 flex justify-between items-center text-white border-b-4 border-[#1a2b3c]">
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('TEAM')}
              className={`px-4 py-2 text-[10px] font-bold tracking-widest rounded-t-lg transition-all ${activeTab === 'TEAM' ? 'bg-[#1a2b3c] text-white' : 'hover:bg-white/10 text-white/50'}`}
            >
              MINHA EQUIPE
            </button>
            <button 
              onClick={() => setActiveTab('POKEDEX')}
              className={`px-4 py-2 text-[10px] font-bold tracking-widest rounded-t-lg transition-all ${activeTab === 'POKEDEX' ? 'bg-[#1a2b3c] text-white' : 'hover:bg-white/10 text-white/50'}`}
            >
              TODOS POKÉMONS
            </button>
          </div>
          <button onClick={onClose} className="bg-red-600 hover:bg-red-700 px-4 py-1 rounded text-[10px] font-bold border-b-4 border-red-900 active:translate-y-1">
            FECHAR [X]
          </button>
        </div>
        
        <div className="flex-1 flex overflow-hidden">
          {activeTab === 'TEAM' ? (
            <div className="flex-1 flex">
              <div className="w-[280px] bg-[#141e29] p-6 border-r-4 border-[#305070] flex flex-col items-center">
                <div className="w-24 h-24 bg-[#2d4052] rounded-xl border-4 border-white/10 mb-4 flex items-center justify-center text-3xl">🧑‍🚀</div>
                <h2 className="text-blue-400 text-[10px] font-bold uppercase mb-1 tracking-widest">Treinador</h2>
                <p className="text-white text-[14px] mb-6 font-bold uppercase underline decoration-blue-500 underline-offset-4">DYNAMAXER</p>
                <div className="w-full space-y-3 text-[9px] text-gray-400 font-bold uppercase">
                  <div className="flex justify-between border-b border-white/5 pb-2"><span>POKÉDEX</span><span className="text-yellow-400">{capturedCount} ENCONTRADOS</span></div>
                  <div className="flex justify-between border-b border-white/5 pb-2"><span>LEVEL MÉDIO</span><span className="text-green-400">{team.length > 0 ? Math.floor(team.reduce((a,b)=>a+b.level,0)/team.length) : 0}</span></div>
                </div>
              </div>
              
              <div className="flex-1 p-6 overflow-y-auto bg-gradient-to-br from-[#1a2b3c] to-[#0f1720] custom-scroll">
                <div className="flex flex-col gap-4">
                  {team.map((poke, i) => (
                    <div key={i} className="group relative bg-white/5 hover:bg-white/10 border-2 border-white/5 rounded-2xl p-4 flex items-center gap-6 transition-all duration-300">
                      <img src={poke.spriteFront} alt={poke.name} className={`w-16 h-16 relative z-10 group-hover:scale-110 transition-transform ${poke.isUltra ? 'brightness-200 contrast-150 grayscale' : ''}`} />
                      <div className="flex-1">
                        <div className="flex justify-between items-end mb-2">
                          <div className="flex items-center gap-3">
                            <div>
                              <p className="text-white text-[12px] font-bold uppercase tracking-widest">{poke.name}</p>
                              <p className="text-blue-400 text-[8px] font-bold uppercase">NÍVEL {poke.level}</p>
                            </div>
                            <button 
                              onClick={() => onRemovePokemon(i)}
                              className="text-red-500 hover:text-red-400 text-[8px] font-black border border-red-500/30 px-2 py-1 rounded bg-red-500/10 hover:bg-red-500/20 transition-all uppercase"
                              title="Remover da equipe"
                            >
                              EXCLUIR
                            </button>
                          </div>
                          <div className="flex gap-1">
                            {poke.types.map((type, tIdx) => (
                              <span key={tIdx} className="text-[7px] text-white px-2 py-0.5 rounded-full font-bold uppercase" style={{ backgroundColor: TYPE_COLORS[type] }}>{TYPE_TRANSLATIONS[type]}</span>
                            ))}
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="flex justify-between text-[6px] text-green-400 font-black uppercase"><span>HP</span><span>{poke.hp}/{poke.maxHp}</span></div>
                          <div className="w-full h-1.5 bg-black/40 rounded-full border border-white/10 overflow-hidden">
                             <div className="h-full bg-green-500" style={{ width: `${(poke.hp/poke.maxHp)*100}%` }}></div>
                          </div>
                          <div className="flex justify-between text-[6px] text-blue-400 font-black uppercase pt-1"><span>XP</span><span>{poke.exp}/200</span></div>
                          <div className="w-full h-1.5 bg-black/40 rounded-full border border-white/10 overflow-hidden">
                             <div className="h-full bg-blue-500" style={{ width: `${(poke.exp/200)*100}%` }}></div>
                          </div>
                        </div>
                      </div>
                      {poke.isUltra && <div className="absolute top-2 right-2 bg-white text-[6px] text-black px-1 rounded font-black">ULTRA</div>}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 p-8 bg-[#0f1720] overflow-y-auto custom-scroll">
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {allAvailableIds.map(id => {
                  const r = getRarityInfo(id);
                  return (
                    <div key={id} className="bg-white/5 border-2 border-white/5 rounded-2xl p-4 flex flex-col items-center hover:bg-white/10 transition-all group hover:border-white/20 relative overflow-hidden">
                      <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[6px] font-black tracking-tighter" style={{ backgroundColor: r.color, color: 'black' }}>{r.label}</div>
                      <div className="relative">
                        <div className="absolute inset-0 bg-white/5 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <img 
                          src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${id}.png`} 
                          alt="Poke" 
                          className="w-24 h-24 relative z-10 group-hover:scale-110 transition-transform" 
                        />
                      </div>
                      <p className="text-white text-[10px] font-bold uppercase tracking-widest text-center mt-2">ID #{id}</p>
                      <div className="flex gap-1 mt-2">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: r.color }}></div>
                        <div className="w-1.5 h-1.5 bg-gray-500 rounded-full opacity-30"></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #305070; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default Menu;
