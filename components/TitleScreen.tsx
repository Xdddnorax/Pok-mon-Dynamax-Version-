
import React, { useState } from 'react';

interface TitleScreenProps {
  onStart: () => void;
  onLoadKey: (key: string) => void;
}

const TitleScreen: React.FC<TitleScreenProps> = ({ onStart, onLoadKey }) => {
  const [isImporting, setIsImporting] = useState(false);
  const [inputKey, setInputKey] = useState('');

  return (
    <div 
      className="w-full h-full flex flex-col items-center justify-between p-12 relative overflow-hidden bg-black"
    >
      <div className="absolute inset-0 bg-gradient-to-t from-[#2a0a2a] via-[#050505] to-black opacity-80 pointer-events-none"></div>
      <div className="absolute top-0 left-0 w-full h-full animate-pulse opacity-10 pointer-events-none bg-[radial-gradient(circle,_#ff0055_1px,_transparent_1px)] bg-[size:30px_30px]"></div>

      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="relative w-full h-full flex items-center justify-center">
          <div className="absolute w-[600px] h-[600px] bg-red-900/20 blur-[150px] rounded-full animate-pulse"></div>
          <img 
            src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/10211.png" 
            alt="Eternamax Eternatus"
            className="w-[120%] h-[120%] object-contain opacity-40 scale-125 translate-y-[-10%] rotate-[-5deg] animate-hover duration-[10s] ease-in-out infinite"
            style={{ filter: 'drop-shadow(0 0 30px rgba(255, 0, 80, 0.4))' }}
          />
        </div>
      </div>

      <div className="z-20 mt-20 text-center flex flex-col items-center animate-in fade-in zoom-in duration-1000 select-none pointer-events-none">
        <div className="relative">
          <h2 className="text-[24px] text-yellow-400 font-bold mb-[-12px] tracking-[10px] italic drop-shadow-[0_5px_10px_rgba(0,0,0,1)] uppercase">Pokémon</h2>
          <h1 className="text-[64px] text-white font-black tracking-tighter drop-shadow-[0_0_20px_rgba(255,0,80,0.8)] border-b-8 border-[#ff0055] leading-none">
            DYNAMAX
          </h1>
          <div className="absolute -top-4 -right-4 w-8 h-8 bg-pink-500 blur-xl animate-ping opacity-50"></div>
          <div className="absolute -bottom-4 -left-4 w-8 h-8 bg-red-500 blur-xl animate-ping opacity-50 delay-700"></div>
        </div>
        <p className="text-[14px] text-pink-300 tracking-[8px] mt-4 font-bold drop-shadow-md">VERSION</p>
      </div>

      <div className="z-20 flex flex-col items-center mb-10 gap-4 w-full max-w-sm">
        {!isImporting ? (
          <>
            <button 
              onClick={onStart}
              className="w-full bg-black/40 backdrop-blur-md px-10 py-4 border-2 border-white/10 rounded-full hover:border-[#ff0055] transition-all group active:scale-95"
            >
              <p className="text-white text-[14px] animate-pulse tracking-[4px] font-bold group-hover:text-[#ff0055] uppercase">
                NOVO JOGO
              </p>
            </button>
            <button 
              onClick={() => setIsImporting(true)}
              className="w-full bg-blue-900/40 backdrop-blur-md px-10 py-4 border-2 border-blue-500/30 rounded-full hover:border-blue-400 transition-all group active:scale-95"
            >
              <p className="text-blue-300 text-[10px] tracking-[2px] font-bold uppercase">
                CARREGAR CHAVE
              </p>
            </button>
          </>
        ) : (
          <div className="w-full flex flex-col gap-3 animate-in slide-in-from-bottom-4 duration-300">
            <input 
              autoFocus
              className="w-full bg-black/60 border-2 border-blue-500 rounded-xl px-4 py-3 text-white text-[10px] font-bold placeholder:text-white/20 uppercase"
              placeholder="COLE SUA CHAVE AQUI"
              value={inputKey}
              onChange={(e) => setInputKey(e.target.value)}
            />
            <div className="flex gap-2">
              <button 
                onClick={() => { onLoadKey(inputKey); setIsImporting(false); }}
                className="flex-1 bg-blue-600 text-white font-black text-[10px] py-3 rounded-xl uppercase active:scale-95"
              >
                CONFIRMAR
              </button>
              <button 
                onClick={() => setIsImporting(false)}
                className="bg-zinc-700 text-white font-black text-[10px] py-3 px-6 rounded-xl uppercase active:scale-95"
              >
                VOLTAR
              </button>
            </div>
          </div>
        )}
        
        <div className="mt-6 text-[9px] text-white/20 tracking-[12px] uppercase font-bold text-center">
          © 2025 EMERALD ECHOES STUDIO
        </div>
      </div>

      <style>{`
        @keyframes hover {
          0%, 100% { transform: translateY(-10%) rotate(-5deg) scale(1.25); }
          50% { transform: translateY(-15%) rotate(-2deg) scale(1.3); }
        }
        .animate-hover {
          animation: hover 12s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default TitleScreen;
