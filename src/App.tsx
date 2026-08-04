import React, { useEffect, useRef, useState } from 'react';
import { Language } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { UniqueSellingPoints } from './components/UniqueSellingPoints';
import { MainCharacter } from './components/MainCharacter';
import { LoreTimeline } from './components/LoreTimeline';
import { LoreArchivePage } from './components/LoreArchivePage';
import { MediaGallery } from './components/MediaGallery';
import { BlogListPage } from './components/BlogListPage';
import { BlogPostPage } from './components/BlogPostPage';
import { Footer } from './components/Footer';
import { Seo } from './components/Seo';
import { TrailerModal } from './components/TrailerModal';
import { DEVLOGS } from './data/gameData';

type ViewMode = 'home' | 'lore' | 'blogs' | 'blog-post';
type HomeSection = 'hero' | 'usp' | 'timeline' | 'character' | 'gallery';
type LoreTab = 'world' | 'characters';

const HOME_SECTIONS: HomeSection[] = ['hero', 'usp', 'timeline', 'character', 'gallery'];
const DEFAULT_SECTION: HomeSection = 'hero';
const DEFAULT_LORE_TAB: LoreTab = 'world';
const HOME_SECTION_SLUGS: Record<HomeSection, string> = {
  hero: '',
  usp: 'about',
  timeline: 'world-history',
  character: 'finn-goldenhorn',
  gallery: 'gallery',
};
const HOME_SLUG_TO_SECTION = Object.entries(HOME_SECTION_SLUGS).reduce<Record<string, HomeSection>>((acc, [section, slug]) => {
  acc[slug] = section as HomeSection;
  return acc;
}, {});

type RouteState = {
  lang: Language;
  view: ViewMode;
  section: HomeSection;
  devlogId: string | null;
  loreTab: LoreTab;
};

const isLanguage = (value: string | null | undefined): value is Language => value === 'en' || value === 'de';

const parseLegacyRoute = (): RouteState => {
  const params = new URLSearchParams(window.location.search);
  const requestedLang = params.get('lang');
  const lang: Language = isLanguage(requestedLang) ? requestedLang : 'en';
  const hash = window.location.hash.replace(/^#/, '');

  if (hash === 'devlogs') {
    return { lang, view: 'blogs', section: DEFAULT_SECTION, devlogId: null, loreTab: DEFAULT_LORE_TAB };
  }

  if (hash.startsWith('devlog/')) {
    const devlogId = hash.slice('devlog/'.length);
    const hasDevlog = DEVLOGS.some((log) => log.id === devlogId);
    return {
      lang,
      view: hasDevlog ? 'blog-post' : 'blogs',
      section: DEFAULT_SECTION,
      devlogId: hasDevlog ? devlogId : null,
      loreTab: DEFAULT_LORE_TAB,
    };
  }

  if (hash === 'universe-lore') {
    return { lang, view: 'lore', section: DEFAULT_SECTION, devlogId: null, loreTab: 'world' };
  }

  if (hash === 'universe-lore/characters') {
    return { lang, view: 'lore', section: DEFAULT_SECTION, devlogId: null, loreTab: 'characters' };
  }

  if (hash in HOME_SLUG_TO_SECTION) {
    return { lang, view: 'home', section: HOME_SLUG_TO_SECTION[hash], devlogId: null, loreTab: DEFAULT_LORE_TAB };
  }

  if (HOME_SECTIONS.includes(hash as HomeSection)) {
    return { lang, view: 'home', section: hash as HomeSection, devlogId: null, loreTab: DEFAULT_LORE_TAB };
  }

  return { lang, view: 'home', section: DEFAULT_SECTION, devlogId: null, loreTab: DEFAULT_LORE_TAB };
};

const parseRouteFromLocation = (): RouteState => {
  const rawSegments = window.location.pathname.split('/').filter(Boolean);
  const [first, second, third] = rawSegments;

  if (!isLanguage(first)) {
    return parseLegacyRoute();
  }

  const lang = first;

  if (!second) {
    return { lang, view: 'home', section: DEFAULT_SECTION, devlogId: null, loreTab: DEFAULT_LORE_TAB };
  }

  if (second === 'devlogs') {
    if (third) {
      const hasDevlog = DEVLOGS.some((log) => log.id === third);
      return {
        lang,
        view: hasDevlog ? 'blog-post' : 'blogs',
        section: DEFAULT_SECTION,
        devlogId: hasDevlog ? third : null,
        loreTab: DEFAULT_LORE_TAB,
      };
    }

    return { lang, view: 'blogs', section: DEFAULT_SECTION, devlogId: null, loreTab: DEFAULT_LORE_TAB };
  }

  if (second === 'universe-lore') {
    return {
      lang,
      view: 'lore',
      section: DEFAULT_SECTION,
      devlogId: null,
      loreTab: third === 'characters' ? 'characters' : 'world',
    };
  }

  if (second in HOME_SLUG_TO_SECTION) {
    return { lang, view: 'home', section: HOME_SLUG_TO_SECTION[second], devlogId: null, loreTab: DEFAULT_LORE_TAB };
  }

  return { lang, view: 'home', section: DEFAULT_SECTION, devlogId: null, loreTab: DEFAULT_LORE_TAB };
};

const buildUrl = ({ lang, view, section, devlogId, loreTab }: RouteState) => {
  if (view === 'blogs') {
    return `/${lang}/devlogs`;
  }

  if (view === 'blog-post' && devlogId) {
    return `/${lang}/devlogs/${devlogId}`;
  }

  if (view === 'lore') {
    return loreTab === 'characters' ? `/${lang}/universe-lore/characters` : `/${lang}/universe-lore`;
  }

  const sectionSlug = HOME_SECTION_SLUGS[section];
  return sectionSlug ? `/${lang}/${sectionSlug}` : `/${lang}`;
};

const scrollToSection = (section: HomeSection, behavior: ScrollBehavior = 'smooth') => {
  if (section === 'hero') {
    window.scrollTo({ top: 0, behavior });
    return;
  }

  const element = document.getElementById(section);
  if (element) {
    element.scrollIntoView({ behavior, block: 'start' });
  }
};

export function App() {
  const initialRoute = parseRouteFromLocation();
  const [lang, setLang] = useState<Language>(initialRoute.lang);
  const [isTrailerOpen, setIsTrailerOpen] = useState<boolean>(false);
  const [currentView, setCurrentView] = useState<ViewMode>(initialRoute.view);
  const [selectedDevlogId, setSelectedDevlogId] = useState<string | null>(initialRoute.devlogId);
  const [activeSection, setActiveSection] = useState<HomeSection>(initialRoute.section);
  const [activeLoreTab, setActiveLoreTab] = useState<LoreTab>(initialRoute.loreTab);
  const [loreReturnSection, setLoreReturnSection] = useState<HomeSection>('timeline');
  const isApplyingLocationRef = useRef(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const syncUrl = (route: RouteState, replace = false) => {
    const targetUrl = buildUrl(route);
    const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (currentUrl === targetUrl) {
      return;
    }

    if (replace) {
      window.history.replaceState(null, '', targetUrl);
      return;
    }

    window.history.pushState(null, '', targetUrl);
  };

  const applyRoute = (route: RouteState, scrollBehavior: ScrollBehavior = 'auto') => {
    isApplyingLocationRef.current = true;
    setLang(route.lang);
    setCurrentView(route.view);
    setSelectedDevlogId(route.devlogId);
    setActiveSection(route.section);
    setActiveLoreTab(route.loreTab);

    if (route.view === 'home') {
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          scrollToSection(route.section, scrollBehavior);
          isApplyingLocationRef.current = false;
        }, 60);
      });
      return;
    }

    window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      isApplyingLocationRef.current = false;
    });
  };

  useEffect(() => {
    applyRoute(initialRoute, 'auto');
    syncUrl(initialRoute, true);

    const handleLocationChange = () => {
      applyRoute(parseRouteFromLocation(), 'auto');
    };

    window.addEventListener('popstate', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  useEffect(() => {
    if (currentView !== 'home') {
      return;
    }

    const handleScroll = () => {
      if (isApplyingLocationRef.current) {
        return;
      }

      const scrollPosition = window.scrollY + 180;
      let nextSection: HomeSection = DEFAULT_SECTION;

      for (let i = HOME_SECTIONS.length - 1; i >= 0; i -= 1) {
        const sectionId = HOME_SECTIONS[i];
        const sectionNode = document.getElementById(sectionId);
        if (sectionNode && scrollPosition >= sectionNode.offsetTop) {
          nextSection = sectionId;
          break;
        }
      }

      setActiveSection((currentSection) => {
        if (currentSection === nextSection) {
          return currentSection;
        }

        syncUrl({ lang, view: 'home', section: nextSection, devlogId: null, loreTab: activeLoreTab }, true);
        return nextSection;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentView, lang, activeLoreTab]);

  useEffect(() => {
    if (isApplyingLocationRef.current) {
      return;
    }

    syncUrl({
      lang,
      view: currentView,
      section: activeSection,
      devlogId: selectedDevlogId,
      loreTab: activeLoreTab,
    }, true);
  }, [lang, currentView, activeSection, selectedDevlogId, activeLoreTab]);

  const navigateToSection = (section: HomeSection) => {
    const nextRoute: RouteState = {
      lang,
      view: 'home',
      section,
      devlogId: null,
      loreTab: activeLoreTab,
    };

    setCurrentView('home');
    setSelectedDevlogId(null);
    setActiveSection(section);
    syncUrl(nextRoute);

    window.requestAnimationFrame(() => {
      window.setTimeout(() => scrollToSection(section, 'smooth'), 60);
    });
  };

  const navigateToHome = () => {
    navigateToSection(DEFAULT_SECTION);
  };

  const navigateToLore = (tab: LoreTab = 'world', returnSection: HomeSection = activeSection) => {
    setLoreReturnSection(returnSection);
    setCurrentView('lore');
    setSelectedDevlogId(null);
    setActiveLoreTab(tab);
    syncUrl({ lang, view: 'lore', section: activeSection, devlogId: null, loreTab: tab });
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const navigateToBlogs = () => {
    setCurrentView('blogs');
    setSelectedDevlogId(null);
    syncUrl({ lang, view: 'blogs', section: activeSection, devlogId: null, loreTab: activeLoreTab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToBlog = (id: string) => {
    setCurrentView('blog-post');
    setSelectedDevlogId(id);
    syncUrl({ lang, view: 'blog-post', section: activeSection, devlogId: id, loreTab: activeLoreTab });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const selectedDevlog = DEVLOGS.find((log) => log.id === selectedDevlogId) ?? null;
  const seoPath = buildUrl({
    lang,
    view: currentView,
    section: activeSection,
    devlogId: selectedDevlogId,
    loreTab: activeLoreTab,
  });

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-amber-500 selection:text-zinc-950 antialiased overflow-x-hidden">`n      <Seo lang={lang} path={seoPath} view={currentView} devlog={selectedDevlog} />
      <Navbar
        lang={lang}
        setLang={setLang}
        currentView={currentView}
        activeSection={activeSection}
        onOpenTrailer={() => setIsTrailerOpen(true)}
        onNavigateHome={navigateToHome}
        onNavigateBlogs={navigateToBlogs}
        onNavigateLore={navigateToLore}
        onNavigateSection={navigateToSection}
      />

      <main>
        {currentView === 'home' && (
          <>
            <Hero
              lang={lang}
              onOpenTrailer={() => setIsTrailerOpen(true)}
            />

            <UniqueSellingPoints lang={lang} />
            <LoreTimeline lang={lang} onExploreLoreArchive={() => navigateToLore('world', 'timeline')} />
            <MainCharacter lang={lang} />
            <MediaGallery
              lang={lang}
              onOpenTrailer={() => setIsTrailerOpen(true)}
            />
          </>
        )}

        {currentView === 'lore' && (
          <LoreArchivePage
            lang={lang}
            activeTab={activeLoreTab}
            onTabChange={navigateToLore}
            onBackToHome={() => navigateToSection(loreReturnSection)}
          />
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

      <Footer lang={lang} setLang={setLang} />

      <TrailerModal
        isOpen={isTrailerOpen}
        onClose={() => setIsTrailerOpen(false)}
        lang={lang}
      />
    </div>
  );
}

export default App;
