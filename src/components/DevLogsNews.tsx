import React from 'react';
import { Newspaper, Calendar, Clock, ChevronRight, ArrowRight } from 'lucide-react';
import { Language } from '../types';
import { DEVLOGS } from '../data/gameData';

interface DevLogsNewsProps {
  lang: Language;
  onSelectDevlog?: (id: string) => void;
  onViewAllDevlogs?: () => void;
}

export const DevLogsNews: React.FC<DevLogsNewsProps> = ({ lang, onSelectDevlog, onViewAllDevlogs }) => {
  // Take top 3 latest devlogs for homepage preview
  const latestDevlogs = DEVLOGS.slice(0, 3);

  const handleCardClick = (id: string) => {
    if (onSelectDevlog) {
      onSelectDevlog(id);
    } else {
      window.location.hash = `#devlog/${id}`;
    }
  };

  const handleViewAllClick = () => {
    if (onViewAllDevlogs) {
      onViewAllDevlogs();
    } else {
      window.location.hash = '#devlogs';
    }
  };

  return (
    <section id="news" className="py-20 bg-zinc-950 border-t border-[#8d9e64]/30 relative overflow-hidden">
      {/* Background Accent Glows */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-[#8d9e64]/40 text-[#a4b57a] text-xs font-bold uppercase tracking-wider mb-3 shadow-lg shadow-[#8d9e64]/20">
            <Newspaper className="w-3.5 h-3.5 text-[#8d9e64]" />
            <span>{lang === 'de' ? 'Entwickler-Tagebuch & News' : 'Devlogs & Studio Updates'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] via-[#a4b57a] to-[#8d9e64] font-serif uppercase tracking-wide">
            {lang === 'de' ? 'Aktuelle Devlogs' : 'Latest Devlogs'}
          </h2>
          <p className="mt-4 text-zinc-300 text-sm sm:text-base">
            {lang === 'de'
              ? 'Erfahre mehr über den Entwicklungsprozess von Saltium Games und blicke hinter die Kulissen von Unreal Engine 5.'
              : 'Follow Saltium Games\' development journey, tech deep-dives, and narrative revelations.'}
          </p>
        </div>

        {/* Devlogs Preview Grid (3 Items) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {latestDevlogs.map((log) => (
            <div
              key={log.id}
              onClick={() => handleCardClick(log.id)}
              className="bg-[#121f1a]/60 backdrop-blur-md border border-[#8d9e64]/30 hover:border-[#8d9e64]/80 rounded-2xl p-6 transition-all duration-300 hover:bg-[#121f1a]/90 hover:shadow-xl hover:shadow-[#8d9e64]/20 cursor-pointer flex flex-col justify-between group transform hover:-translate-y-1"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                  <span className="px-2.5 py-0.5 rounded bg-zinc-900 text-[#a4b57a] font-mono text-[10px] uppercase font-bold border border-[#8d9e64]/30">
                    {lang === 'de' ? log.categoryDe : log.categoryEn}
                  </span>
                  <div className="flex items-center gap-1 text-zinc-400 text-[11px]">
                    <Calendar className="w-3.5 h-3.5 text-[#8d9e64]" />
                    <span>{log.date}</span>
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-zinc-100 font-serif group-hover:text-[#a4b57a] transition-colors">
                  {lang === 'de' ? log.titleDe : log.titleEn}
                </h3>

                <p className="mt-3 text-xs text-zinc-300 leading-relaxed line-clamp-3">
                  {lang === 'de' ? log.summaryDe : log.summaryEn}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                <span className="text-zinc-400 flex items-center gap-1 font-mono text-[11px]">
                  <Clock className="w-3.5 h-3.5 text-[#8d9e64]" />
                  {log.readTime}
                </span>
                <span className="text-[#8d9e64] font-extrabold flex items-center gap-1 group-hover:translate-x-1.5 transition-transform uppercase tracking-wider text-[11px]">
                  {lang === 'de' ? 'Artikel lesen' : 'Read Article'}
                  <ChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Devlogs Button at the bottom of the section */}
        <div className="text-center pt-2">
          <button
            onClick={handleViewAllClick}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-xl bg-[#8d9e64] hover:bg-[#7b8c54] text-zinc-950 font-black text-xs sm:text-sm uppercase tracking-widest transition-all shadow-xl shadow-[#8d9e64]/30 hover:scale-[1.03] active:scale-[0.98] border border-[#a4b57a] cursor-pointer"
          >
            <Newspaper className="w-4 h-4 fill-zinc-950" />
            <span>{lang === 'de' ? 'Alle Devlogs anzeigen' : 'View All Devlogs'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};

