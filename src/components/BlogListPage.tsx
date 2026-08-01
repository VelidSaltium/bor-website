import React, { useState } from 'react';
import { Newspaper, Calendar, Clock, ChevronRight, ArrowLeft, Search, Tag } from 'lucide-react';
import { Language } from '../types';
import { DEVLOGS } from '../data/gameData';

interface BlogListPageProps {
  lang: Language;
  onSelectDevlog: (id: string) => void;
  onBackToHome: () => void;
}

export const BlogListPage: React.FC<BlogListPageProps> = ({ lang, onSelectDevlog, onBackToHome }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Extract unique categories
  const categories = ['all', ...Array.from(new Set(DEVLOGS.map(d => lang === 'de' ? d.categoryDe : d.categoryEn)))];

  const filteredLogs = DEVLOGS.filter((log) => {
    const category = lang === 'de' ? log.categoryDe : log.categoryEn;
    const matchesCategory = selectedCategory === 'all' || category === selectedCategory;

    const title = lang === 'de' ? log.titleDe : log.titleEn;
    const summary = lang === 'de' ? log.summaryDe : log.summaryEn;
    const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          summary.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden">
      {/* Background Accent Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#8d9e64]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] bg-[#8d9e64]/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Navigation Breadcrumb & Back Button */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121f1a] hover:bg-[#1a2d26] border border-[#8d9e64]/40 hover:border-[#8d9e64] text-[#a4b57a] hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'de' ? 'Zurück zur Startseite' : 'Back to Home'}</span>
          </button>

          <div className="text-xs text-zinc-400 font-mono">
            <span className="text-[#a4b57a]">Saltium Games</span> / {lang === 'de' ? 'Alle Devlogs' : 'All Devlogs'}
          </div>
        </div>

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121f1a] border border-[#8d9e64]/40 text-[#a4b57a] text-xs font-bold uppercase tracking-wider mb-3 shadow-lg">
            <Newspaper className="w-3.5 h-3.5 text-[#8d9e64]" />
            <span>{lang === 'de' ? 'Entwickler-Blog Archive' : 'Developer Blog Archive'}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] via-[#a4b57a] to-[#8d9e64] font-serif uppercase tracking-wide">
            {lang === 'de' ? 'Alle Devlogs & Studio Updates' : 'All Devlogs & Studio Updates'}
          </h1>
          <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            {lang === 'de'
              ? 'Erfahre alle Details über die Entwicklung von Burden of Revenge, Technik-Einblicke in Unreal Engine 5 und Nachrichten aus dem Studio.'
              : 'Read all deep dives, architectural notes, lore reveals, and official studio announcements for Burden of Revenge.'}
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-[#121f1a]/80 backdrop-blur-md border border-[#8d9e64]/30 rounded-2xl p-4 sm:p-6 mb-10 shadow-xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-[#8d9e64] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={lang === 'de' ? 'Devlogs durchsuchen...' : 'Search devlogs...'}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-950/80 border border-zinc-800 focus:border-[#8d9e64] text-xs sm:text-sm text-zinc-100 placeholder-zinc-500 focus:outline-none transition-colors"
              />
            </div>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
              <Tag className="w-3.5 h-3.5 text-[#8d9e64] hidden sm:block mr-1" />
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#8d9e64] text-zinc-950 shadow-md shadow-[#8d9e64]/30'
                      : 'bg-zinc-950/60 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900 border border-zinc-800'
                  }`}
                >
                  {cat === 'all' ? (lang === 'de' ? 'Alle Kategorien' : 'All Categories') : cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Devlogs Cards Grid */}
        {filteredLogs.length === 0 ? (
          <div className="text-center py-16 bg-[#121f1a]/30 border border-zinc-800 rounded-2xl">
            <p className="text-zinc-400 text-sm">
              {lang === 'de' ? 'Keine Devlogs gefunden.' : 'No devlogs found matching your criteria.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLogs.map((log) => (
              <article
                key={log.id}
                onClick={() => onSelectDevlog(log.id)}
                className="bg-[#121f1a]/60 backdrop-blur-md border border-[#8d9e64]/30 hover:border-[#8d9e64] rounded-2xl p-6 transition-all duration-300 hover:bg-[#121f1a]/90 hover:shadow-[0_15px_35px_rgba(18,31,26,0.8)] cursor-pointer flex flex-col justify-between group transform hover:-translate-y-1"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-400 mb-3">
                    <span className="px-2.5 py-0.5 rounded bg-zinc-900 text-[#a4b57a] font-mono text-[10px] uppercase font-bold border border-[#8d9e64]/40">
                      {lang === 'de' ? log.categoryDe : log.categoryEn}
                    </span>
                    <div className="flex items-center gap-1.5 text-zinc-400 text-[11px]">
                      <Calendar className="w-3.5 h-3.5 text-[#8d9e64]" />
                      <span>{log.date}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-extrabold text-zinc-100 font-serif group-hover:text-[#a4b57a] transition-colors leading-snug">
                    {lang === 'de' ? log.titleDe : log.titleEn}
                  </h2>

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
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
