import React, { useState, useEffect } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { UniqueSellingPoints } from './components/UniqueSellingPoints';
import { MainCharacter } from './components/MainCharacter';
import { LoreTimeline } from './components/LoreTimeline';
import { MediaGallery } from './components/MediaGallery';
import { DevLogsNews } from './components/DevLogsNews';
import { BlogListPage } from './components/BlogListPage';
import { BlogPostPage } from './components/BlogPostPage';
import { Footer } from './components/Footer';
import { TrailerModal } from './components/TrailerModal';

type ViewMode = 'home' | 'blogs' | 'blog-post';

export function App() {
  const [lang, setLang] = useState<Language>('en'); // Default to English
  const [isTrailerOpen, setIsTrailerOpen] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedDevlogId, setSelectedDevlogId] = useState<string | null>(null);

  // Sync state with URL hash - redirect any devlog hash to home
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#devlog')) {
        window.location.hash = '';
        setCurrentView('home');
        setSelectedDevlogId(null);
        window.scrollTo(0, 0);
      } else {
        setCurrentView('home');
        setSelectedDevlogId(null);
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToHome = () => {
    window.location.hash = '';
    setCurrentView('home');
    setSelectedDevlogId(null);
    window.scrollTo(0, 0);
  };

  const navigateToBlogs = () => {
    window.location.hash = '#devlogs';
    setCurrentView('blogs');
    setSelectedDevlogId(null);
    window.scrollTo(0, 0);
  };

  const navigateToBlog = (id: string) => {
    window.location.hash = `#devlog/${id}`;
    setCurrentView('blog-post');
    setSelectedDevlogId(id);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 antialiased overflow-x-hidden">
      {/* Main Sticky Navigation Bar */}
      <Navbar
        lang={lang}
        setLang={setLang}
        onOpenTrailer={() => setIsTrailerOpen(true)}
        onNavigateHome={navigateToHome}
        onNavigateBlogs={navigateToBlogs}
      />

      {/* Main Content Area depending on ViewMode */}
      <main>
        {currentView === 'home' && (
          <>
            <Hero
              lang={lang}
              onOpenTrailer={() => setIsTrailerOpen(true)}
            />

            {/* Unique Selling Points Showcase Section */}
            <UniqueSellingPoints lang={lang} />

            {/* Universe & Lore Showcase Section */}
            <LoreTimeline lang={lang} />

            {/* Main Character Showcase: Finn Goldenhorn */}
            <MainCharacter lang={lang} />

            {/* Media & Screenshots Gallery */}
            <MediaGallery
              lang={lang}
              onOpenTrailer={() => setIsTrailerOpen(true)}
            />
          </>
        )}

        {currentView === 'blogs' && (
          <BlogListPage
            lang={lang}
            onSelectDevlog={navigateToBlog}
            onBackToHome={navigateToHome}
          />
        )}

        {currentView === 'blog-post' && selectedDevlogId && (
          <BlogPostPage
            devlogId={selectedDevlogId}
            lang={lang}
            onBackToBlogs={navigateToBlogs}
            onBackToHome={navigateToHome}
            onSelectDevlog={navigateToBlog}
          />
        )}
      </main>

      {/* Footer */}
      <Footer lang={lang} setLang={setLang} />

      {/* Official Teaser Trailer Modal */}
      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        lang={lang}
      />
    </div>
  );
}

export default App;

