import { useEffect } from 'react';
import { Devlog, Language } from '../types';

const SITE_URL = 'https://burdenofrevenge.com';
const SITE_NAME = 'Burden of Revenge';
const DEFAULT_DESCRIPTION = 'Burden of Revenge is a story-driven 3D action-adventure puzzle platformer set in an atmospheric naturepunk universe.';

type SeoProps = {
  lang: Language;
  path: string;
  view: 'home' | 'lore' | 'blogs' | 'blog-post';
  devlog: Devlog | null;
};

const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
};

export const Seo = ({ lang, path, view, devlog }: SeoProps) => {
  useEffect(() => {
    const isGerman = lang === 'de';
    const devlogTitle = devlog ? (isGerman ? devlog.titleDe : devlog.titleEn) : '';
    const devlogDescription = devlog ? (isGerman ? devlog.summaryDe : devlog.summaryEn) : '';
    const pageTitle = view === 'blog-post' && devlog
      ? `${devlogTitle} | ${SITE_NAME}`
      : view === 'blogs'
        ? `${isGerman ? 'Entwickler-Blog' : 'Developer Blog'} | ${SITE_NAME}`
        : view === 'lore'
          ? `${isGerman ? 'Universum & Lore' : 'Universe & Lore'} | ${SITE_NAME}`
          : `${SITE_NAME} | ${isGerman ? '3D-Action-Adventure-Rätsel-Platformer' : '3D Action-Adventure Puzzle Platformer'}`;
    const description = devlogDescription || DEFAULT_DESCRIPTION;
    const canonicalUrl = `${SITE_URL}${path}`;
    const alternatePath = path.replace(/^\/(en|de)(?=\/|$)/, `/${isGerman ? 'en' : 'de'}`);

    document.title = pageTitle;
    document.documentElement.lang = lang;

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1');
    setMeta('meta[property="og:type"]', 'property', 'og:type', view === 'blog-post' ? 'article' : 'website');
    setMeta('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMeta('meta[property="og:title"]', 'property', 'og:title', pageTitle);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}/assets/remote/main-logo.webp`);
    setMeta('meta[property="og:locale"]', 'property', 'og:locale', isGerman ? 'de_DE' : 'en_US');
    setMeta('meta[name="twitter:card"]', 'name', 'twitter:card', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${SITE_URL}/assets/remote/main-logo.webp`);

    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
    const alternate = document.head.querySelector<HTMLLinkElement>('link[hreflang]');
    if (alternate) {
      alternate.href = `${alternatePath}`;
      alternate.hreflang = isGerman ? 'en' : 'de';
    }

    const structuredData = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'VideoGame',
          name: SITE_NAME,
          url: canonicalUrl,
          description,
          image: `${SITE_URL}/assets/remote/main-logo.webp`,
          applicationCategory: 'Game',
          operatingSystem: ['PC', 'PlayStation 5'],
          genre: ['Action-Adventure', 'Puzzle Platformer', 'Story Rich', 'Indie'],
          gamePlatform: ['PC', 'PlayStation 5'],
          publisher: { '@type': 'Organization', name: 'Saltium Games' },
          sameAs: ['https://store.steampowered.com/app/2780650/Burden_of_Revenge/'],
        },
        {
          '@type': 'Organization',
          name: 'Saltium Games',
          url: SITE_URL,
          sameAs: [
            'https://www.instagram.com/burdenofrevenge',
            'https://www.facebook.com/burdenofrevenge',
            'https://www.tiktok.com/@burden_of_revenge',
          ],
        },
      ],
    };
    let script = document.getElementById('seo-structured-data') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'seo-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(structuredData);
  }, [devlog, lang, path, view]);

  return null;
};