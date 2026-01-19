
import React from 'react';

interface DialogueBoxProps {
  text: string;
  onClose: () => void;
}

const DialogueBox: React.FC<DialogueBoxProps> = ({ text, onClose }) => {
  return (
    <div 
      className="absolute bottom-20 left-10 right-10 bg-white/95 border-[6px] border-[#305070] rounded-2xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.5)] z-50 cursor-pointer animate-in fade-in slide-in-from-bottom-8 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="absolute -top-3 left-8 bg-[#305070] text-white text-[10px] px-3 py-1 rounded font-bold uppercase tracking-widest">
        MENSAGEM
      </div>
      <p className="text-black text-[18px] leading-relaxed font-bold tracking-tight">
        {text}
      </p>
      <div className="absolute bottom-4 right-6 text-[12px] text-blue-600 animate-bounce">
        ▼
      </div>
    </div>
  );
};

export default DialogueBox;
