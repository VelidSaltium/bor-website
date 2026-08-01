import React from 'react';
import { Gamepad2, ExternalLink, CheckCircle } from 'lucide-react';
import { Language } from '../types';
import { GAME_METADATA } from '../data/gameData';
const MAIN_LOGO_URL = "https://i.ibb.co/tp53k8xs/Library-Logo.png";

interface SteamWidgetProps {
  lang: Language;
}

export const SteamWidget: React.FC<SteamWidgetProps> = ({ lang }) => {
  return (
    <section id="steam" className="py-20 bg-zinc-950 border-t border-zinc-800/80 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Container */}
        <div className="bg-zinc-950/40 backdrop-blur-md border border-[#8d9e64]/30 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          {/* Background Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Steam Store Info */}
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-950/80 border border-[#8d9e64]/30 text-[#a4b57a] text-xs font-bold uppercase tracking-wider">
                <Gamepad2 className="w-3.5 h-3.5 text-[#8d9e64]" />
                <span>{lang === 'de' ? 'Offizielle Steam-Präsenz' : 'Official Steam Page'}</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#d3deb8] font-serif uppercase tracking-wide">
                {lang === 'de' ? 'Unterstütze uns auf Steam' : 'Support Burden of Revenge on Steam'}
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed">
                {lang === 'de'
                  ? 'Das Hinzufügen auf die Steam-Wunschliste ist die beste Möglichkeit, Saltium Games als unabhängiges Studio zu unterstützen. Du wirst sofort benachrichtigt, sobald Demos oder der Release anstehen!'
                  : 'Wishlisting on Steam directly boosts our visibility and ensures you are notified the moment playable playtests or releases launch! Help us bring Tempelheim to life.'}
              </p>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 pt-2">
                {GAME_METADATA.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-zinc-950 text-[#a4b57a] border border-zinc-800 text-xs font-mono"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Studio & Release Metadata */}
              <div className="pt-4 grid grid-cols-2 gap-4 border-t border-zinc-800/80 text-xs text-zinc-400">
                <div>
                  <span className="block text-zinc-500 uppercase tracking-wider text-[10px]">
                    {lang === 'de' ? 'Entwickler & Publisher' : 'Developer & Publisher'}
                  </span>
                  <span className="font-bold text-[#a4b57a]">{GAME_METADATA.developer}</span>
                </div>
                <div>
                  <span className="block text-zinc-500 uppercase tracking-wider text-[10px]">
                    {lang === 'de' ? 'Erscheinungsdatum' : 'Release Date'}
                  </span>
                  <span className="font-bold text-[#8d9e64]">
                    {lang === 'de' ? GAME_METADATA.releaseDateDe : GAME_METADATA.releaseDateEn}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: CTA Box */}
            <div className="lg:col-span-5 bg-zinc-950/40 backdrop-blur-md p-6 rounded-2xl border border-[#8d9e64]/30 flex flex-col items-center text-center space-y-4 shadow-xl">
              <div className="p-3 rounded-xl bg-zinc-900 border border-zinc-800">
                <img
                  src={MAIN_LOGO_URL}
                  alt="Burden of Revenge Main Logo"
                  referrerPolicy="no-referrer"
                  className="h-16 w-auto object-contain"
                />
              </div>

              <div>
                <h3 className="text-xl font-extrabold text-zinc-100 font-serif">
                  {lang === 'de' ? 'Jetzt Wunschliste hinzufügen' : 'Add to Wishlist Today'}
                </h3>
                <p className="text-xs text-[#a4b57a] font-mono mt-1">
                  {lang === 'de' ? 'App ID: 2780650 auf Steam' : 'Steam App ID: 2780650'}
                </p>
              </div>

              <a
                href={GAME_METADATA.steamUrl}
                target="_blank"
                rel="noopener noreferrer"
                id="steam-section-wishlist-cta"
                className="w-full py-4 rounded-xl bg-[#8d9e64] hover:bg-[#a4b57a] text-zinc-950 font-black text-sm tracking-wider uppercase transition-all shadow-lg shadow-[#8d9e64]/30 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 border border-[#a4b57a]"
              >
                <Gamepad2 className="w-5 h-5 fill-zinc-950" />
                <span>{lang === 'de' ? 'Jetzt Wunschliste' : 'Wishlist now'}</span>
                <ExternalLink className="w-4 h-4 text-zinc-950/80" />
              </a>

              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                <CheckCircle className="w-3.5 h-3.5 text-[#8d9e64]" />
                <span>{lang === 'de' ? 'Direkter Link zum Steam Store' : 'Direct Link to Steam Store'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
