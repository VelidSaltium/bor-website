import React from 'react';
import { X, Play, Gamepad2, ExternalLink } from 'lucide-react';
import { Language } from '../types';
import { GAME_METADATA } from '../data/gameData';

interface TrailerModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

export const TrailerModal: React.FC<TrailerModalProps> = ({ isOpen, onClose, lang }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-fade-in">
      <div className="relative max-w-4xl w-full bg-zinc-950 border border-[#8d9e64]/40 rounded-2xl overflow-hidden shadow-2xl">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-zinc-900 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <Play className="w-4 h-4 text-[#8d9e64] fill-[#8d9e64]" />
            <h3 className="text-sm font-bold text-zinc-100 uppercase tracking-wider font-serif">
              Burden of Revenge — Official Teaser Trailer
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Video Player Box / Teaser Embed */}
        <div className="relative aspect-video bg-black">
          <video
            src="https://static.saltiumgames.com/resources/BOR/bor-featured.mp4"
            controls
            autoPlay
            className="w-full h-full object-contain"
          />
        </div>
      </div>
    </div>
  );
};
