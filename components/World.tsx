
import React, { useEffect, useCallback, useState, useRef, Dispatch, SetStateAction } from 'react';
import { Position, MapTile } from '../types';
import { GRID_SIZE, WORLD_WIDTH, WORLD_HEIGHT } from '../constants';

interface WorldProps {
  playerPos: Position;
  setPlayerPos: Dispatch<SetStateAction<Position>>;
  onEncounter: () => void;
  onOpenMenu: () => void;
  onOpenStore: () => void;
}

const World: React.FC<WorldProps> = ({ playerPos, setPlayerPos, onEncounter, onOpenMenu, onOpenStore }) => {
  const [map, setMap] = useState<MapTile[][]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ w: 0, h: 0 });
  const [isMoving, setIsMoving] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  
  const heldKeys = useRef<Set<string>>(new Set());
  const lastMoveTime = useRef(0);

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          w: containerRef.current.clientWidth,
          h: containerRef.current.clientHeight,
        });
      }
    };
    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, []);

  useEffect(() => {
    const newMap: MapTile[][] = Array(WORLD_HEIGHT).fill(null).map(() => 
      Array(WORLD_WIDTH).fill(null).map(() => ({ type: 'PATH', walkable: true, encounterRate: 0 }))
    );

    for (let i = 0; i < 4; i++) {
      const lx = Math.floor(Math.random() * (WORLD_WIDTH - 4)) + 2;
      const ly = Math.floor(Math.random() * (WORLD_HEIGHT - 4)) + 2;
      const radius = 1.5;
      for (let y = -2; y <= 2; y++) {
        for (let x = -2; x <= 2; x++) {
          const dy = ly + y;
          const dx = lx + x;
          if (dx >= 0 && dx < WORLD_WIDTH && dy >= 0 && dy < WORLD_HEIGHT) {
            if (Math.sqrt(x*x + y*y) <= radius) {
              newMap[dy][dx] = { type: 'WATER', walkable: false, encounterRate: 0 };
            }
          }
        }
      }
    }

    for (let i = 0; i < 15; i++) {
      const gx = Math.floor(Math.random() * WORLD_WIDTH);
      const gy = Math.floor(Math.random() * WORLD_HEIGHT);
      const size = 3;
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const dy = gy + y;
          const dx = gx + x;
          if (dx > 0 && dx < WORLD_WIDTH - 1 && dy > 0 && dy < WORLD_HEIGHT - 1) {
            if (newMap[dy][dx].type === 'PATH') {
              newMap[dy][dx] = { type: 'GRASS', walkable: true, encounterRate: 0.18 };
            }
          }
        }
      }
    }

    setMap(newMap);
  }, []);

  const movePlayer = useCallback((dx: number, dy: number) => {
    const now = Date.now();
    const cooldown = isRunning ? 120 : 220;
    
    if (now - lastMoveTime.current < cooldown) return;

    setPlayerPos(currentPos => {
      const newX = currentPos.x + dx;
      const newY = currentPos.y + dy;

      if (newX >= 0 && newX < WORLD_WIDTH && newY >= 0 && newY < WORLD_HEIGHT) {
        const tile = map[newY][newX];
        if (tile && tile.walkable) {
          setIsMoving(true);
          lastMoveTime.current = now;
          
          if (tile.type === 'GRASS' && Math.random() < tile.encounterRate) {
            onEncounter();
          }
          
          setTimeout(() => setIsMoving(false), cooldown);
          return { x: newX, y: newY };
        }
      }
      return currentPos;
    });
  }, [map, onEncounter, isRunning, setPlayerPos]);

  useEffect(() => {
    const processMovement = () => {
      if (heldKeys.current.has('w') || heldKeys.current.has('arrowup')) movePlayer(0, -1);
      else if (heldKeys.current.has('s') || heldKeys.current.has('arrowdown')) movePlayer(0, 1);
      else if (heldKeys.current.has('a') || heldKeys.current.has('arrowleft')) movePlayer(-1, 0);
      else if (heldKeys.current.has('d') || heldKeys.current.has('arrowright')) movePlayer(1, 0);
    };

    const intervalId = window.setInterval(processMovement, 30);
    return () => clearInterval(intervalId);
  }, [movePlayer]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      setIsRunning(e.getModifierState('CapsLock'));
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        heldKeys.current.add(key);
      }
      if (key === 'enter') onOpenMenu();
      if (key === 'l') onOpenStore();
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      heldKeys.current.delete(key);
      setIsRunning(e.getModifierState('CapsLock'));
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onOpenMenu, onOpenStore]);

  const renderTile = (tile: MapTile, x: number, y: number) => {
    switch (tile.type) {
      case 'GRASS':
        return (
          <div key={`${x}-${y}`} className="w-[40px] h-[40px] bg-[#5da048] relative">
            <div className="absolute top-0 left-0 w-full h-full bg-[#4d883c] opacity-30 flex flex-wrap p-1">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="w-2 h-3 bg-[#1e4d14]/40 rounded-full m-0.5 transform rotate-12"></div>
              ))}
            </div>
          </div>
        );
      case 'WATER':
        return (
          <div key={`${x}-${y}`} className="w-[40px] h-[40px] bg-[#4fa0d8] relative">
             <div className="absolute inset-0 bg-blue-400/10 animate-pulse"></div>
          </div>
        );
      default:
        return <div key={`${x}-${y}`} className="w-[40px] h-[40px] bg-[#d8b48e] border border-black/5"></div>;
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-full bg-[#d8b48e] overflow-hidden">
      <div className="absolute inset-0 z-30 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.3)]"></div>
      
      <div className="absolute top-6 right-6 z-[60] flex flex-col gap-2">
        <button 
          onClick={onOpenStore}
          className="bg-purple-600 hover:bg-purple-500 text-white px-6 py-3 rounded-2xl border-b-4 border-purple-900 active:translate-y-1 font-bold tracking-widest uppercase text-[12px] flex items-center gap-2 shadow-2xl transition-all"
        >
          <span>🏪</span> LOJA [L]
        </button>
        <div className={`px-4 py-2 rounded-xl backdrop-blur-md border transition-all flex items-center gap-2 ${isRunning ? 'bg-yellow-500/20 border-yellow-500 text-yellow-500' : 'bg-white/10 border-white/20 text-white/50'}`}>
          <div className={`w-2 h-2 rounded-full ${isRunning ? 'bg-yellow-500 animate-ping' : 'bg-white/30'}`}></div>
          <span className="text-[10px] font-bold tracking-widest uppercase">{isRunning ? 'CORRENDO' : 'ANDANDO'}</span>
        </div>
      </div>

      <div 
        className="absolute flex flex-wrap"
        style={{ 
          width: WORLD_WIDTH * GRID_SIZE,
          height: WORLD_HEIGHT * GRID_SIZE,
          transition: `transform ${isRunning ? '120ms' : '220ms'} ease-out`,
          transform: `translate(${dimensions.w / 2 - playerPos.x * GRID_SIZE - GRID_SIZE / 2}px, ${dimensions.h / 2 - playerPos.y * GRID_SIZE - GRID_SIZE / 2}px)`
        }}
      >
        {map.map((row, y) => row.map((tile, x) => renderTile(tile, x, y)))}
      </div>

      <div 
        className="absolute z-40 flex flex-col items-center"
        style={{ 
          left: dimensions.w / 2, 
          top: dimensions.h / 2,
          transform: `translate(-50%, -50%) ${isMoving ? 'scale(1.1)' : 'scale(1)'}`
        }}
      >
        <div className="w-6 h-2 bg-black/30 blur-sm rounded-full -mb-1 mt-6"></div>
        <div className={`relative w-8 h-10 flex flex-col items-center -translate-y-6`}>
            <div className="w-6 h-3 bg-red-600 rounded-t-lg border-b-2 border-white relative"></div>
            <div className="w-5 h-4 bg-[#ffdbac]"></div>
            <div className="w-6 h-4 bg-red-500 rounded-b-sm"></div>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4 z-40">
        <div className="bg-black/60 px-4 py-2 rounded-xl text-[10px] text-white uppercase tracking-[2px] font-bold backdrop-blur-md border border-white/10">WASD: ANDAR</div>
        <div className="bg-black/60 px-4 py-2 rounded-xl text-[10px] text-white uppercase tracking-[2px] font-bold backdrop-blur-md border border-white/10">CAPSLOCK: CORRER</div>
      </div>
    </div>
  );
};

export default World;
