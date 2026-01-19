
import React from 'react';
import { GYM_LEADERS } from '../constants';

interface GymMenuProps {
  onClose: () => void;
  onSelectGym: (gymIndex: number) => void;
}

const GymMenu: React.FC<GymMenuProps> = ({ onClose, onSelectGym }) => {
  return (
    <div className="absolute inset-0 z-[200] flex items-center justify-center bg-black/80 backdrop-blur-xl p-6">
      <div className="bg-[#0f172a] border-[8px] border-[#3b82f6] rounded-[40px] w-full max-w-4xl h-[85%] flex flex-col overflow-hidden shadow-[0_0_80px_rgba(59,130,246,0.4)]">
        
        <div className="p-8 bg-[#3b82f6] flex justify-between items-center text-white">
          <div>
            <h2 className="text-[20px] font-black tracking-[4px] uppercase">🏆 LIGA DYNAMAX</h2>
            <p className="text-[10px] font-bold opacity-80">DESAFIE OS LÍDERES DE GINÁSIO</p>
          </div>
          <button onClick={onClose} className="bg-white/20 hover:bg-white/40 px-6 py-2 rounded-full font-black text-[12px]">FECHAR [X]</button>
        </div>

        <div className="flex-1 p-8 overflow-y-auto custom-scroll grid gap-6">
          {GYM_LEADERS.map((gym, idx) => (
            <div key={idx} className="group relative bg-white/5 border-2 border-white/10 rounded-3xl p-6 flex items-center gap-8 hover:bg-white/10 transition-all hover:border-blue-400/50">
              <div className="w-24 h-24 bg-blue-500/20 rounded-full flex items-center justify-center text-5xl group-hover:scale-110 transition-transform">
                {['⚡', '🧠', '⛰️', '💀', '👑'][idx]}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center gap-4 mb-2">
                  <h3 className="text-white text-[16px] font-black uppercase tracking-widest">{gym.name}</h3>
                  <span className="bg-blue-600 text-[8px] font-black px-3 py-1 rounded-full text-white">{gym.theme}</span>
                </div>
                <p className="text-white/60 text-[10px] font-bold italic mb-4">"{gym.description}"</p>
                <div className="flex gap-2">
                  {gym.pokemon.map((p, pIdx) => (
                    <div key={pIdx} className="w-10 h-10 bg-black/40 rounded-lg flex items-center justify-center border border-white/10 relative group/icon">
                      <img src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${p.id}.png`} className="w-8 h-8 opacity-40 group-hover/icon:opacity-100 transition-opacity" />
                      <span className="absolute -bottom-1 -right-1 bg-black text-white text-[6px] px-1 rounded">Lv{p.level}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <p className="text-yellow-400 text-[12px] font-black mb-3">+{gym.reward} SCORE</p>
                <button 
                  onClick={() => onSelectGym(idx)}
                  className="px-8 py-3 bg-blue-600 hover:bg-blue-500 text-white font-black text-[10px] rounded-2xl border-b-4 border-blue-900 active:translate-y-1 transition-all"
                >
                  DESAFIAR
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        .custom-scroll::-webkit-scrollbar { width: 6px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #3b82f6; border-radius: 10px; }
      `}</style>
    </div>
  );
};

export default GymMenu;
