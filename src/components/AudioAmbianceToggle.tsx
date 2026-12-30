import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { soundEngine } from '../utils/sound';

export const AudioAmbianceToggle: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    const newState = soundEngine.toggle();
    setIsPlaying(newState);
  };

  if (compact) {
    return (
      <button
        onClick={handleToggle}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-serif tracking-wider border border-[#C5A880]/30 hover:border-[#C5A880] transition-colors text-[#121816] hover:bg-[#C5A880]/10"
        title={isPlaying ? 'Mute Atelier Soundscape' : 'Listen to Atelier Soundscape'}
      >
        {isPlaying ? (
          <>
            <span className="flex items-center gap-0.5 h-3">
              <span className="w-0.5 h-3 bg-[#C5A880] animate-pulse" />
              <span className="w-0.5 h-2 bg-[#C5A880] animate-pulse delay-75" />
              <span className="w-0.5 h-3 bg-[#C5A880] animate-pulse delay-150" />
            </span>
            <span className="text-[11px] uppercase tracking-widest text-[#9A7D56]">Soundscape On</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#76877D]" />
            <span className="text-[11px] uppercase tracking-widest text-[#76877D]">Ambiance</span>
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleToggle}
      className={`group flex items-center gap-2.5 px-4 py-2 rounded-full border transition-all duration-300 ${
        isPlaying
          ? 'bg-[#121816] text-[#FAF7F2] border-[#C5A880]'
          : 'bg-[#FAF7F2]/90 hover:bg-[#FAF7F2] text-[#121816] border-[#C5A880]/40'
      }`}
    >
      {isPlaying ? (
        <>
          <div className="flex items-end gap-1 h-3.5">
            <span className="w-0.5 h-3 bg-[#C5A880] animate-bounce" />
            <span className="w-0.5 h-2 bg-[#DFCCA6] animate-bounce delay-100" />
            <span className="w-0.5 h-3.5 bg-[#C5A880] animate-bounce delay-200" />
            <span className="w-0.5 h-1.5 bg-[#DFCCA6] animate-bounce delay-75" />
          </div>
          <span className="font-serif italic text-xs tracking-wider text-[#DFCCA6]">
            Atelier Whispers Playing
          </span>
        </>
      ) : (
        <>
          <Volume2 className="w-4 h-4 text-[#C5A880] group-hover:scale-110 transition-transform" />
          <span className="font-serif italic text-xs tracking-wider text-[#121816]/80">
            Immerse in Atelier Ambiance
          </span>
        </>
      )}
    </button>
  );
};

