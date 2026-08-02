import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, BookOpenText, ChevronRight, MapPinned, ScrollText, Sparkles, Users, X } from 'lucide-react';
import { Character, Language, Region, TimelineEvent } from '../types';
import { CHARACTERS, REGIONS, TIMELINE_EVENTS } from '../data/gameData';

type LoreTab = 'world' | 'characters';
type LoreKind = 'timeline' | 'region' | 'character';

type LoreEntry = {
  id: string;
  kind: LoreKind;
  sourceId?: string;
  titleEn: string;
  titleDe: string;
  eyebrowEn: string;
  eyebrowDe: string;
  previewEn: string;
  previewDe: string;
  contentEn: string[];
  contentDe: string[];
  metaEn: string[];
  metaDe: string[];
};

interface LoreArchivePageProps {
  lang: Language;
  activeTab: LoreTab;
  onTabChange: (tab: LoreTab) => void;
  onBackToHome: () => void;
}

const mapHotspots: Array<{ id: Region['id']; left: string; top: string }> = [
  { id: 'ivy-region', left: '12%', top: '56%' },
  { id: 'verdantis', left: '34%', top: '42%' },
  { id: 'florsica', left: '61%', top: '27%' },
  { id: 'hydrielle', left: '67%', top: '61%' },
  { id: 'mycellix', left: '47%', top: '71%' },
  { id: 'sun-region', left: '79%', top: '40%' },
  { id: 'sylvanite-wildlands', left: '85%', top: '17%' },
];

const previewFromRegion = (region: Region, lang: Language) => {
  if (lang === 'de') {
    return `${region.storyRoleDe} ${region.biomeDe} Verbunden mit ${region.associatedEverseed}.`;
  }

  return `${region.storyRoleEn} ${region.biomeEn} It remains tied to ${region.associatedEverseed}.`;
};

const previewFromTimeline = (event: TimelineEvent, lang: Language) => {
  if (lang === 'de') {
    return `${event.descriptionDe} Zentrale Figuren: ${event.keyFigure}. Ort: ${event.location}.`;
  }

  return `${event.descriptionEn} Key figures: ${event.keyFigure}. Location: ${event.location}.`;
};

const previewFromCharacter = (character: Character, lang: Language) => {
  if (lang === 'de') {
    return `${character.descriptionDe} Rolle: ${character.roleDe}. Fraktion: ${character.factionDe}.`;
  }

  return `${character.descriptionEn} Role: ${character.roleEn}. Faction: ${character.factionEn}.`;
};

const buildTimelineEntry = (event: TimelineEvent): LoreEntry => ({
  id: `timeline-${event.id}`,
  kind: 'timeline',
  titleEn: event.titleEn,
  titleDe: event.titleDe,
  eyebrowEn: event.eraEn,
  eyebrowDe: event.eraDe,
  previewEn: previewFromTimeline(event, 'en'),
  previewDe: previewFromTimeline(event, 'de'),
  contentEn: [
    event.descriptionEn,
    `${event.keyFigure} stand at the center of this turning point, and ${event.location} remains one of the clearest anchors for understanding how the conflict reshaped Tempelheim.`,
    `This archive entry is intentionally non-spoiler in tone, but it preserves the political and emotional weight of ${event.eraEn.toLowerCase()} for players who want deeper world context before or after playing.`,
  ],
  contentDe: [
    event.descriptionDe,
    `${event.keyFigure} stehen im Zentrum dieses Wendepunkts, und ${event.location} bleibt einer der klarsten Anker, um zu verstehen, wie der Konflikt Tempelheim ver�ndert hat.`,
    `Dieser Archiveintrag bleibt bewusst spoilerarm, bewahrt aber das politische und emotionale Gewicht von ${event.eraDe.toLowerCase()} f�r alle, die mehr Weltkontext m�chten.`,
  ],
  metaEn: [event.year, event.location, event.keyFigure],
  metaDe: [event.year, event.location, event.keyFigure],
});

const buildRegionEntry = (region: Region): LoreEntry => ({
  id: `region-${region.id}`,
  kind: 'region',
  sourceId: region.id,
  titleEn: region.nameEn,
  titleDe: region.nameDe,
  eyebrowEn: 'The World',
  eyebrowDe: 'Die Welt',
  previewEn: previewFromRegion(region, 'en'),
  previewDe: previewFromRegion(region, 'de'),
  contentEn: [
    region.storyRoleEn,
    `Biome and atmosphere: ${region.biomeEn}`,
    `Important locations include ${region.locationsEn.join(', ')}. The region is associated with ${region.associatedEverseed} and carries a ${region.colorTheme} visual identity.`,
  ],
  contentDe: [
    region.storyRoleDe,
    `Biom und Atmosph�re: ${region.biomeDe}`,
    `Wichtige Orte sind ${region.locationsDe.join(', ')}. Die Region ist mit ${region.associatedEverseed} verbunden und tr�gt eine ${region.colorTheme}-Farbidentit�t.`,
  ],
  metaEn: [region.otherNames, region.associatedEverseed, region.colorTheme],
  metaDe: [region.otherNames, region.associatedEverseed, region.colorTheme],
});

const buildCharacterEntry = (character: Character): LoreEntry => ({
  id: `character-${character.id}`,
  kind: 'character',
  sourceId: character.id,
  titleEn: character.name,
  titleDe: character.name,
  eyebrowEn: 'Characters',
  eyebrowDe: 'Charaktere',
  previewEn: previewFromCharacter(character, 'en'),
  previewDe: previewFromCharacter(character, 'de'),
  contentEn: [
    character.descriptionEn,
    `Role: ${character.roleEn}. Faction: ${character.factionEn}.`,
    `Signature line: "${character.quoteEn}"`,
  ],
  contentDe: [
    character.descriptionDe,
    `Rolle: ${character.roleDe}. Fraktion: ${character.factionDe}.`,
    `Charakterzeile: "${character.quoteDe}"`,
  ],
  metaEn: [character.roleEn, character.factionEn],
  metaDe: [character.roleDe, character.factionDe],
});

export const LoreArchivePage: React.FC<LoreArchivePageProps> = ({ lang, activeTab, onTabChange, onBackToHome }) => {
  const [selectedEntryId, setSelectedEntryId] = useState<string | null>(null);

  const timelineEntries = useMemo(() => TIMELINE_EVENTS.map(buildTimelineEntry), []);
  const regionEntries = useMemo(() => REGIONS.map(buildRegionEntry), []);
  const characterEntries = useMemo(() => CHARACTERS.map(buildCharacterEntry), []);
  const worldEntries = useMemo(() => [...timelineEntries, ...regionEntries], [timelineEntries, regionEntries]);
  const activeEntries = activeTab === 'world' ? worldEntries : characterEntries;
  const allEntries = useMemo(() => [...worldEntries, ...characterEntries], [worldEntries, characterEntries]);

  const selectedEntry = allEntries.find((entry) => entry.id === selectedEntryId) ?? null;

  useEffect(() => {
    setSelectedEntryId(null);
  }, [activeTab]);

  useEffect(() => {
    if (!selectedEntry) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedEntry]);

  const openRegionEntry = (regionId: string) => {
    const entry = regionEntries.find((candidate) => candidate.sourceId === regionId);
    if (entry) {
      setSelectedEntryId(entry.id);
    }
  };

  const tabTitle = activeTab === 'world' ? 'The World' : 'Characters';

  return (
    <section className="pt-28 pb-20 min-h-screen bg-zinc-950 text-zinc-100 relative overflow-hidden border-t border-[#8d9e64]/20">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/3 w-[520px] h-[520px] bg-[#8d9e64]/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 right-0 w-[460px] h-[460px] bg-cyan-500/5 rounded-full blur-[160px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mb-10">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#121f1a] hover:bg-[#1a2d26] border border-[#8d9e64]/40 hover:border-[#8d9e64] text-[#a4b57a] hover:text-white text-xs font-bold uppercase tracking-wider transition-all cursor-pointer shadow-lg mb-5"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{lang === 'de' ? 'Zur?ck zur Lore-Sektion' : 'Back to Home'}</span>
          </button>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#121f1a] border border-[#8d9e64]/40 text-[#a4b57a] text-xs font-bold uppercase tracking-wider mb-4 shadow-lg">
            <BookOpenText className="w-3.5 h-3.5 text-[#8d9e64]" />
            <span>Universe / Lore Archive</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] via-[#a4b57a] to-[#8d9e64] font-serif uppercase tracking-wide">
            Tempelheim Archive
          </h1>
          <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed max-w-3xl">
            {lang === 'de'
              ? 'Ein erweiterter Lore-Bereich mit Weltgeschichte, Bloomforge-War-Kontext, Figuren�bersicht und einem interaktiven Grundger�st f�r die sp�tere Weltkarte.'
              : 'An expanded lore destination for world history, Bloomforge War context, character dossiers, and an interactive foundation for the future world map.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[300px_minmax(0,1fr)] gap-8 items-start">
          <aside className="lg:sticky lg:top-28 space-y-5">
            <div className="rounded-3xl border border-[#8d9e64]/30 bg-[#121f1a]/85 backdrop-blur-md p-4 shadow-2xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-zinc-400 mb-3">Navigation</div>

              <div className="space-y-2">
                <button
                  onClick={() => onTabChange('world')}
                  className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                    activeTab === 'world'
                      ? 'border-[#8d9e64]/70 bg-[#8d9e64]/15 text-[#d3deb8]'
                      : 'border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-[#8d9e64]/40'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <MapPinned className="w-4 h-4 text-[#8d9e64]" />
                    <span className="font-semibold uppercase tracking-wider text-sm">The World</span>
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onTabChange('characters')}
                  className={`w-full flex items-center justify-between rounded-2xl border px-4 py-3 text-left transition-all ${
                    activeTab === 'characters'
                      ? 'border-[#8d9e64]/70 bg-[#8d9e64]/15 text-[#d3deb8]'
                      : 'border-zinc-800 bg-zinc-950/50 text-zinc-300 hover:border-[#8d9e64]/40'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Users className="w-4 h-4 text-[#8d9e64]" />
                    <span className="font-semibold uppercase tracking-wider text-sm">Characters</span>
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-zinc-800 bg-zinc-950/70 backdrop-blur-md p-4 shadow-xl">
              <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-zinc-400 mb-3">Index</div>

              <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
                {activeEntries.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => setSelectedEntryId(entry.id)}
                    className="w-full rounded-2xl border border-zinc-800 bg-zinc-900/40 px-3 py-3 text-left hover:border-[#8d9e64]/40 hover:bg-zinc-900 transition-colors"
                  >
                    <div className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#8d9e64] mb-1">
                      {lang === 'de' ? entry.eyebrowDe : entry.eyebrowEn}
                    </div>
                    <div className="text-sm font-semibold text-zinc-100 leading-snug">
                      {lang === 'de' ? entry.titleDe : entry.titleEn}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </aside>

          <div className="space-y-8">
            {activeTab === 'world' && (
              <div className="rounded-[28px] border border-[#8d9e64]/30 bg-[#121f1a]/80 backdrop-blur-md p-5 sm:p-6 shadow-2xl overflow-hidden">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#8d9e64] mb-2">The World Map</div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[#d3deb8] font-serif uppercase tracking-wide">
                      Interactive-Ready Map Layer
                    </h2>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#8d9e64]/30 bg-zinc-950/60 px-3 py-1.5 text-xs text-zinc-300">
                    <Sparkles className="w-3.5 h-3.5 text-[#8d9e64]" />
                    <span>Reserved for final illustrated map</span>
                  </div>
                </div>

                <div className="mt-5 relative min-h-[360px] rounded-[28px] border border-zinc-800 bg-[radial-gradient(circle_at_top,_rgba(141,158,100,0.2),_rgba(24,24,27,0.92)_55%,_rgba(9,9,11,1)_100%)] overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(141,158,100,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(141,158,100,0.06)_1px,transparent_1px)] bg-[size:44px_44px] pointer-events-none" />
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-zinc-950/10 to-zinc-950/60 pointer-events-none" />

                  <div className="absolute inset-x-8 top-8 text-center pointer-events-none">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-zinc-100">Tempelheim</h3>
                    <p className="mt-2 text-xs sm:text-sm text-zinc-300 max-w-2xl mx-auto leading-relaxed">
                      {lang === 'de'
                        ? 'Ova zona je pripremljena da kasnije primi finalnu nacrtanu mapu. Do tada, klik na region otvara njegov lore u fullscreen readeru.'
                        : 'This space is prepared for the final illustrated world map. Until then, each region hotspot already opens its lore in the fullscreen reader.'}
                    </p>
                  </div>

                  {mapHotspots.map((hotspot) => {
                    const region = REGIONS.find((entry) => entry.id === hotspot.id);
                    if (!region) return null;

                    return (
                      <button
                        key={hotspot.id}
                        onClick={() => openRegionEntry(hotspot.id)}
                        className="absolute -translate-x-1/2 -translate-y-1/2 group"
                        style={{ left: hotspot.left, top: hotspot.top }}
                      >
                        <span className="absolute inset-0 rounded-full bg-[#8d9e64]/30 blur-xl group-hover:bg-cyan-400/30 transition-colors" />
                        <span className="relative flex h-4 w-4 rounded-full border-2 border-[#d3deb8] bg-[#8d9e64] shadow-[0_0_18px_rgba(141,158,100,0.8)] group-hover:scale-110 transition-transform" />
                        <span className="relative mt-3 block rounded-full border border-zinc-700 bg-zinc-950/90 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-200 whitespace-nowrap">
                          {lang === 'de' ? region.nameDe : region.nameEn}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="rounded-[28px] border border-zinc-800 bg-zinc-950/60 backdrop-blur-md p-5 sm:p-6 shadow-2xl">
              <div className="flex items-center gap-3 mb-5">
                <ScrollText className="w-5 h-5 text-[#8d9e64]" />
                <div>
                  <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-zinc-400">Archive View</div>
                  <h2 className="text-2xl font-extrabold text-zinc-100 font-serif uppercase tracking-wide">{tabTitle}</h2>
                </div>
              </div>

              <div className="space-y-4">
                {activeEntries.map((entry) => (
                  <article
                    key={entry.id}
                    className="rounded-3xl border border-zinc-800 bg-[#121f1a]/55 hover:bg-[#121f1a]/75 hover:border-[#8d9e64]/40 transition-all p-5 sm:p-6 shadow-xl"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div>
                        <div className="text-[10px] font-mono uppercase tracking-[0.24em] text-[#8d9e64] mb-2">
                          {lang === 'de' ? entry.eyebrowDe : entry.eyebrowEn}
                        </div>
                        <h3 className="text-xl sm:text-2xl font-extrabold text-zinc-100 font-serif leading-tight">
                          {lang === 'de' ? entry.titleDe : entry.titleEn}
                        </h3>
                      </div>

                      <button
                        onClick={() => setSelectedEntryId(entry.id)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#8d9e64]/40 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#d3deb8] hover:bg-[#8d9e64]/10 transition-colors"
                      >
                        <span>Keep Reading</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="mt-4 text-sm sm:text-base text-zinc-300 leading-relaxed max-w-4xl">
                      {lang === 'de' ? entry.previewDe : entry.previewEn}
                      <span className="text-[#d3deb8] font-semibold"> ...Keep reading.</span>
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedEntry && (
        <div className="fixed inset-0 z-[140] bg-zinc-950/92 backdrop-blur-md p-4 sm:p-6">
          <div className="mx-auto flex h-full max-w-5xl flex-col rounded-[32px] border border-[#8d9e64]/35 bg-zinc-950 shadow-[0_30px_80px_rgba(0,0,0,0.85)] overflow-hidden">
            <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-5 sm:px-7 py-5">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#8d9e64] mb-2">
                  {lang === 'de' ? selectedEntry.eyebrowDe : selectedEntry.eyebrowEn}
                </div>
                <h3 className="text-2xl sm:text-4xl font-extrabold text-zinc-100 font-serif uppercase tracking-wide leading-tight">
                  {lang === 'de' ? selectedEntry.titleDe : selectedEntry.titleEn}
                </h3>
              </div>

              <button
                onClick={() => setSelectedEntryId(null)}
                aria-label="Close lore article"
                className="shrink-0 rounded-full border border-zinc-700 bg-zinc-900 p-2.5 text-zinc-300 hover:text-[#8d9e64] hover:border-[#8d9e64]/40 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 sm:px-7 py-6 sm:py-8">
              <div className="flex flex-wrap gap-2 mb-6">
                {(lang === 'de' ? selectedEntry.metaDe : selectedEntry.metaEn).map((meta) => (
                  <span
                    key={meta}
                    className="rounded-full border border-[#8d9e64]/30 bg-[#121f1a] px-3 py-1 text-[11px] font-mono uppercase tracking-[0.16em] text-[#d3deb8]"
                  >
                    {meta}
                  </span>
                ))}
              </div>

              <div className="space-y-5 text-sm sm:text-base leading-relaxed text-zinc-300 max-w-3xl">
                {(lang === 'de' ? selectedEntry.contentDe : selectedEntry.contentEn).map((paragraph, index) => (
                  <p key={`${selectedEntry.id}-${index}`}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
