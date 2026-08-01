import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Radio } from 'lucide-react';
import { Language } from '../types';

interface AudioAtmosphereProps {
  lang: Language;
}

export const AudioAtmosphere: React.FC<AudioAtmosphereProps> = ({ lang }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.2);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainRef = useRef<GainNode | null>(null);

  const toggleAudio = () => {
    if (isPlaying) {
      if (gainRef.current && audioCtxRef.current) {
        gainRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 0.5);
        setTimeout(() => {
          if (oscillatorRef.current) {
            oscillatorRef.current.stop();
            oscillatorRef.current.disconnect();
          }
          setIsPlaying(false);
        }, 500);
      } else {
        setIsPlaying(false);
      }
    } else {
      try {
        const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
        const ctx = new AudioCtx();
        audioCtxRef.current = ctx;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Dark fantasy naturepunk synth drone (Deep low chord resonance)
        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, ctx.currentTime); // A2 pitch

        gain.gain.setValueAtTime(0.0001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(volume, ctx.currentTime + 2);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        oscillatorRef.current = osc;
        gainRef.current = gain;
        setIsPlaying(true);
      } catch (e) {
        console.warn('Web Audio API not supported or user blocked audio context', e);
      }
    }
  };

  useEffect(() => {
    if (gainRef.current && audioCtxRef.current && isPlaying) {
      gainRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume, isPlaying]);

  return (
    <div className="fixed bottom-4 right-4 z-40">
      <div className="bg-zinc-950/90 border border-[#8d9e64]/30 backdrop-blur-md rounded-full px-3 py-2 shadow-2xl flex items-center gap-2">
        <button
          onClick={toggleAudio}
          className="flex items-center gap-2 text-xs font-semibold text-[#8d9e64] hover:text-[#a4b57a] transition-colors cursor-pointer px-1"
          title={lang === 'de' ? 'Hintergrund-Atmosphäre' : 'Naturepunk Audio Ambient'}
        >
          {isPlaying ? (
            <Volume2 className="w-4 h-4 text-[#8d9e64] animate-pulse" />
          ) : (
            <VolumeX className="w-4 h-4 text-zinc-400" />
          )}
          <span className="hidden sm:inline font-mono text-[11px]">
            {isPlaying
              ? (lang === 'de' ? 'Tempelheim Audio: An' : 'Tempelheim Ambient: On')
              : (lang === 'de' ? 'Audio-Atmosphäre' : 'Audio Ambient')}
          </span>
        </button>

        {isPlaying && (
          <input
            type="range"
            min="0.01"
            max="0.5"
            step="0.01"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 accent-[#8d9e64] cursor-pointer hidden sm:inline-block"
          />
        )}
      </div>
    </div>
  );
};
