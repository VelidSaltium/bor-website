import React, { useEffect, useState } from 'react';
import { Menu, X, Globe, ExternalLink, Gamepad2 } from 'lucide-react';
import { Language } from '../types';
import { GAME_METADATA } from '../data/gameData';

type ViewMode = 'home' | 'lore' | 'blogs' | 'blog-post';
type HomeSection = 'hero' | 'usp' | 'timeline' | 'character' | 'gallery';
type LoreTab = 'world' | 'characters';

interface NavbarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  currentView: ViewMode;
  activeSection: HomeSection;
  onOpenTrailer: () => void;
  onNavigateHome?: () => void;
  onNavigateBlogs?: () => void;
  onNavigateLore: (tab?: LoreTab) => void;
  onNavigateSection: (section: HomeSection) => void;
}

const BADGE_SYMBOL_URL = '/assets/remote/badge-symbol.webp';
const MAIN_LOGO_URL = '/assets/remote/main-logo.webp';

export const Navbar: React.FC<NavbarProps> = ({
  lang,
  setLang,
  currentView,
  activeSection,
  onNavigateHome,
  onNavigateSection,
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  const toggleLanguage = () => {
    setLang(lang === 'de' ? 'en' : 'de');
  };

  const navLinks = [
    { type: 'section', key: 'hero', href: '#hero', labelEn: 'Home', labelDe: 'Home' },
    { type: 'section', key: 'usp', href: '#usp', labelEn: 'About', labelDe: '�ber das Spiel' },
    { type: 'section', key: 'timeline', href: '#timeline', labelEn: 'Universe / Lore', labelDe: 'Universum / Lore' },
    { type: 'section', key: 'character', href: '#character', labelEn: 'Finn Goldenhorn', labelDe: 'Hauptfigur' },
    { type: 'section', key: 'gallery', href: '#gallery', labelEn: 'Gallery', labelDe: 'Galerie' },
  ] as const;

  const socialLinks = [
    {
      name: 'Instagram',
      url: 'https://www.instagram.com/burdenofrevenge',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      name: 'Facebook',
      url: 'https://www.facebook.com/burdenofrevenge',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
    },
    {
      name: 'TikTok',
      url: 'https://www.tiktok.com/@burden_of_revenge',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.35 22a6.33 6.33 0 0 0 6.33-6.33V9.16a8.16 8.16 0 0 0 4.91 1.62V7.32a4.85 4.85 0 0 1-1-.63z" />
        </svg>
      ),
    },
    {
      name: 'Discord',
      url: 'https://discord.gg/zqPNdpFn7',
      icon: (
        <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
        </svg>
      ),
    },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: typeof navLinks[number],
  ) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);

    onNavigateSection(link.key as HomeSection);
  };

  const isLinkActive = (link: typeof navLinks[number]) => {

    return currentView === 'home' && activeSection === link.key;
  };

  return (
    <>
      <header
        id="main-navigation"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isMobileMenuOpen
            ? 'opacity-0 pointer-events-none lg:opacity-100 lg:pointer-events-auto'
            : isScrolled
              ? 'bg-zinc-950/95 backdrop-blur-md border-b border-[#8d9e64]/30 py-3 shadow-2xl'
              : 'bg-gradient-to-b from-zinc-950/90 via-zinc-950/50 to-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative z-50">
          <div className="flex items-center gap-6 lg:gap-8">
            <a
              href="#hero"
              id="nav-brand-link"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigateHome) onNavigateHome();
              }}
              className="flex items-center gap-3 group shrink-0"
            >
              <img
                src={BADGE_SYMBOL_URL}
                alt="Burden of Revenge Crest Symbol"
                referrerPolicy="no-referrer"
                className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-110 filter drop-shadow-[0_0_12px_rgba(141,158,100,0.6)]"
              />
            </a>

            <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`group text-[11px] lg:text-xs font-bold transition-colors py-1.5 relative font-serif uppercase tracking-wider ${
                      isActive
                        ? 'text-[#d3deb8] drop-shadow-[0_0_10px_rgba(141,158,100,0.7)]'
                        : 'text-zinc-300 hover:text-[#8d9e64]'
                    }`}
                  >
                    <span>{lang === 'de' ? link.labelDe : link.labelEn}</span>
                    <span
                      className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-[#8d9e64] via-[#a4b57a] to-[#8d9e64] rounded-full transition-all duration-300 ease-out ${
                        isActive
                          ? 'w-full shadow-[0_0_8px_rgba(141,158,100,0.9)]'
                          : 'w-0 group-hover:w-full opacity-80'
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1.5 mr-1 border-r border-zinc-800 pr-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={social.name}
                  className="p-2 rounded-lg bg-zinc-900/90 hover:bg-[#8d9e64] text-zinc-300 hover:text-zinc-950 border border-zinc-800 hover:border-[#8d9e64] transition-all shadow-sm hover:scale-110"
                >
                  {social.icon}
                </a>
              ))}
            </div>

            <button
              onClick={toggleLanguage}
              id="language-switcher-btn"
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-zinc-900/90 hover:bg-zinc-800 border border-zinc-700 hover:border-[#8d9e64]/50 text-xs font-semibold text-zinc-300 hover:text-[#8d9e64] transition-all cursor-pointer shadow-md"
              title={lang === 'de' ? 'Switch to English' : 'Auf Deutsch wechseln'}
            >
              <Globe className="w-3.5 h-3.5 text-[#8d9e64]" />
              <span className="font-mono">{lang === 'de' ? 'DE' : 'EN'}</span>
            </button>

            <a
              href={GAME_METADATA.steamUrl}
              target="_blank"
              rel="noopener noreferrer"
              id="nav-steam-wishlist-btn"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#8d9e64] hover:bg-[#7b8c54] text-zinc-950 font-black text-xs sm:text-sm tracking-wider uppercase transition-all shadow-lg shadow-[#8d9e64]/30 hover:scale-[1.03] active:scale-[0.98] border border-[#a4b57a]"
            >
              <Gamepad2 className="w-4 h-4 fill-zinc-950" />
              <span>{lang === 'de' ? 'Jetzt Wunschliste' : 'Wishlist now'}</span>
              <ExternalLink className="w-3.5 h-3.5 text-zinc-950/80" />
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1.5 rounded bg-zinc-900 border border-zinc-700 text-xs text-[#8d9e64] font-mono font-semibold"
            >
              {lang === 'de' ? 'DE' : 'EN'}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 text-zinc-300 hover:text-[#8d9e64] bg-zinc-900/90 rounded-lg border border-zinc-800"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-[120] h-dvh min-h-dvh w-screen overflow-y-auto bg-zinc-950 px-6 pt-6 pb-8">
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close menu"
            className="absolute top-6 right-6 z-[80] p-2.5 text-zinc-300 hover:text-[#8d9e64] bg-zinc-900/90 rounded-lg border border-zinc-800"
          >
            <X className="w-6 h-6" />
          </button>

          <div className="flex min-h-full flex-col">
            <div className="relative flex justify-center pt-10 pb-8">
              <img
                src={MAIN_LOGO_URL}
                alt="Burden of Revenge"
                className="mx-auto h-auto w-[70%] max-w-[320px] object-contain"
              />
            </div>

            <div className="mt-4 space-y-3">
              {navLinks.map((link) => {
                const isActive = isLinkActive(link);
                return (
                  <a
                    key={link.key}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link)}
                    className={`block text-base font-bold py-3 px-4 rounded-xl border transition-all font-serif uppercase tracking-wider flex items-center justify-between ${
                      isActive
                        ? 'text-[#d3deb8] bg-[#8d9e64]/20 border-[#8d9e64]/60 shadow-md'
                        : 'text-zinc-300 hover:text-[#8d9e64] border-zinc-800/80 bg-zinc-900/40'
                    }`}
                  >
                    <span>{lang === 'de' ? link.labelDe : link.labelEn}</span>
                    {isActive && <span className="w-2.5 h-2.5 rounded-full bg-[#8d9e64] shadow-[0_0_8px_#8d9e64]" />}
                  </a>
                );
              })}
            </div>

            <div className="mt-6">
              <button
                onClick={toggleLanguage}
                className="w-full rounded-xl border border-[#8d9e64]/40 bg-zinc-900 px-4 py-3 text-sm font-semibold tracking-[0.2em] text-[#d3deb8]"
              >
                {lang === 'de' ? 'DE' : 'EN'}
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-6 mt-6 border-t border-zinc-800/60">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-zinc-900 text-zinc-300 hover:text-[#8d9e64] border border-zinc-800 flex items-center gap-2 text-xs font-semibold"
                >
                  {social.icon}
                  <span>{social.name}</span>
                </a>
              ))}
            </div>

            <div className="mt-auto pt-8">
              <a
                href={GAME_METADATA.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 px-4 py-3.5 rounded-xl bg-[#8d9e64] hover:bg-[#7b8c54] text-zinc-950 font-black text-sm uppercase tracking-wider shadow-lg shadow-[#8d9e64]/30 border border-[#a4b57a]"
              >
                <Gamepad2 className="w-5 h-5 fill-zinc-950" />
                <span>{lang === 'de' ? 'Jetzt Wunschliste' : 'Wishlist now'}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
