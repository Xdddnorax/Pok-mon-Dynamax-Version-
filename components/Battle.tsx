
import React, { useState, useEffect } from 'react';
import { Pokemon, Move, StatusEffect } from '../types';
import { TYPE_COLORS, TYPE_EMOJIS, TYPE_WEAKNESSES, ExtendedMove } from '../constants';

const getHpColor = (hp: number, maxHp: number) => {
  const ratio = hp / maxHp;
  if (ratio > 0.5) return 'bg-emerald-500 shadow-[0_0_10px_#10b981]';
  if (ratio > 0.2) return 'bg-amber-500 shadow-[0_0_10px_#f59e0b]';
  return 'bg-red-500 shadow-[0_0_10px_#ef4444] animate-pulse';
};

interface BattleProps {
  playerTeam: Pokemon[];
  opponentTeam: Pokemon[];
  onBattleEnd: (victory: boolean, captured?: Pokemon, penalty?: boolean) => void;
  isGym?: boolean;
}

const Battle: React.FC<BattleProps> = ({ playerTeam, opponentTeam, onBattleEnd, isGym }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [oppIdx, setOppIdx] = useState(0);
  
  const [playerHps, setPlayerHps] = useState<number[]>(playerTeam.map(p => p.hp));
  const [oppHps, setOppHps] = useState<number[]>(opponentTeam.map(p => p.hp));
  
  const [playerStatus, setPlayerStatus] = useState<StatusEffect | null>(null);
  const [oppStatus, setOppStatus] = useState<StatusEffect | null>(null);
  
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [battleLog, setBattleLog] = useState('');
  const [isAnimating, setIsAnimating] = useState(false);
  const [showTeamMenu, setShowTeamMenu] = useState(false);
  const [isForcedSwitch, setIsForcedSwitch] = useState(false);
  
  const [playerAnim, setPlayerAnim] = useState<'idle' | 'attack' | 'damage' | 'intro' | 'faint'>('intro'); 
  const [oppAnim, setOppAnim] = useState<'idle' | 'attack' | 'damage' | 'intro' | 'faint'>('intro'); 

  const [captureStage, setCaptureStage] = useState<'idle' | 'thrown' | 'shaking' | 'success' | 'failed'>('idle');
  const [typeOverlay, setTypeOverlay] = useState<{ active: boolean; type: string | null }>({ active: false, type: null });

  const pMon = playerTeam[activeIdx];
  const oMon = opponentTeam[oppIdx];
  const pHp = playerHps[activeIdx];
  const oHp = oppHps[oppIdx];

  useEffect(() => {
    const timer = setInterval(() => {
      const now = Date.now();
      if (playerStatus && now > playerStatus.endTime) {
          setPlayerStatus(null);
          setBattleLog(`${pMon.name} se recuperou!`);
      }
      if (oppStatus && now > oppStatus.endTime) {
          setOppStatus(null);
          setBattleLog(`${oMon.name} se recuperou!`);
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [playerStatus, oppStatus, pMon.name, oMon.name]);

  useEffect(() => {
    setPlayerAnim('intro'); setOppAnim('intro');
    setTimeout(() => { setPlayerAnim('idle'); setOppAnim('idle'); }, 800);
    setBattleLog(isGym ? `Líder enviou ${oMon.name}!` : `Um ${oMon.name} selvagem apareceu!`);
  }, [oppIdx]);

  const triggerAction = async (side: 'player' | 'opp', move: ExtendedMove) => {
    const status = side === 'player' ? playerStatus : oppStatus;
    if (status && (status.type === 'sleep' || status.type === 'eletrized')) {
      setBattleLog(`${side === 'player' ? pMon.name : oMon.name} está paralisado ou dormindo e não pode se mover!`);
      setTimeout(() => {
        if (side === 'player') { setIsPlayerTurn(false); setTimeout(opponentTurn, 1000); }
        else setIsPlayerTurn(true);
      }, 1200);
      return;
    }

    setIsAnimating(true);
    const attacker = side === 'player' ? pMon : oMon;
    const defender = side === 'player' ? oMon : pMon;

    if (attacker.types.includes(move.type)) {
      setTypeOverlay({ active: true, type: move.type });
      setTimeout(() => setTypeOverlay({ active: false, type: null }), 600);
    }

    if (side === 'player') setPlayerAnim('attack'); else setOppAnim('attack');
    setBattleLog(`${attacker.name} usou ${move.name}!`);

    setTimeout(() => {
      const power = move.power || 40;
      const adRatio = attacker.attack / defender.defense;
      let effectiveness = 1.0;
      
      defender.types.forEach(t => { 
        if ((TYPE_WEAKNESSES[t] || []).includes(move.type)) {
            effectiveness *= 1.4;
        }
      });
      
      if (effectiveness > 1.1) setBattleLog("É super efetivo!");
      else if (effectiveness < 0.9) setBattleLog("Não é muito efetivo...");

      const damage = Math.floor((((2 * attacker.level / 5 + 2) * power * adRatio) / 50 + 2) * effectiveness);

      if (side === 'player') {
        const newHp = Math.max(0, oHp - damage);
        const newOppHps = [...oppHps]; 
        newOppHps[oppIdx] = newHp;
        setOppHps(newOppHps);
        setOppAnim('damage');
        setTimeout(() => {
          setIsAnimating(false);
          if (newHp <= 0) {
            setOppAnim('faint');
            setBattleLog(`${oMon.name} desmaiou!`);
            setTimeout(() => {
              const next = newOppHps.findIndex(h => h > 0);
              if (next !== -1) { setOppIdx(next); setIsPlayerTurn(true); }
              else onBattleEnd(true);
            }, 1000);
          } else { setIsPlayerTurn(false); setTimeout(opponentTurn, 1000); }
          setOppAnim('idle'); setPlayerAnim('idle');
        }, 600);
      } else {
        const newHp = Math.max(0, pHp - damage);
        const newPlayerHps = [...playerHps]; 
        newPlayerHps[activeIdx] = newHp;
        setPlayerHps(newPlayerHps);
        setPlayerAnim('damage');
        setTimeout(() => {
          setIsAnimating(false);
          if (newHp <= 0) {
            setPlayerAnim('faint');
            setBattleLog(`${pMon.name} desmaiou!`);
            setTimeout(() => {
              if (newPlayerHps.some(h => h > 0)) { setIsForcedSwitch(true); setShowTeamMenu(true); }
              else onBattleEnd(false, undefined, true);
            }, 1000);
          } else setIsPlayerTurn(true);
          setOppAnim('idle'); setPlayerAnim('idle');
        }, 600);
      }
    }, 500);
  };

  const opponentTurn = () => {
    if (oHp <= 0) return;
    const move = oMon.moves[Math.floor(Math.random() * oMon.moves.length)] as ExtendedMove;
    triggerAction('opp', move);
  };

  const handleCatch = () => {
    if (!isPlayerTurn || isAnimating || isGym) return;
    setIsAnimating(true);
    setCaptureStage('thrown');
    setBattleLog(`Você lançou uma Pokébola em ${oMon.name}!`);
    
    setTimeout(() => {
      setCaptureStage('shaking');
      // Lógica de captura fiel: Menos HP = Mais Chance
      const hpRatio = oHp / oMon.maxHp;
      const chance = (1 - hpRatio) * 0.8 + 0.1; 
      
      setTimeout(() => {
        if (Math.random() < chance) {
          setCaptureStage('success');
          setBattleLog(`Gotcha! ${oMon.name} foi capturado!`);
          setTimeout(() => onBattleEnd(true, oMon), 1500);
        } else {
          setCaptureStage('failed');
          setBattleLog(`Oh não! O Pokémon escapou!`);
          setTimeout(() => {
            setCaptureStage('idle');
            setIsAnimating(false);
            setIsPlayerTurn(false);
            setTimeout(opponentTurn, 1000);
          }, 1000);
        }
      }, 3000);
    }, 1000);
  };

  const switchPokemon = (index: number) => {
    if (index === activeIdx || playerHps[index] <= 0 || isAnimating) return;
    setIsAnimating(true); setShowTeamMenu(false); setIsForcedSwitch(false);
    setBattleLog(`Volte, ${pMon.name}!`);
    setPlayerAnim('faint');
    setTimeout(() => {
      setActiveIdx(index);
      setPlayerAnim('intro');
      setBattleLog(`Vai, ${playerTeam[index].name}!`);
      setTimeout(() => {
        setPlayerAnim('idle'); setIsAnimating(false);
        setIsPlayerTurn(false); setTimeout(opponentTurn, 1000);
      }, 800);
    }, 800);
  };

  return (
    <div className="w-full h-full flex flex-col relative overflow-hidden bg-gradient-to-b from-sky-400 via-emerald-300 to-emerald-600">
      {typeOverlay.active && (
        <div className="absolute inset-0 z-[150] flex items-center justify-center pointer-events-none" style={{ backgroundColor: `${TYPE_COLORS[typeOverlay.type!] || '#fff'}44` }}>
          <div className="text-[180px] drop-shadow-[0_0_50px_#fff] animate-bounce">{TYPE_EMOJIS[typeOverlay.type!] || '✨'}</div>
        </div>
      )}

      <div className="flex-1 relative">
        {/* Oponente */}
        <div className={`absolute top-12 right-12 flex items-start z-10 transition-all duration-700 
          ${oppAnim === 'intro' ? 'translate-x-[600px]' : oppAnim === 'faint' ? 'translate-y-40 opacity-0' : 'translate-x-0'}`}>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border-2 border-white/20 w-80 shadow-2xl mr-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-[12px] text-white font-black uppercase truncate">{oMon.name}</span>
                    <span className="text-[10px] text-yellow-300 font-bold ml-2">Lv{oMon.level}</span>
                </div>
                <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden border border-white/10 p-[2px]">
                    <div className={`h-full rounded-full transition-all duration-700 ${getHpColor(oHp, oMon.maxHp)}`} style={{ width: `${(oHp / oMon.maxHp) * 100}%` }} />
                </div>
            </div>
            <img 
              src={oMon.spriteFront} 
              className={`w-40 h-40 scale-[2.5] transition-all duration-300 
                ${oppAnim === 'attack' ? '-translate-x-12' : ''} 
                ${oppAnim === 'damage' ? 'animate-damage' : ''}
                ${captureStage !== 'idle' && captureStage !== 'failed' ? 'scale-0 opacity-0' : 'opacity-100'}
              `} 
            />
        </div>

        {/* Jogador */}
        <div className={`absolute bottom-44 left-12 flex items-end z-10 transition-all duration-700 
          ${playerAnim === 'intro' ? '-translate-x-[600px]' : playerAnim === 'faint' ? 'translate-y-40 opacity-0' : 'translate-x-0'}`}>
            <div className="relative mr-12">
              <img 
                src={pMon.spriteBack} 
                className={`w-52 h-52 scale-[3.8] transition-all relative z-10
                  ${playerAnim === 'attack' ? 'translate-x-12' : ''} 
                  ${playerAnim === 'damage' ? 'animate-damage' : ''}
                `} 
              />
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-3xl border-2 border-white/20 w-80 shadow-2xl mb-12">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-[12px] text-white font-black uppercase truncate">{pMon.name}</span>
                    <span className="text-[10px] text-yellow-300 font-bold ml-2">Lv{pMon.level}</span>
                </div>
                <div className="w-full bg-black/40 h-3 rounded-full overflow-hidden border border-white/10 p-[2px]">
                    <div className={`h-full rounded-full transition-all duration-700 ${getHpColor(pHp, pMon.maxHp)}`} style={{ width: `${(pHp / pMon.maxHp) * 100}%` }} />
                </div>
            </div>
        </div>

        {/* Pokébola */}
        {captureStage !== 'idle' && (
          <div className={`absolute z-[200] transition-all duration-1000 pointer-events-none 
            ${captureStage === 'thrown' ? 'bottom-52 left-44 scale-50' : 'top-32 right-32 scale-[2.5] rotate-[1080deg]'}`}>
            <div className={`w-12 h-12 rounded-full border-4 border-black relative overflow-hidden bg-white shadow-2xl
              ${captureStage === 'shaking' ? 'animate-shake-ball' : captureStage === 'success' ? 'animate-bounce shadow-[0_0_20px_#fff]' : ''}`}>
              <div className="absolute top-0 w-full h-1/2 bg-red-600 border-b-4 border-black"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white border-2 border-black rounded-full z-20"></div>
            </div>
          </div>
        )}

        {showTeamMenu && (
          <div className="absolute inset-0 z-[300] flex items-center justify-center bg-black/70 backdrop-blur-md animate-in fade-in duration-300">
            <div className="bg-[#1a2b3c] border-[6px] border-[#305070] rounded-3xl w-[90%] max-w-lg p-6 flex flex-col gap-4 shadow-2xl">
              <div className="flex justify-between items-center">
                <h3 className="text-white text-[12px] font-black uppercase tracking-widest">Sua Equipe</h3>
                {!isForcedSwitch && <button onClick={() => setShowTeamMenu(false)} className="text-red-400 font-bold">[FECHAR]</button>}
              </div>
              <div className="grid gap-3 overflow-y-auto max-h-[400px] pr-2 custom-scroll">
                {playerTeam.map((poke, i) => (
                  <button 
                    key={i} 
                    disabled={i === activeIdx || playerHps[i] <= 0} 
                    onClick={() => switchPokemon(i)}
                    className={`flex items-center gap-4 p-4 rounded-2xl border-2 transition-all 
                      ${i === activeIdx ? 'border-blue-500 bg-blue-500/10' : playerHps[i] <= 0 ? 'opacity-30 grayscale cursor-not-allowed' : 'border-white/10 bg-white/5 hover:bg-white/10'}`}
                  >
                    <img src={poke.spriteFront} className="w-12 h-12" />
                    <div className="flex-1 text-left">
                      <p className="text-white text-[10px] font-black uppercase">{poke.name}</p>
                      <div className="w-full h-2 bg-black/40 rounded-full mt-2 overflow-hidden border border-white/10">
                        <div className={`h-full ${getHpColor(playerHps[i], poke.maxHp)}`} style={{ width: `${(playerHps[i]/poke.maxHp)*100}%` }} />
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="h-56 bg-zinc-900 border-t-8 border-black flex p-3 z-20 shadow-2xl">
        <div className="flex-1 bg-zinc-800 border-4 border-zinc-700 rounded-2xl p-4 flex items-center shadow-inner overflow-y-auto">
          <p className="text-[12px] text-white font-bold uppercase leading-relaxed tracking-tighter">{battleLog}</p>
        </div>

        <div className="flex gap-3 ml-3 items-center">
            <div className="grid grid-cols-2 gap-2 w-72">
                {pMon.moves.map((move, idx) => (
                    <button 
                      key={idx} 
                      disabled={!isPlayerTurn || isAnimating || pHp <= 0} 
                      onClick={() => triggerAction('player', move as ExtendedMove)}
                      className="h-14 bg-white/5 border-2 border-white/10 rounded-xl hover:border-blue-500 hover:bg-blue-500/10 transition-all text-white font-black text-[9px] uppercase disabled:opacity-30"
                    >
                        {move.name}
                    </button>
                ))}
            </div>
            <div className="flex flex-col gap-2 w-32">
                <button 
                  onClick={handleCatch} 
                  disabled={isGym || !isPlayerTurn || isAnimating || pHp <= 0}
                  className="h-12 bg-red-600 text-white text-[8px] font-black rounded-xl border-b-4 border-red-900 active:translate-y-1 transition-all disabled:opacity-30 uppercase"
                >
                  CAPTURAR
                </button>
                <button 
                  onClick={() => setShowTeamMenu(true)} 
                  disabled={isAnimating || (isPlayerTurn && pHp <= 0 && !isForcedSwitch)}
                  className="h-12 bg-blue-600 text-white text-[8px] font-black rounded-xl border-b-4 border-blue-900 active:translate-y-1 transition-all uppercase"
                >
                  TROCAR
                </button>
                <button 
                  onClick={() => onBattleEnd(false)} 
                  disabled={isAnimating}
                  className="h-12 bg-zinc-600 text-white text-[8px] font-black rounded-xl border-b-4 border-zinc-900 active:translate-y-1 transition-all uppercase"
                >
                  FUGIR
                </button>
            </div>
        </div>
      </div>

      <style>{`
        @keyframes damage { 
          0%, 100% { transform: translateX(0); filter: brightness(1); } 
          20%, 60% { transform: translateX(-8px); filter: brightness(2) saturate(2); } 
          40%, 80% { transform: translateX(8px); filter: brightness(2) saturate(2); } 
        }
        @keyframes shake-ball {
          0%, 100% { transform: rotate(0deg); }
          25% { transform: rotate(-15deg); }
          75% { transform: rotate(15deg); }
        }
        .animate-damage { animation: damage 0.4s ease-in-out; }
        .animate-shake-ball { animation: shake-ball 0.5s ease-in-out infinite; }
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #305070; border-radius: 4px; }
      `}</style>
    </div>
  );
};

export default Battle;
