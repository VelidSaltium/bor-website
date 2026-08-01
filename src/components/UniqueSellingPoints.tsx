import React from 'react';
import { Sparkles, Compass, Shield, Zap, Flame } from 'lucide-react';
import { Language } from '../types';

const CAMP_BG = "https://static.saltiumgames.com/resources/BOR/camp-bg.png";

interface UniqueSellingPointsProps {
  lang: Language;
}

export const UniqueSellingPoints: React.FC<UniqueSellingPointsProps> = ({ lang }) => {
  const uspList = [
    {
      id: 'naturepunk-world',
      number: '01',
      titleEn: 'A LIVING NATUREPUNK WORLD',
      titleDe: 'EINE LEBENDIGE NATUREPUNK-WELT',
      descEn: 'Handcrafted regions blend magical flora, ancient temples, Deerian ruins, and decaying magitech into a world built for discovery.',
      descDe: 'Handgefertigte Regionen verbinden magische Flora, uralte Tempel, imperiale Ruinen und zerfallende Magitech zu einer Welt erschaffen für Entdeckungen.',
      image: "https://static.saltiumgames.com/resources/BOR/exploration.png",
      badgeEn: 'EXPLORATION',
      badgeDe: 'ERKUNDUNG',
      arcOffset: 'lg:translate-x-0', // Arc position 1
      accentGlow: 'from-[#8d9e64]/20',
      icon: Compass,
    },
    {
      id: 'revenge-journey',
      number: '02',
      titleEn: 'A REVENGE JOURNEY WITH WEIGHT',
      titleDe: 'EINE RACHE-REISE MIT GEWICHT',
      descEn: "Finn's pursuit of vengeance carries him through ancient magic, fragile loyalties, and a path where every step comes with a cost.",
      descDe: 'Finns Rachefeldzug führt ihn durch uralte Magie, zerbrechliche Loyalitäten und einen Pfad, auf dem jeder Schritt seinen Preis hat.',
      image: "https://static.saltiumgames.com/resources/BOR/narrative.png",
      badgeEn: 'NARRATIVE',
      badgeDe: 'STORY',
      arcOffset: 'lg:translate-x-8 xl:translate-x-12', // Arc position 2 (curved out)
      accentGlow: 'from-amber-500/20',
      icon: Flame,
    },
    {
      id: 'gauntlet-gameplay',
      number: '03',
      titleEn: 'GAUNTLET-DRIVEN GAMEPLAY',
      titleDe: 'MAGITECH-HANDSCHUH GAMEPLAY',
      descEn: "Finn's father's Gauntlet channels elemental Everseed powers across movement, combat, exploration, and environmental puzzle-solving.",
      descDe: 'Der Handschuh von Finns Vater kanalisiert elementare Everseed-Kräfte für Fortbewegung, Kampf, Erkundung und Umwelt-Rätsel.',
      image: "https://static.saltiumgames.com/resources/BOR/magitech.png",
      badgeEn: 'GAUNTLET MAGIC',
      badgeDe: 'MAGITECH MAGIE',
      arcOffset: 'lg:translate-x-8 xl:translate-x-12', // Arc position 3 (curved out)
      accentGlow: 'from-emerald-500/20',
      icon: Zap,
    },
    {
      id: 'puzzle-encounters',
      number: '04',
      titleEn: 'PUZZLE-LAYERED ENCOUNTERS',
      titleDe: 'RÄTSEL-KOMBINIERTE BEGEGNUNGEN',
      descEn: 'Major encounters blend movement, timing, combat, environmental logic, and Gauntlet abilities beyond combat alone.',
      descDe: 'Bedeutende Kämpfe verbinden Bewegung, Timing, Kampf, Umweltlogik und Handschuh-Fähigkeiten weit über bloßen Kampf hinaus.',
      image: "https://static.saltiumgames.com/resources/BOR/boss.png",
      badgeEn: 'BOSS COMBAT & PUZZLES',
      badgeDe: 'BOSS-KÄMPFE & RÄTSEL',
      arcOffset: 'lg:translate-x-0', // Arc position 4
      accentGlow: 'from-cyan-500/20',
      icon: Shield,
    },
  ];

  return (
    <section id="usp" className="py-10 sm:py-14 bg-zinc-950 border-t border-[#8d9e64]/30 relative overflow-hidden select-none">
      
      {/* =========================================================================
          BACKGROUND ARTWORK: camp-bg.png & SUBTLE SUN FLARE SHIMMER EFFECT
          (Left side 90% visible, radially/horizontally fading down to 10% on right)
         ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        <img
          src={CAMP_BG}
          alt="Tempelheim Camp Background"
          referrerPolicy="no-referrer"
          className="absolute -left-[10%] top-0 w-[110%] h-full object-cover object-left opacity-90 filter brightness-105 contrast-105 [mask-image:radial-gradient(circle_at_25%_50%,rgba(0,0,0,0.95)_0%,rgba(0,0,0,0.7)_45%,rgba(0,0,0,0.1)_80%)]"
        />

        {/* =====================================================================
            ELEGANT ANIMATED GOD RAYS & SUNLIGHT BEAMS (50% Softened Intensity)
           ===================================================================== */}
        <div className="opacity-50 pointer-events-none">
          {/* Main Breathing Sun Core Glow */}
          <div 
            className="absolute left-[2%] sm:left-[8%] -top-24 w-[500px] sm:w-[700px] h-[500px] sm:h-[700px] rounded-full bg-radial from-amber-100/40 via-[#d3deb8]/20 to-transparent blur-3xl pointer-events-none animate-pulse" 
            style={{ animationDuration: '5s' }}
          />

          {/* Primary Animated Sunbeam God Rays (Smooth angled light beams) */}
          <div 
            className="absolute -left-16 -top-20 w-[850px] h-[500px] pointer-events-none origin-top-left animate-pulse"
            style={{ animationDuration: '6s' }}
          >
            {/* Light Beam 1 */}
            <div className="absolute top-0 left-12 w-[750px] h-[140px] bg-gradient-to-r from-amber-100/40 via-[#e2e8d0]/20 to-transparent transform -rotate-15 blur-md" />
            {/* Light Beam 2 */}
            <div className="absolute top-16 left-0 w-[680px] h-[200px] bg-gradient-to-r from-amber-200/35 via-[#c1d297]/18 to-transparent transform -rotate-25 blur-lg" />
            {/* Light Beam 3 */}
            <div className="absolute top-36 left-20 w-[800px] h-[160px] bg-gradient-to-r from-amber-50/30 via-[#d3deb8]/15 to-transparent transform -rotate-8 blur-xl" />
          </div>

          {/* Secondary Soft Shimmering Light Atmosphere */}
          <div 
            className="absolute -left-12 top-4 w-[550px] h-[550px] bg-gradient-to-tr from-amber-200/20 via-emerald-100/10 to-transparent rounded-full blur-3xl pointer-events-none animate-pulse" 
            style={{ animationDuration: '4s' }}
          />
        </div>

        {/* Dark Gradient Overlay for optimal legibility on the right side (placed over light flare) */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-zinc-950/60 to-zinc-950/95 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-transparent to-zinc-950/80 pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* =========================================================================
            LAYOUT: LEFT SIDE CLEARLY SHOWCASES CAMP ARTWORK, RIGHT SIDE HAS CURVED USP BLOCKS
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* LEFT COLUMN: Clean open view for the 90% visible Camp Background Artwork */}
          <div className="hidden lg:block lg:col-span-4 pointer-events-none" />

          {/* RIGHT COLUMN: Compact USP Blocks Shifted Right along a curved offset */}
          <div className="lg:col-span-8 relative">
            
            {/* The 4 USP Blocks with #121f1a background and flush left image with rightward fade */}
            <div className="space-y-4 sm:space-y-5 relative z-10">
              {uspList.map((usp) => {
                const title = lang === 'de' ? usp.titleDe : usp.titleEn;
                const desc = lang === 'de' ? usp.descDe : usp.descEn;
                const badge = lang === 'de' ? usp.badgeDe : usp.badgeEn;
                const IconComp = usp.icon;

                return (
                  <div
                    key={usp.id}
                    className={`transform transition-all duration-300 ${usp.arcOffset} group`}
                  >
                    {/* Panel Container with #121f1a fading to transparent from left to right, with left-fading border outline */}
                    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-[#121f1a] via-[#121f1a]/85 to-transparent shadow-[0_10px_30px_rgba(0,0,0,0.6)] transition-all duration-300 p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center backdrop-blur-md group-hover:shadow-[0_15px_35px_rgba(18,31,26,0.7)]">
                      
                      {/* Left-focused Border Outline fading smoothly towards the right */}
                      <div 
                        className="absolute inset-0 rounded-2xl border border-[#d3deb8]/80 pointer-events-none z-10 transition-colors duration-300 group-hover:border-[#8d9e64]" 
                        style={{ 
                          maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0) 80%)',
                          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0) 80%)'
                        }} 
                      />

                      {/* Left-Aligned Background Image Flush to Left Edge with Gentle Rightward Fade into #121f1a */}
                      <div className="absolute inset-y-0 left-0 w-full sm:w-1/2 md:w-5/12 h-full z-0 overflow-hidden pointer-events-none">
                        <img
                          src={usp.image}
                          alt={title}
                          className="w-full h-full object-cover object-left filter brightness-105 contrast-105 group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* Rightward Fade Gradient into #121f1a */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#121f1a]/60 to-[#121f1a]" />
                        <div className="absolute inset-0 bg-gradient-to-b from-[#121f1a]/30 via-transparent to-[#121f1a]/40" />
                      </div>

                      {/* Ambient Glow on Hover (60% less intense overlay) */}
                      <div className={`absolute inset-0 bg-gradient-to-r ${usp.accentGlow} to-transparent opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none`} />

                      {/* Right: Text Content offset to 30% from the left edge */}
                      <div className="relative z-10 flex-1 text-left sm:pl-[30%]">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#a4b57a]">
                            {badge}
                          </span>
                        </div>

                        <h3 className="text-sm sm:text-base md:text-lg font-extrabold text-[#e2e8d0] font-serif uppercase tracking-wider group-hover:text-[#8d9e64] transition-colors drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
                          {title}
                        </h3>

                        {/* Divider Line */}
                        <div className="w-12 h-[1.5px] bg-gradient-to-r from-[#8d9e64] to-transparent my-1.5" />

                        <p className="text-xs sm:text-sm text-zinc-200 font-sans leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)] max-w-xl">
                          {desc}
                        </p>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

