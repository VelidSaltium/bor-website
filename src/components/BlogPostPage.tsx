import React from 'react';
import { Newspaper, Calendar, Clock, ArrowLeft, Gamepad2, ChevronLeft, ChevronRight, User } from 'lucide-react';
import { Language } from '../types';
import { DEVLOGS, GAME_METADATA } from '../data/gameData';

interface BlogPostPageProps {
  devlogId: string;
  lang: Language;
  onBackToBlogs: () => void;
  onBackToHome: () => void;
  onSelectDevlog: (id: string) => void;
}

export const BlogPostPage: React.FC<BlogPostPageProps> = ({
  devlogId,
  lang,
  onBackToBlogs,
  onBackToHome,
  onSelectDevlog,
}) => {
  const currentIndex = DEVLOGS.findIndex((d) => d.id === devlogId);
  const devlog = DEVLOGS[currentIndex] || DEVLOGS[0];

  const prevDevlog = currentIndex < DEVLOGS.length - 1 ? DEVLOGS[currentIndex + 1] : null;
  const nextDevlog = currentIndex > 0 ? DEVLOGS[currentIndex - 1] : null;

  const title = lang === 'de' ? devlog.titleDe : devlog.titleEn;
  const category = lang === 'de' ? devlog.categoryDe : devlog.categoryEn;
  const content = lang === 'de' ? devlog.contentDe : devlog.contentEn;
  const summary = lang === 'de' ? devlog.summaryDe : devlog.summaryEn;

  // Helper to parse content with simple headings and paragraphs
  const renderFormattedContent = (rawText: string) => {
    const lines = rawText.split('\n');
    return lines.map((line, idx) => {
      const trimmed = line.trim();
      if (!trimmed) return <div key={idx} className="h-3" />;

      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={idx} className="text-xl sm:text-2xl font-serif font-extrabold text-[#d3deb8] mt-8 mb-3 uppercase tracking-wider border-b border-[#8d9e64]/30 pb-2">
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      if (trimmed.startsWith('- ')) {
        return (
          <li key={idx} className="ml-5 list-disc text-zinc-300 my-1.5 leading-relaxed text-sm sm:text-base">
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed.replace('- ', '')) }} />
          </li>
        );
      }

      if (/^\d+\.\s/.test(trimmed)) {
        return (
          <div key={idx} className="ml-4 text-zinc-300 my-2 leading-relaxed text-sm sm:text-base">
            <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }} />
          </div>
        );
      }

      return (
        <p key={idx} className="text-zinc-300 leading-relaxed text-sm sm:text-base my-3 font-sans">
          <span dangerouslySetInnerHTML={{ __html: formatInlineMarkdown(trimmed) }} />
        </p>
      );
    });
  };

  const formatInlineMarkdown = (text: string) => {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-zinc-100 font-bold">$1</strong>')
      .replace(/\*(.*?)\*/g, '<em class="text-[#a4b57a] italic">$1</em>');
  };

  return (
    <div className="pt-28 pb-24 min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden">
      {/* Background Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-[#8d9e64]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Navigation Breadcrumb Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToBlogs}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#121f1a] hover:bg-[#1a2d26] border border-[#8d9e64]/40 hover:border-[#8d9e64] text-[#a4b57a] hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{lang === 'de' ? 'Alle Devlogs' : 'All Devlogs'}</span>
            </button>

            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 border border-zinc-700 text-zinc-300 hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer"
            >
              <span>{lang === 'de' ? 'Home' : 'Home'}</span>
            </button>
          </div>

          <div className="text-xs text-zinc-400 font-mono hidden sm:block">
            {lang === 'de' ? 'Artikel' : 'Article'} {currentIndex + 1} / {DEVLOGS.length}
          </div>
        </div>

        {/* Article Container */}
        <article className="bg-[#121f1a]/80 backdrop-blur-md border border-[#8d9e64]/40 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
          {/* Subtle Top Accent Border Line */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#8d9e64] to-transparent" />

          {/* Article Header Meta */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400 mb-4">
              <span className="px-3 py-1 rounded-full bg-zinc-900 text-[#a4b57a] font-mono text-xs uppercase font-bold border border-[#8d9e64]/50">
                {category}
              </span>
              <div className="flex items-center gap-1.5 text-zinc-300 font-mono">
                <Calendar className="w-3.5 h-3.5 text-[#8d9e64]" />
                <span>{devlog.date}</span>
              </div>
              <span className="text-zinc-600">•</span>
              <div className="flex items-center gap-1.5 text-zinc-300 font-mono">
                <Clock className="w-3.5 h-3.5 text-[#8d9e64]" />
                <span>{devlog.readTime}</span>
              </div>
              <span className="text-zinc-600">•</span>
              <div className="flex items-center gap-1.5 text-[#a4b57a] font-mono">
                <User className="w-3.5 h-3.5 text-[#8d9e64]" />
                <span>Saltium Games Studio</span>
              </div>
            </div>

            <h1 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] via-[#a4b57a] to-[#8d9e64] font-serif uppercase tracking-wide leading-tight">
              {title}
            </h1>

            <p className="mt-4 text-zinc-300 text-sm sm:text-base italic border-l-2 border-[#8d9e64] pl-4 py-1 bg-zinc-950/40 rounded-r-lg">
              {summary}
            </p>
          </div>

          {/* Main Article Content Body */}
          <div className="mt-8 border-t border-zinc-800/80 pt-6">
            {renderFormattedContent(content)}
          </div>

          {/* Callout Box / Steam Wishlist Call */}
          <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-zinc-950 via-[#121f1a] to-zinc-950 border border-[#8d9e64]/40 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#8d9e64]/20 border border-[#8d9e64]/40 text-[#a4b57a] shrink-0">
                <Newspaper className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-bold text-zinc-100 font-serif uppercase tracking-wider">
                  {lang === 'de' ? 'Unterstütze Burden of Revenge' : 'Support Burden of Revenge'}
                </h4>
                <p className="text-xs text-zinc-400 mt-1">
                  {lang === 'de'
                    ? 'Setze unser Spiel auf die Steam-Wunschliste, um keine Entwickler-Updates zu verpassen!'
                    : 'Add our game to your Steam Wishlist to stay updated on all upcoming studio devlogs!'}
                </p>
              </div>
            </div>

            <a
              href={GAME_METADATA.steamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-none flex items-center gap-2 px-5 py-3 rounded-xl bg-[#8d9e64] hover:bg-[#7b8c54] text-zinc-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-[#8d9e64]/30 hover:scale-[1.02] transition-all"
            >
              <Gamepad2 className="w-4 h-4 fill-zinc-950" />
              <span>{lang === 'de' ? 'Auf Steam Wunschliste' : 'Wishlist on Steam'}</span>
            </a>
          </div>

          {/* Previous / Next Article Footer Navigation */}
          <div className="mt-12 pt-8 border-t border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
            {prevDevlog ? (
              <button
                onClick={() => onSelectDevlog(prevDevlog.id)}
                className="w-full sm:w-auto flex items-center gap-3 p-3.5 rounded-xl bg-zinc-950/60 hover:bg-[#121f1a] border border-zinc-800 hover:border-[#8d9e64]/50 transition-all text-left cursor-pointer group"
              >
                <ChevronLeft className="w-5 h-5 text-[#8d9e64] group-hover:-translate-x-1 transition-transform" />
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono block">
                    {lang === 'de' ? 'Vorheriger Artikel' : 'Previous Article'}
                  </span>
                  <span className="text-xs font-bold text-zinc-200 group-hover:text-[#a4b57a] line-clamp-1">
                    {lang === 'de' ? prevDevlog.titleDe : prevDevlog.titleEn}
                  </span>
                </div>
              </button>
            ) : <div />}

            {nextDevlog ? (
              <button
                onClick={() => onSelectDevlog(nextDevlog.id)}
                className="w-full sm:w-auto flex items-center justify-end gap-3 p-3.5 rounded-xl bg-zinc-950/60 hover:bg-[#121f1a] border border-zinc-800 hover:border-[#8d9e64]/50 transition-all text-right cursor-pointer group"
              >
                <div>
                  <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-mono block">
                    {lang === 'de' ? 'Nächster Artikel' : 'Next Article'}
                  </span>
                  <span className="text-xs font-bold text-zinc-200 group-hover:text-[#a4b57a] line-clamp-1">
                    {lang === 'de' ? nextDevlog.titleDe : nextDevlog.titleEn}
                  </span>
                </div>
                <ChevronRight className="w-5 h-5 text-[#8d9e64] group-hover:translate-x-1 transition-transform" />
              </button>
            ) : <div />}
          </div>
        </article>
      </div>
    </div>
  );
};
