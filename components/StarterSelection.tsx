
import React from 'react';
import { STARTERS } from '../constants';

interface StarterSelectionProps {
  onSelect: (id: number) => void;
}

const StarterSelection: React.FC<StarterSelectionProps> = ({ onSelect }) => {
  return (
    <div className="w-full h-full bg-[#1a051a] flex flex-col items-center justify-center p-8 text-center relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-purple-900/10 blur-[120px] rounded-full"></div>

      <h1 className="text-2xl mb-4 text-white text-shadow tracking-[4px] z-10 drop-shadow-[0_0_10px_rgba(255,0,255,0.5)]">ESCOLHA SEU PARCEIRO</h1>
      <p className="mb-12 text-[10px] text-purple-200/80 leading-loose z-10 uppercase tracking-widest">
        Neste Mundo Dynamax, sua jornada começa agora.
      </p>

      <div className="flex gap-12 z-10">
        {STARTERS.map(starter => (
          <button
            key={starter.id}
            onClick={() => onSelect(starter.id)}
            className="group flex flex-col items-center p-6 bg-white/5 rounded-2xl hover:bg-purple-600/20 transition-all border-2 border-white/10 hover:border-purple-500 hover:shadow-[0_0_30px_rgba(168,85,247,0.4)]"
          >
            <div className="relative">
              <div className="absolute inset-0 bg-white/10 rounded-full blur-xl group-hover:bg-purple-500/30 transition-colors"></div>
              <img 
                src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${starter.id}.png`} 
                alt={starter.name}
                className="w-40 h-40 group-hover:scale-110 transition-transform relative z-10 drop-shadow-lg"
              />
            </div>
            <span className="text-white text-[14px] mt-4 font-bold tracking-widest">{starter.name}</span>
          </button>
        ))}
      </div>
      
      <p className="absolute bottom-8 text-[8px] text-white/20 uppercase tracking-[10px]">Prepare-se para o Gigantamax</p>
    </div>
  );
};

export default StarterSelection;
