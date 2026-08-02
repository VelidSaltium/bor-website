import React from 'react';
import { Language } from '../types';

interface LoreTimelineProps {
  lang: Language;
  onExploreLoreArchive: () => void;
}

/* =========================================================================
   IMAGE ASSETS & PLACEHOLDERS
   ========================================================================= */
export const LORE_IMAGES = {
  // Section Background Image
  sectionBg: "/assets/remote/lore-section-bg.webp",

  // Primary Composite Lore Artwork Image
  loreMain: "/assets/remote/lore-main.webp",
};

const ENABLE_HOME_LORE_CTA = false;

export const LoreTimeline: React.FC<LoreTimelineProps> = ({ lang, onExploreLoreArchive }) => {
  // Conflict Echoes Data
  const echoes = [
    {
      num: '01',
      titleEn: 'THE BLOOMFORGE WAR',
      titleDe: 'DER BLOOMFORGE-KRIEG',
      descEn: 'An ancient war that reshaped Tempelheim and left its magic scarred.',
      descDe: 'Ein uralter Krieg, der Tempelheim neu geformt und seine Magie gezeichnet zurückgelassen hat.',
    },
    {
      num: '02',
      titleEn: 'ARCANE SCARS',
      titleDe: 'ARKANE NARBEN',
      descEn: 'A world forever transformed by Everseed magic and the struggle for survival.',
      descDe: 'Eine Welt, die durch Everseed-Magie und den Kampf ums Überleben für immer verändert wurde.',
    },
    {
      num: '03',
      titleEn: 'THE SEVERING',
      titleDe: 'DIE TRENNUNG',
      descEn: 'A desperate magical ritual that created the massive Rose Wall and reshaped the world.',
      descDe: 'Ein verzweifeltes magisches Ritual, das die gewaltige Rosenmauer schuf und die Welt neu ordnete.',
    },
    {
      num: '04',
      titleEn: 'HIDDEN ALLIES',
      titleDe: 'VERBORGENE VERBÜNDETE',
      descEn: 'Unlikely bonds formed in secret, carrying the hope of restoring balance.',
      descDe: 'Unwahrscheinliche Bündnisse im Verborgenen, die die Hoffnung auf Wiederherstellung tragen.',
    },
    {
      num: '05',
      titleEn: 'A NEW THREAT',
      titleDe: 'EINE NEUE BEDROHUNG',
      descEn: 'A rising hunger for Everseed power threatens to reopen old wounds.',
      descDe: 'Ein wachsender Hunger nach Everseed-Macht droht alte Wunden wieder aufzureißen.',
    },
  ];

  // Rich array of pre-calculated floating particles for magical ambience
  const particles = Array.from({ length: 42 }, (_, i) => {
    const colors = ['#8d9e64', '#d3deb8', '#e2f0c2', '#a855f7', '#7ea668', '#bbf7d0'];
    const lefts = [
      '5%', '8%', '12%', '15%', '19%', '23%', '27%', '31%', '35%', '39%',
      '42%', '46%', '50%', '54%', '58%', '62%', '65%', '69%', '73%', '77%',
      '81%', '85%', '89%', '92%', '95%', '10%', '20%', '30%', '40%', '50%',
      '60%', '70%', '80%', '90%', '14%', '28%', '44%', '56%', '72%', '86%', '17%', '83%'
    ];
    const tops = [
      '15%', '25%', '35%', '45%', '55%', '65%', '75%', '85%', '20%', '40%',
      '60%', '80%', '10%', '30%', '50%', '70%', '90%', '18%', '38%', '58%',
      '78%', '22%', '42%', '62%', '82%', '72%', '12%', '52%', '82%', '32%',
      '68%', '28%', '48%', '88%', '64%', '24%', '74%', '34%', '84%', '14%', '46%', '76%'
    ];
    return {
      id: i + 1,
      left: lefts[i % lefts.length],
      top: tops[i % tops.length],
      size: (i % 4) + 2, // 2px to 5px
      delay: `${((i * 0.35) % 4.5).toFixed(1)}s`,
      duration: `${4 + ((i * 0.7) % 4)}s`,
      color: colors[i % colors.length],
      sway: (i % 2 === 0 ? 1 : -1) * (10 + (i % 15)),
    };
  });

  return (
    <section id="timeline" className="py-20 bg-zinc-950 relative overflow-hidden border-t border-[#8d9e64]/30 text-zinc-100">
      {/* Custom Keyframes for Ambient Floating Particles */}
      <style>{`
        @keyframes floatLoreParticle {
          0% {
            transform: translateY(0px) translateX(0px);
            opacity: 0;
          }
          25% {
            opacity: 0.8;
          }
          75% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-85px) translateX(20px);
            opacity: 0;
          }
        }
      `}</style>

      {/* Background Image with Ambient Vignette & Fades */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none">
        <img
          src={LORE_IMAGES.sectionBg}
          alt="Tempelheim Environment Ambient Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-top filter brightness-100 contrast-105"
        />

        {/* 50% Opacity Dark Overlay over Section Background */}
        <div className="absolute inset-0 bg-zinc-950/50 pointer-events-none" />

        {/* Backlight Radial Glow */}
        <div className="absolute inset-0 bg-gradient-radial from-[#8d9e64]/20 via-transparent to-transparent blur-3xl pointer-events-none" />

        {/* Dense Ambient Floating Particles Layer (Behind lore artwork & content) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full pointer-events-none"
              style={{
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: p.color,
                boxShadow: `0 0 10px ${p.color}, 0 0 4px ${p.color}`,
                animation: `floatLoreParticle ${p.duration} infinite ease-in-out`,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>

        {/* Gentle Top & Bottom Edge Gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/70 via-transparent to-zinc-950/80 pointer-events-none" />
      </div>

      {/* Main Content Container (z-20 so all text elements render in front of background & particles) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* =========================================================================
            1. SECTION HEADER
           ========================================================================= */}
        <div className="text-center mb-6 sm:mb-8 relative z-30">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-0.5 w-12 bg-gradient-to-r from-transparent to-[#8d9e64]"></span>
            <span className="text-[#8d9e64] font-mono text-xs font-bold uppercase tracking-widest drop-shadow-[0_2px_4px_rgba(0,0,0,0.95)]">
              {lang === 'de' ? 'LORE & WELTGESCHICHTE' : 'LORE & WORLD HISTORY'}
            </span>
            <span className="h-0.5 w-12 bg-gradient-to-l from-transparent to-[#8d9e64]"></span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#d3deb8] font-serif uppercase tracking-wider drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            {lang === 'de' ? 'DAS UNIVERSUM VON TEMPELHEIM' : 'THE UNIVERSE OF TEMPELHEIM'}
          </h2>
          <div className="text-lg sm:text-xl font-bold text-[#a4b57a] font-serif italic tracking-wider mt-2 drop-shadow-[0_3px_10px_rgba(0,0,0,0.95)]">
            {lang === 'de'
              ? '„Eine Welt, in der die Magie sich erinnert und die Geschichte nicht ruhen will.“'
              : '“A world where magic remembers, and history refuses to stay buried.”'}
          </div>
        </div>

        {/* =========================================================================
            2. FEATURED LORE ARTWORK (2x Larger Image, Shifted 10% upwards)
           ========================================================================= */}
        <div className="relative max-w-6xl mx-auto select-none pointer-events-none flex justify-center items-center z-10 -translate-y-[10%]">
          <img
            src={LORE_IMAGES.loreMain}
            alt="Tempelheim Universe Lore & Characters Artwork"
            referrerPolicy="no-referrer"
            className="w-full max-w-4xl sm:max-w-5xl lg:max-w-6xl h-auto max-h-[650px] sm:max-h-[750px] object-contain filter brightness-[0.95] contrast-[1.1] saturate-[1.05] drop-shadow-[0_20px_45px_rgba(0,0,0,0.95)]"
          />
        </div>

        {/* =========================================================================
            3. PARCHMENT LORE BANNER / SHRINE SECTION
               Shifted 10% down relative to Lore Artwork
           ========================================================================= */}
        <div className="relative w-screen left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] z-20 -mt-[120px] sm:-mt-[200px] md:-mt-[250px] lg:-mt-[280px] mb-6 sm:mb-8 select-none">
          <div className="w-full bg-[#1c1a16]/85 backdrop-blur-md border-y border-[#8d9e64]/40 py-6 sm:py-8 px-4 sm:px-8 shadow-[0_25px_60px_rgba(0,0,0,0.85)] relative overflow-hidden">
            
            {/* Texture Overlay: Parchment Grain & Subtle Ambient Glow */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8d9e64]/10 via-transparent to-transparent pointer-events-none" />
            {/* Subtle Textured Grid/Lines Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8d9e6405_1px,transparent_1px),linear-gradient(to_bottom,#8d9e6405_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,14,12,0.5),transparent_12%,transparent_88%,rgba(15,14,12,0.5))] pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-3 items-start text-center relative z-10">
              
              {/* Column 1: THE DEERIAN EMPIRE */}
              <div className="flex flex-col items-center p-2 rounded-xl hover:bg-zinc-900/20 transition-colors h-full">
                {/* Fixed Height Title Wrapper for Exact Horizontal Alignment */}
                <div className="h-8 sm:h-10 flex items-center justify-center">
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#e2e8d0] font-serif uppercase tracking-wider drop-shadow">
                    {lang === 'de' ? 'DAS DEERIANISCHE REICH' : 'THE DEERIAN EMPIRE'}
                  </h3>
                </div>
                {/* Green Ornamental Divider Line with Diamond Center */}
                <div className="flex items-center justify-center my-1.5 w-full">
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-r from-transparent via-[#768a4c] to-[#768a4c]"></span>
                  <span className="w-2 h-2 rotate-45 border border-[#a4b57a] bg-[#4e5b32] mx-1 flex-shrink-0"></span>
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-l from-transparent via-[#768a4c] to-[#768a4c]"></span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed max-w-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                  {lang === 'de'
                    ? 'Eine Zivilisation aus Ordnung, Fortschritt und Magitech, erbaut auf Ehrgeiz, Disziplin und Kontrolle.'
                    : 'A civilization of order, progress, and magitech, built on ambition, discipline, and control.'}
                </p>
              </div>

              {/* Column 2: THE SYLVANITES */}
              <div className="flex flex-col items-center p-2 rounded-xl hover:bg-zinc-900/20 transition-colors h-full">
                {/* Fixed Height Title Wrapper for Exact Horizontal Alignment */}
                <div className="h-8 sm:h-10 flex items-center justify-center">
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#e2e8d0] font-serif uppercase tracking-wider drop-shadow">
                    {lang === 'de' ? 'DIE SYLVANITEN' : 'THE SYLVANITES'}
                  </h3>
                </div>
                {/* Green Ornamental Divider Line with Diamond Center */}
                <div className="flex items-center justify-center my-1.5 w-full">
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-r from-transparent via-[#768a4c] to-[#768a4c]"></span>
                  <span className="w-2 h-2 rotate-45 border border-[#a4b57a] bg-[#4e5b32] mx-1 flex-shrink-0"></span>
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-l from-transparent via-[#768a4c] to-[#768a4c]"></span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed max-w-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                  {lang === 'de'
                    ? 'Hüter und Ausgestoßene, gebunden an Tempelheims lebendige Magie, Erinnerung und Überleben.'
                    : "Guardians and outcasts bound to Tempelheim's living magic, memory, and survival."}
                </p>
              </div>

              {/* Column 3: CENTRAL GLOWING SHRINE WITH ANIMATED PULSE */}
              <div className="flex flex-col items-center justify-center my-1 md:my-0 h-full">
                <div className="relative w-28 sm:w-32 h-28 sm:h-32 flex items-center justify-center">
                  {/* Ambient Pulsing Aura behind Shrine */}
                  <div className="absolute inset-1 bg-cyan-400/25 rounded-full blur-xl animate-pulse pointer-events-none" />
                  <div className="absolute inset-3 bg-[#8d9e64]/20 rounded-full blur-lg animate-ping pointer-events-none" style={{ animationDuration: '4s' }} />
                  
                  {/* Shrine Image */}
                  <img
                    src="/assets/remote/shrine.webp"
                    alt="Tempelheim Sacred Shrine"
                    referrerPolicy="no-referrer"
                    className="max-h-24 sm:max-h-28 w-auto object-contain relative z-10 filter drop-shadow-[0_0_18px_rgba(6,182,212,0.6)] hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Column 4: EVERSEEDS */}
              <div className="flex flex-col items-center p-2 rounded-xl hover:bg-zinc-900/20 transition-colors h-full">
                {/* Fixed Height Title Wrapper for Exact Horizontal Alignment */}
                <div className="h-8 sm:h-10 flex items-center justify-center">
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#e2e8d0] font-serif uppercase tracking-wider drop-shadow">
                    {lang === 'de' ? 'EVERSEEDS' : 'EVERSEEDS'}
                  </h3>
                </div>
                {/* Green Ornamental Divider Line with Diamond Center */}
                <div className="flex items-center justify-center my-1.5 w-full">
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-r from-transparent via-[#768a4c] to-[#768a4c]"></span>
                  <span className="w-2 h-2 rotate-45 border border-[#a4b57a] bg-[#4e5b32] mx-1 flex-shrink-0"></span>
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-l from-transparent via-[#768a4c] to-[#768a4c]"></span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed max-w-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                  {lang === 'de'
                    ? 'Uralte Magiequellen, die Regionen, Kreaturen, Wetter und das Gleichgewicht von Tempelheim formen.'
                    : 'Ancient sources of magic that shape regions, creatures, weather, and the balance of Tempelheim.'}
                </p>
              </div>

              {/* Column 5: THE ROSE WALL */}
              <div className="flex flex-col items-center p-2 rounded-xl hover:bg-zinc-900/20 transition-colors h-full">
                {/* Fixed Height Title Wrapper for Exact Horizontal Alignment */}
                <div className="h-8 sm:h-10 flex items-center justify-center">
                  <h3 className="text-xs sm:text-sm md:text-base font-bold text-[#e2e8d0] font-serif uppercase tracking-wider drop-shadow">
                    {lang === 'de' ? 'DIE ROSENMAUER' : 'THE ROSE WALL'}
                  </h3>
                </div>
                {/* Green Ornamental Divider Line with Diamond Center */}
                <div className="flex items-center justify-center my-1.5 w-full">
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-r from-transparent via-[#768a4c] to-[#768a4c]"></span>
                  <span className="w-2 h-2 rotate-45 border border-[#a4b57a] bg-[#4e5b32] mx-1 flex-shrink-0"></span>
                  <span className="h-[1.5px] w-10 sm:w-14 bg-gradient-to-l from-transparent via-[#768a4c] to-[#768a4c]"></span>
                </div>
                <p className="text-xs text-zinc-300 font-sans leading-relaxed max-w-xs drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]">
                  {lang === 'de'
                    ? 'Eine lebendige Barriere, die Tempelheim versiegelte, das Verbliebene schützte und die Welt zerbrochen zurückließ.'
                    : 'A living barrier that sealed Tempelheim away, protecting what remained while leaving the world broken.'}
                </p>
              </div>

            </div>
          </div>
        </div>

        {/* Description Paragraph Box - Positioned with identical top and bottom margins */}
        <div className="max-w-3xl mx-auto my-6 sm:my-8 p-5 sm:p-7 rounded-2xl bg-zinc-950/70 backdrop-blur-md border border-[#8d9e64]/40 shadow-[0_16px_48px_rgba(0,0,0,0.7)] text-zinc-100 text-xs sm:text-sm md:text-base leading-relaxed text-center relative z-20 overflow-hidden group">
          <div className="absolute -left-12 -top-12 w-28 h-28 bg-[#8d9e64]/15 rounded-full blur-2xl pointer-events-none" />
          <span className="relative z-10 font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            {lang === 'de'
              ? 'Tempelheim ist eine verbotene Naturepunk-Grenze, geprägt von lebendiger Magie, alten Wunden und den Überresten eines Konflikts, den nur wenige verstehen. Im Herzen liegt ein zerbrechliches Gleichgewicht zwischen Zivilisation, Natur, Erinnerung und Macht.'
              : 'Tempelheim is a forbidden naturepunk frontier shaped by living magic, ancient wounds, and the remains of a conflict few still understand. At its heart lies a fragile balance between civilization, nature, memory, and power.'}
          </span>
        </div>

        {/* =========================================================================
            4. BOTTOM SECTION: ECHOES OF AN OLD CONFLICT (Connected Timeline Design)
           ========================================================================= */}
        <div className="pt-6 sm:pt-8 border-t border-[#8d9e64]/30 text-center relative">
          
          {/* Subheading Header */}
          <div className="inline-flex items-center gap-3 mb-10 justify-center">
            <span className="h-0.5 w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#8d9e64]"></span>
            <h3 className="text-xl sm:text-2xl font-bold font-serif uppercase tracking-widest text-[#d3deb8] drop-shadow-[0_3px_8px_rgba(0,0,0,0.95)]">
              {lang === 'de' ? 'ECHOS EINES ALTEN KONFLIKTS' : 'ECHOES OF AN OLD CONFLICT'}
            </h3>
            <span className="h-0.5 w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#8d9e64]"></span>
          </div>

          {/* Connected Timeline Wrapper */}
          <div className="relative max-w-6xl mx-auto">
            {/* Horizontal connecting spine line for Desktop (lg screens) */}
            <div className="hidden lg:block absolute top-[20px] left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-[#8d9e64]/30 via-[#8d9e64] to-[#8d9e64]/30 z-0 shadow-[0_0_10px_rgba(141,158,100,0.6)]" />

            {/* Vertical connecting spine line for Mobile/Tablet (< lg screens) */}
            <div className="lg:hidden absolute left-[20px] sm:left-[24px] top-6 bottom-6 w-0.5 bg-gradient-to-b from-[#8d9e64]/30 via-[#8d9e64] to-[#8d9e64]/30 z-0 shadow-[0_0_10px_rgba(141,158,100,0.6)]" />

            {/* 5 Column Grid connected by the Timeline Spine */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-4 text-center relative z-10">
              {echoes.map((echo) => (
                <div
                  key={echo.num}
                  className="relative flex flex-col items-center pl-12 sm:pl-14 lg:pl-0 group"
                >
                  {/* Timeline Node Badge (Sits on the connecting spine line) */}
                  <div className="absolute left-0 lg:left-auto top-0 lg:relative lg:top-0 w-10 h-10 rounded-full bg-[#121f1a] border-2 border-[#8d9e64] text-[#d3deb8] font-mono text-xs font-bold flex items-center justify-center shadow-[0_0_15px_rgba(141,158,100,0.5)] group-hover:scale-110 group-hover:bg-[#8d9e64] group-hover:text-zinc-950 transition-all duration-300 z-10 shrink-0">
                    {echo.num}
                  </div>

                  {/* Vertical connecting stem linking the node badge to the card on desktop */}
                  <div className="hidden lg:block w-0.5 h-3 bg-gradient-to-b from-[#8d9e64] to-transparent my-1" />

                  {/* Card Content Box */}
                  <div className="w-full p-4 sm:p-5 rounded-xl bg-[#121f1a]/80 backdrop-blur-md border border-[#8d9e64]/30 hover:border-[#8d9e64] hover:bg-[#121f1a] transition-all duration-300 shadow-[0_10px_25px_rgba(0,0,0,0.6)] hover:shadow-[0_15px_30px_rgba(18,31,26,0.9)] flex flex-col justify-between h-full group-hover:-translate-y-1 text-center">
                    <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#8d9e64]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-extrabold text-[#a4b57a] font-serif uppercase tracking-wider mb-2 group-hover:text-[#d3deb8] transition-colors">
                        {lang === 'de' ? echo.titleDe : echo.titleEn}
                      </h4>
                      <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                        {lang === 'de' ? echo.descDe : echo.descEn}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {ENABLE_HOME_LORE_CTA && (
          <div className="mt-12 flex justify-center relative z-30">
            <button
              onClick={onExploreLoreArchive}
              className="inline-flex items-center gap-2 rounded-full border border-[#8d9e64]/45 bg-zinc-950/80 px-6 py-3 text-xs sm:text-sm font-black uppercase tracking-[0.18em] text-[#d3deb8] shadow-lg shadow-[#8d9e64]/10 hover:bg-[#8d9e64]/10 hover:border-[#8d9e64] transition-all cursor-pointer"
            >
              <span>{lang === 'de' ? 'Mehr Lore entdecken' : 'Explore More Lore'}</span>
            </button>
          </div>
        )}

      </div>
    </section>
  );
};

