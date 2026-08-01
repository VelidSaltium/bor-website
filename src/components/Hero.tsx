import React from 'react';
import { Play, Gamepad2 } from 'lucide-react';
import { Language } from '../types';
import { GAME_METADATA } from '../data/gameData';
import heroBannerImg from '../assets/images/burden_hero_banner_1785443878839.jpg';

const MAIN_LOGO_URL = "https://i.ibb.co/tp53k8xs/Library-Logo.png";
const BADGE_SYMBOL_URL = "https://i.ibb.co/3mk0gnc3/SYMBOL.png";

interface HeroProps {
  lang: Language;
  onOpenTrailer: () => void;
}

export const Hero: React.FC<HeroProps> = ({ lang, onOpenTrailer }) => {
  return (
    <section id="hero" className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden bg-zinc-950 pt-24 pb-12">
      {/* Background MP4 Video with Pure Neutral Dark Gradients (No color overlays!) */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <video
          src="https://static.saltiumgames.com/resources/BOR/bor-featured.mp4"
          autoPlay
          muted
          loop
          playsInline
          className="absolute top-1/2 left-1/2 w-full h-full min-w-full min-h-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-85 filter brightness-105 contrast-110 pointer-events-none"
        />
        {/* Subtle Static Fallback Image Overlay */}
        <img
          src={heroBannerImg}
          alt="Burden of Revenge Ambient Background"
          className="absolute inset-0 w-full h-full object-cover opacity-15 -z-10"
        />
        
        {/* Enhanced Dark Neutral Overlays for Video Contrast */}
        <div className="absolute inset-0 bg-zinc-950/40 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/45 to-zinc-950/85 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/80 via-transparent to-zinc-950/80 pointer-events-none" />
      </div>

      {/* Hero Content Box */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 text-center my-auto flex flex-col items-center">
        {/* Featured Main Game Title Logo */}
        <div className="relative mx-auto max-w-2xl sm:max-w-3xl mb-4 group cursor-default">
          <div className="absolute -inset-8 bg-[#8d9e64]/25 rounded-full blur-3xl opacity-90 animate-pulse pointer-events-none" style={{ animationDuration: '4s' }} />
          
          <img
            src={MAIN_LOGO_URL}
            alt="Burden of Revenge Official Title Logo"
            referrerPolicy="no-referrer"
            className="relative z-10 w-full h-auto max-h-56 sm:max-h-72 lg:max-h-80 object-contain mx-auto drop-shadow-[0_20px_40px_rgba(0,0,0,0.95)] filter brightness-110 contrast-105 transition-transform duration-500 hover:scale-[1.02]"
          />
        </div>

        {/* High-Impact Cinematic Punchline */}
        <div className="mt-2 sm:mt-4 flex flex-col items-center max-w-2xl mx-auto">
          {/* Subtle Decorative Divider */}
          <div className="flex items-center justify-center gap-3 my-2 w-full">
            <span className="h-[1.5px] w-12 sm:w-20 bg-gradient-to-r from-transparent via-[#8d9e64] to-[#8d9e64]" />
            <span className="w-2 h-2 rotate-45 border border-[#a4b57a] bg-[#4e5b32] flex-shrink-0" />
            <span className="h-[1.5px] w-12 sm:w-20 bg-gradient-to-l from-transparent via-[#8d9e64] to-[#8d9e64]" />
          </div>

          <h2 className="text-base sm:text-xl md:text-2xl font-serif font-extrabold uppercase tracking-widest text-[#e2e8d0] drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] leading-relaxed">
            {lang === 'de' ? (
              <>
                EINE <span className="text-[#a4b57a] font-black drop-shadow-[0_0_10px_rgba(164,181,122,0.6)]">WELT</span> ZUM ENTDECKEN. EIN <span className="text-cyan-400 font-black drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]">HANDSCHUH</span> ZUM FÜHREN. EINE <span className="text-amber-400 font-black drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]">BÜRDE</span> ZUM TRAGEN.
              </>
            ) : (
              <>
                A <span className="text-[#a4b57a] font-black drop-shadow-[0_0_10px_rgba(164,181,122,0.6)]">WORLD</span> TO UNCOVER. A <span className="text-cyan-400 font-black drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]">GAUNTLET</span> TO WIELD. A <span className="text-amber-400 font-black drop-shadow-[0_0_10px_rgba(251,191,36,0.6)]">BURDEN</span> TO BEAR.
              </>
            )}
          </h2>

          {/* Short Sub-punchline - Matching font style */}
          <p className="mt-3 text-sm sm:text-base md:text-lg text-[#a4b57a] font-serif font-bold tracking-wider max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
            {lang === 'de' 
              ? 'Ein immersiver 3D-Action-Adventure-Rätsel-Platformer in einem atmosphärischen Naturepunk-Universum.'
              : 'An immersive 3D action-adventure puzzle platformer set in an atmospheric naturepunk universe.'}
          </p>
        </div>

        {/* Main CTA Buttons: Sleek & High-Impact */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md sm:max-w-none">
          <a
            href={GAME_METADATA.steamUrl}
            target="_blank"
            rel="noopener noreferrer"
            id="hero-steam-wishlist-cta"
            className="w-full sm:w-auto px-10 py-4 rounded-xl bg-gradient-to-r from-[#8d9e64] to-[#768a4c] hover:from-[#9eb072] hover:to-[#859b58] text-zinc-950 font-black text-sm sm:text-base tracking-wider uppercase transition-all shadow-[0_10px_30px_rgba(141,158,100,0.4)] hover:shadow-[0_15px_40px_rgba(141,158,100,0.6)] hover:scale-[1.05] active:scale-[0.98] flex items-center justify-center gap-3 border border-[#c1d297] ring-2 ring-[#8d9e64]/40 cursor-pointer"
          >
            <Gamepad2 className="w-5 h-5 fill-zinc-950" />
            <span>{lang === 'de' ? 'Auf Steam Wünschen' : 'Wishlist on Steam'}</span>
          </a>

          <button
            onClick={onOpenTrailer}
            id="hero-watch-trailer-btn"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-950/80 hover:bg-zinc-900/90 text-zinc-100 font-bold text-xs sm:text-sm tracking-wider uppercase border border-[#8d9e64]/50 hover:border-[#8d9e64] transition-all flex items-center justify-center gap-3 cursor-pointer group shadow-2xl backdrop-blur-md hover:scale-[1.03]"
          >
            <div className="w-7 h-7 rounded-full bg-[#8d9e64]/20 flex items-center justify-center text-[#8d9e64] group-hover:bg-[#8d9e64] group-hover:text-zinc-950 transition-all shadow-inner">
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            </div>
            <span>{lang === 'de' ? 'Trailer Ansehen' : 'Watch Trailer'}</span>
          </button>
        </div>
      </div>
    </section>
  );
};
