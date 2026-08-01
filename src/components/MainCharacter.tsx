import React from 'react';
import { Language } from '../types';

const FINN_CARD_URL = "https://i.ibb.co/Kj1YCpG4/finn-card.png";
const CHARACTER_SECTION_BG = "https://i.ibb.co/ycVtrrDq/hero-bg-1.png";

interface MainCharacterProps {
  lang: Language;
}

export const MainCharacter: React.FC<MainCharacterProps> = ({ lang }) => {
  const cards = [
    {
      titleEn: "WHO HE IS",
      titleDe: "WER ER IST",
      textEn: "Finn Goldenhorn is the young heir to House Goldenhorn and son of Leopold, the respected Border Protector of Ivy Town. Raised on duty, honor, and stories of the Sylvanite threat, he sets out into Tempelheim with vengeance as his only option.",
      textDe: "Finn Goldenhorn ist der junge Erbe des Hauses Goldenhorn und Sohn von Leopold, dem angesehenen Grenzschützer von Ivy Town. Aufgewachsen mit Pflicht, Ehre und Geschichten über die Sylvaniten-Bedrohung, bricht er nach Tempelheim auf – Rache als seine einzige Option.",
    },
    {
      titleEn: "WHAT DRIVES HIM",
      titleDe: "WAS IHN ANTREIBT",
      textEn: "Finn's journey begins with grief. Armed with his father's Gauntlet and guided by a need for revenge, he pushes deeper into a forbidden world filled with danger, ancient magic, and forces he does not yet understand.",
      textDe: "Finns Reise beginnt mit Trauer. Bewaffnet mit dem Handschuh seines Vaters und getrieben von Rache, dringt er tiefer in eine verbotene Welt voller Gefahren, alter Magie und Kräften ein, die er noch nicht versteht.",
    },
    {
      titleEn: "CHARACTER ARC",
      titleDe: "CHARAKTERENTWICKLUNG",
      textEn: "Finn's story is a transformation from anger to responsibility. As the journey tests his beliefs, loyalty, and sense of justice, he must carry the growing burden of the path he follows.",
      textDe: "Finns Geschichte ist eine Verwandlung von Wut zu Verantwortung. Während die Reise seine Überzeugungen, Loyalität und Gerechtigkeit auf die Probe stellt, muss er die wachsende Last seines Weges tragen.",
    },
    {
      titleEn: "GAMEPLAY ROLE",
      titleDe: "GAMEPLAY-ROLLE",
      textEn: "Finn is the player's connection to the core systems: traversal, combat, puzzle-solving, Everseed Echo, and elemental Gauntlet powers. Each new ability expands how he moves through Tempelheim and interacts with its world.",
      textDe: "Finn ist die Verbindung des Spielers zu den Kernsystemen: Fortbewegung, Kampf, Rätsellösen, Everseed Echo und den Handschuh-Kräften. Jede neue Fähigkeit erweitert seine Bewegung und Interaktion in Tempelheim.",
    },
    {
      titleEn: "VISUAL IDENTITY",
      titleDe: "VISUELLE IDENTITÄT",
      textEn: "Finn combines a strong heroic silhouette with Deerian traits, frontier clothing, House Goldenhorn details, a blue scarf, staff, and Leopold's glowing magitech Gauntlet.",
      textDe: "Finn vereint eine heroische Silhouette mit Hirsch-Merkmalen, Grenzer-Kleidung, Wappen-Details des Hauses Goldenhorn, einem blauen Schal, Stab und Leopolds leuchtendem Magitech-Handschuh.",
    },
  ];

  return (
    <section id="character" className="py-20 bg-zinc-950 relative overflow-hidden border-t border-[#8d9e64]/30">
      {/* Background Image with Lighter Overlays for Better Background Visibility */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={CHARACTER_SECTION_BG}
          alt="Tempelheim Environment Ambient Background"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-60 filter brightness-95 contrast-105"
        />
        {/* Soft Responsive Edge Fades */}
        <div className="absolute inset-0 bg-gradient-to-r from-zinc-950 via-zinc-950/20 to-zinc-950 pointer-events-none" />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950 pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="h-0.5 w-12 bg-gradient-to-r from-transparent to-[#8d9e64]/80"></span>
            <span className="text-[#8d9e64] font-mono text-xs font-bold uppercase tracking-widest">
              {lang === 'de' ? 'HAUPTPROTAGONIST' : 'HERO OF TEMPELHEIM'}
            </span>
            <span className="h-0.5 w-12 bg-gradient-to-l from-transparent to-[#8d9e64]/80"></span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#d3deb8] font-serif uppercase tracking-wider drop-shadow-md">
            {lang === 'de' ? 'HAUPTCHARAKTER' : 'MAIN CHARACTER'}
          </h2>
          <div className="text-xl sm:text-2xl font-bold text-[#8d9e64] font-serif tracking-widest mt-1">
            FINN GOLDENHORN
          </div>
        </div>

        {/* Main Content Grid (Left: Finn Card without outline, Right: Centered Info Cards) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Featured Character Showcase (No border/outline, non-selectable, non-interactive, nicely sized) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="max-w-[390px] sm:max-w-[420px] w-full select-none pointer-events-none drop-shadow-[0_15px_30px_rgba(0,0,0,0.85)]">
              <img
                src={FINN_CARD_URL}
                alt="Finn Goldenhorn Main Character Card"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain select-none pointer-events-none"
              />
            </div>
          </div>

          {/* Right Column: Information Cards */}
          <div className="lg:col-span-7 space-y-3.5">
            {cards.map((card, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-xl bg-zinc-950/40 backdrop-blur-md border border-[#8d9e64]/30 hover:border-[#8d9e64]/80 hover:bg-zinc-950/60 transition-all duration-300 shadow-xl relative group overflow-hidden"
              >
                {/* Brand Accent Indicator */}
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-[#8d9e64] to-[#62723d] opacity-80 group-hover:opacity-100 transition-opacity" />

                <h3 className="text-xs sm:text-sm font-bold text-[#a4b57a] font-mono uppercase tracking-widest mb-1 flex items-center justify-between">
                  <span>{lang === 'de' ? card.titleDe : card.titleEn}</span>
                  <span className="text-[#8d9e64]/60 text-xs">0{idx + 1}</span>
                </h3>

                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                  {lang === 'de' ? card.textDe : card.textEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
