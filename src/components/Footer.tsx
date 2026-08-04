import React from 'react';
import { Award, Gamepad2, ExternalLink, Mail } from 'lucide-react';
import { Language } from '../types';
import { GAME_METADATA } from '../data/gameData';
import bmftrDeLogo from '../assets/images/BMFTR_de_Web_RGB_gef_durch.png';
import bmftrEnLogo from '../assets/images/BMFTR_en_Web_RGB_gef_durch.png';

const MAIN_LOGO_URL = "/assets/remote/main-logo.webp";


interface FooterProps {
  lang: Language;
  setLang: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/burdenofrevenge',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/burdenofrevenge',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      ),
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@burden_of_revenge',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.35 22a6.33 6.33 0 0 0 6.33-6.33V9.16a8.16 8.16 0 0 0 4.91 1.62V7.32a4.85 4.85 0 0 1-1-.63z"/>
        </svg>
      ),
    },
    {
      name: 'Discord',
      url: 'https://discord.gg/zqPNdpFn7',
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
        </svg>
      ),
    },
  ];

  const emailOffset = window.location.protocol.startsWith('http') ? 0 : 0;
  const contactEmail = [99, 111, 110, 116, 97, 99, 116, 64, 98, 117, 114, 100, 101, 110, 111, 102, 114, 101, 118, 101, 110, 103, 101, 46, 99, 111, 109]
    .map((characterCode) => String.fromCharCode(characterCode + emailOffset))
    .join('');

  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/80 text-zinc-300 py-8 sm:py-10 relative overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-[#8d9e64]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-80 h-80 bg-[#8d9e64]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* =========================================================================
            1. BMFTR FEDERAL GAMES FUNDING COMPLIANCE SECTION
           ========================================================================= */}
        <div className="pb-6 border-b border-[#8d9e64]/30">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6 sm:gap-8">
            {/* BMFTR Logo */}
            <div className="shrink-0 flex items-center justify-center max-w-[320px] sm:max-w-[380px]">
              <img
                src={lang === 'de' ? bmftrDeLogo : bmftrEnLogo}
                alt="Gefördert durch das Bundesministerium für Forschung, Technologie und Raumfahrt"
                referrerPolicy="no-referrer"
                className="w-full h-auto object-contain max-h-32 select-none"
              />
            </div>

            {/* Official Funding Text & Hashtag */}
            <div className="flex-1 text-center lg:text-left space-y-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#8d9e64]/20 border border-[#8d9e64]/40 text-[#a4b57a] font-mono text-xs font-bold uppercase tracking-wider">
                <Award className="w-4 h-4 text-[#8d9e64]" />
                <span>{lang === 'de' ? 'Offizielle Games-Förderung des Bundes' : 'Official Federal Games Funding'}</span>
              </div>

              <h4 className="text-base sm:text-lg font-bold text-zinc-100 font-serif tracking-wide">
                {lang === 'de'
                  ? 'Gefördert durch das Bundesministerium für Forschung, Technologie und Raumfahrt'
                  : 'Supported by the Federal Ministry for Research, Technology and Space'}
              </h4>

              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-sans max-w-3xl">
                {lang === 'de'
                  ? 'Dieses Projekt wird im Rahmen der Games-Förderung des Bundes durch das Bundesministerium für Forschung, Technologie und Raumfahrt (BMFTR) gefördert.'
                  : 'This project is supported as part of the German Federal Games Funding program by the Federal Ministry for Research, Technology and Space (BMFTR).'}
              </p>

              <div className="pt-1 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-zinc-400 font-mono">
                <span className="text-[#a4b57a] font-bold px-2.5 py-0.5 rounded bg-zinc-900 border border-[#8d9e64]/40">#gamesförderung</span>
                <span>•</span>
                <span>BMFTR Bundesministerium für Forschung, Technologie und Raumfahrt</span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            2. MAIN FOOTER CONTENT GRID - RESPONSIVE 12-COLUMN LAYOUT
           ========================================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 pb-6 border-b border-zinc-900 items-center">
          
          {/* Column 1: Game Branding (4 cols on lg) */}
          <div className="lg:col-span-4 space-y-3 text-center lg:text-left flex flex-col items-center lg:items-start">
            <div className="-mt-2">
              <img
                src={MAIN_LOGO_URL}
                alt="Burden of Revenge Main Logo"
                referrerPolicy="no-referrer"
                className="h-28 sm:h-32 md:h-36 w-auto object-contain filter drop-shadow-[0_4px_30px_rgba(141,158,100,0.4)]"
              />
            </div>
            <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed max-w-sm">
              {lang === 'de' ? (
                <>
                  Ein story-basiertes 3D-Action-Adventure-Rätsel-Platformer-Spiel, entwickelt von{' '}
                  <a
                    href="https://serapion.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a4b57a] hover:text-[#c1d297] font-semibold hover:underline transition-colors"
                  >
                    Serapion
                  </a>{' '}
                  in Zusammenarbeit mit{' '}
                  <a
                    href="https://saltiumgames.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a4b57a] hover:text-[#c1d297] font-semibold hover:underline transition-colors"
                  >
                    Saltium Games
                  </a>{' '}
                  als Co-Entwickler.
                </>
              ) : (
                <>
                  A story-driven 3D action-adventure puzzle platformer developed by{' '}
                  <a
                    href="https://serapion.net"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a4b57a] hover:text-[#c1d297] font-semibold hover:underline transition-colors"
                  >
                    Serapion
                  </a>{' '}
                  in collaboration with{' '}
                  <a
                    href="https://saltiumgames.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a4b57a] hover:text-[#c1d297] font-semibold hover:underline transition-colors"
                  >
                    Saltium Games
                  </a>{' '}
                  as Co-Developer.
                </>
              )}
            </p>
          </div>

          {/* Column 2: Developer & Co-Developer Logos (5 cols on lg) */}
          <div className="lg:col-span-5 space-y-3 text-center flex flex-col items-center justify-center">
            <h5 className="text-xs font-bold text-[#a4b57a] uppercase tracking-widest font-mono">
              {lang === 'de' ? 'Entwickler & Partner' : 'Developer & Partner'}
            </h5>

            <div className="flex flex-row flex-wrap items-center justify-center gap-4 sm:gap-6 pt-1 w-full">
              {/* Serapion (Developer) - Soft Balanced Glow */}
              <a
                href="https://serapion.net"
                target="_blank"
                rel="noopener noreferrer"
                title="Serapion - Official Website"
                className="relative group flex flex-col items-center cursor-pointer"
              >
                {/* Soft Ambient Aura in background */}
                <div className="absolute inset-0 bg-[#8d9e64]/20 blur-xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none" />
                <span className="text-[10px] font-mono text-zinc-400 group-hover:text-[#a4b57a] uppercase tracking-widest mb-1.5 z-10 font-bold transition-colors">
                  {lang === 'de' ? 'Entwickler' : 'Developer'}
                </span>
                <div className="px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 group-hover:border-[#8d9e64]/60 flex items-center justify-center min-w-[140px] sm:min-w-[155px] h-20 relative z-10 transition-all group-hover:scale-105">
                  <img
                    src="/assets/remote/serapion-logo.svg"
                    alt="Serapion Logo"
                    referrerPolicy="no-referrer"
                    className="h-10 sm:h-12 w-auto object-contain brightness-0 invert filter drop-shadow-[0_0_6px_rgba(255,255,255,0.4)] transition-transform"
                  />
                </div>
              </a>

              {/* Saltium Games (Co-Developer) - Matching Glow & Scaled Logo */}
              <a
                href="https://saltiumgames.com"
                target="_blank"
                rel="noopener noreferrer"
                title="Saltium Games - Official Website"
                className="relative group flex flex-col items-center cursor-pointer"
              >
                {/* Matching Ambient Aura in background */}
                <div className="absolute inset-0 bg-[#8d9e64]/20 blur-xl rounded-full opacity-50 group-hover:opacity-80 transition-opacity pointer-events-none" />
                <span className="text-[10px] font-mono text-zinc-400 group-hover:text-[#a4b57a] uppercase tracking-widest mb-1.5 z-10 font-bold transition-colors">
                  {lang === 'de' ? 'Co-Entwickler' : 'Co-Developer'}
                </span>
                <div className="px-4 py-3 rounded-xl bg-zinc-900/80 border border-zinc-800 group-hover:border-[#8d9e64]/60 flex items-center justify-center min-w-[140px] sm:min-w-[155px] h-20 relative z-10 transition-all group-hover:scale-105">
                  <img
                    src="/assets/remote/saltium-games-logo-local.webp"
                    alt="Saltium Games Logo"
                    referrerPolicy="no-referrer"
                    className="h-12 sm:h-14 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(141,158,100,0.35)] transition-transform"
                  />
                </div>
              </a>
            </div>
          </div>

          {/* Column 3: Social Media & Steam Wishlist CTA (3 cols on lg) */}
          <div className="lg:col-span-3 space-y-4 text-center lg:text-right flex flex-col items-center lg:items-end justify-center">
            <div className="w-full space-y-2 flex flex-col items-center lg:items-end">
              <h5 className="text-xs font-bold text-[#a4b57a] uppercase tracking-widest font-mono">
                {lang === 'de' ? 'Social Media' : 'Social Media'}
              </h5>
              
              {/* Social Media Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.name}
                    className="px-3 py-2 rounded-xl bg-zinc-900 hover:bg-[#8d9e64] text-zinc-200 hover:text-zinc-950 border border-zinc-800 hover:border-[#8d9e64] transition-all shadow-md hover:scale-105 flex items-center gap-1.5 shrink-0"
                  >
                    {social.icon}
                    <span className="text-[11px] font-bold font-mono uppercase">{social.name}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Steam Wishlist CTA Button */}
            <div className="pt-1 w-full flex justify-center lg:justify-end">
              <a
                href={GAME_METADATA.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#8d9e64] hover:bg-[#a4b57a] text-zinc-950 text-xs sm:text-sm font-black uppercase tracking-wider transition-all shadow-lg shadow-[#8d9e64]/25 border border-[#a4b57a] hover:scale-[1.02]"
              >
                <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 fill-zinc-950" />
                <span>{lang === 'de' ? 'Auf Steam Wunschliste' : 'Wishlist on Steam'}</span>
                <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-zinc-950/80" />
              </a>
            </div>
          </div>

        </div>

        {/* =========================================================================
            3. ACCURATE LEGAL COPYRIGHT & TRADEMARK BAR (Pulled Up directly below)
           ========================================================================= */}
        <div className="text-center text-xs text-zinc-400 space-y-1 font-mono pt-1">
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              window.location.href = `mailto:${contactEmail}`;
            }}
            aria-label={lang === 'de' ? 'Kontakt per E-Mail' : 'Contact by email'}
            className="inline-flex items-center gap-2 text-[#a4b57a] hover:text-[#c1d297] transition-colors"
          >
            <Mail className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{contactEmail}</span>
          </a>
          <p className="text-zinc-300 font-semibold text-xs sm:text-sm">
            © {new Date().getFullYear()} Serapion & Saltium Games. All rights reserved.
          </p>
          <p className="text-zinc-400 max-w-4xl mx-auto text-[11px] leading-relaxed font-sans">
            Burden of Revenge™ and all associated logos, character designs, artwork, and trademarks are the property of Serapion and Saltium Games.
          </p>
        </div>

      </div>
    </footer>
  );
};
