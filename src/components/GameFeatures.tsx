import React, { useState } from 'react';
import { Globe, BookOpen, Zap, Cpu, MapPin, User, Shield, Sparkles, Compass, Swords, ChevronRight } from 'lucide-react';
import { Language } from '../types';
import { FEATURES, REGIONS, CHARACTERS, MAGIC_ABILITIES, BOSSES } from '../data/gameData';

interface GameFeaturesProps {
  lang: Language;
}

export const GameFeatures: React.FC<GameFeaturesProps> = ({ lang }) => {
  const [activeTab, setActiveTab] = useState<'features' | 'regions' | 'characters' | 'magic' | 'bosses'>('features');
  const [selectedRegionId, setSelectedRegionId] = useState<string>(REGIONS[0].id);
  const [selectedCharacterId, setSelectedCharacterId] = useState<string>(CHARACTERS[0].id);

  const selectedRegion = REGIONS.find((r) => r.id === selectedRegionId) || REGIONS[0];
  const selectedCharacter = CHARACTERS.find((c) => c.id === selectedCharacterId) || CHARACTERS[0];

  const getFeatureIcon = (iconName: string) => {
    switch (iconName) {
      case 'Globe': return <Globe className="w-6 h-6 text-[#8d9e64]" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-[#8d9e64]" />;
      case 'Zap': return <Zap className="w-6 h-6 text-[#8d9e64]" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#8d9e64]" />;
      default: return <Sparkles className="w-6 h-6 text-[#8d9e64]" />;
    }
  };

  return (
    <section id="features" className="py-20 bg-zinc-950 border-t border-[#8d9e64]/30 relative overflow-hidden">
      {/* Background Accent Glows */}
      <div className="absolute top-1/3 -left-32 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-[#8d9e64]/40 text-[#a4b57a] text-xs font-bold uppercase tracking-wider mb-3 shadow-lg shadow-[#8d9e64]/20">
            <Compass className="w-3.5 h-3.5 text-[#8d9e64]" />
            <span>{lang === 'de' ? 'Spieldesign & Lore Bible' : 'Game Design & Lore Bible'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] via-[#a4b57a] to-[#8d9e64] font-serif uppercase tracking-wide">
            {lang === 'de' ? 'Das Universum von Burden of Revenge' : 'The Universe of Burden of Revenge'}
          </h2>
          <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            {lang === 'de'
              ? 'Erforsche die weltbekannten Biome von Tempelheim, meistere das Magitech-Handschuh-System und entdecke die tiefe Story hinter dem Konflikt der Hirschwesen und Sylvaniten.'
              : 'Explore the hand-crafted biomes of Tempelheim, master Leopold\'s elemental Gauntlet magic, and unlearn imperial propaganda across Finn\'s journey.'}
          </p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 border-b border-zinc-800/80 pb-4">
          <button
            onClick={() => setActiveTab('features')}
            className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'features'
                ? 'bg-[#8d9e64] text-zinc-950 shadow-lg shadow-[#8d9e64]/30'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>{lang === 'de' ? 'Haupt-Mechaniken' : 'Core Innovations'}</span>
          </button>

          <button
            onClick={() => setActiveTab('regions')}
            className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'regions'
                ? 'bg-[#8d9e64] text-zinc-950 shadow-lg shadow-[#8d9e64]/30'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
            }`}
          >
            <MapPin className="w-4 h-4" />
            <span>{lang === 'de' ? 'Regionen & Welt' : '7 World Regions'}</span>
          </button>

          <button
            onClick={() => setActiveTab('characters')}
            className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'characters'
                ? 'bg-[#8d9e64] text-zinc-950 shadow-lg shadow-[#8d9e64]/30'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
            }`}
          >
            <User className="w-4 h-4" />
            <span>{lang === 'de' ? 'Charaktere' : 'Key Characters'}</span>
          </button>

          <button
            onClick={() => setActiveTab('magic')}
            className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'magic'
                ? 'bg-[#8d9e64] text-zinc-950 shadow-lg shadow-[#8d9e64]/30'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{lang === 'de' ? 'Everseed-Magie' : 'Everseed Magic'}</span>
          </button>

          <button
            onClick={() => setActiveTab('bosses')}
            className={`px-4 py-2.5 rounded-lg text-xs font-black uppercase tracking-wider transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'bosses'
                ? 'bg-[#8d9e64] text-zinc-950 shadow-lg shadow-[#8d9e64]/30'
                : 'bg-zinc-900/80 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800'
            }`}
          >
            <Swords className="w-4 h-4" />
            <span>{lang === 'de' ? 'Bosskämpfe' : 'Boss Encounters'}</span>
          </button>
        </div>

        {/* TAB 1: CORE FEATURES GRID */}
        {activeTab === 'features' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FEATURES.map((feature) => (
              <div
                key={feature.id}
                className="bg-zinc-900/60 border border-zinc-800 hover:border-[#8d9e64]/40 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:shadow-[#8d9e64]/10 group"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#8d9e64]/10 border border-[#8d9e64]/20 group-hover:bg-[#8d9e64] group-hover:text-zinc-950 transition-colors">
                    {getFeatureIcon(feature.icon)}
                  </div>
                  <div className="flex-1">
                    <span className="text-[10px] font-mono text-[#8d9e64] uppercase tracking-widest font-semibold">
                      {feature.highlight}
                    </span>
                    <h3 className="text-xl font-bold text-zinc-100 font-serif mt-0.5">
                      {lang === 'de' ? feature.titleDe : feature.titleEn}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                      {lang === 'de' ? feature.descriptionDe : feature.descriptionEn}
                    </p>
                    <p className="mt-3 text-xs text-zinc-400 italic border-l-2 border-[#8d9e64]/40 pl-3">
                      {lang === 'de' ? feature.detailDe : feature.detailEn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: REGIONS EXPLORER */}
        {activeTab === 'regions' && (
          <div id="regions" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Region List */}
            <div className="lg:col-span-5 space-y-2">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3 px-1">
                {lang === 'de' ? 'Regionen von Tempelheim' : 'Regions of Tempelheim'}
              </h3>
              {REGIONS.map((region) => (
                <button
                  key={region.id}
                  onClick={() => setSelectedRegionId(region.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    selectedRegionId === region.id
                      ? 'bg-[#8d9e64]/15 border-[#8d9e64] text-[#a4b57a] shadow-md'
                      : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                  }`}
                >
                  <div>
                    <div className="font-bold text-sm font-serif text-zinc-100">
                      {lang === 'de' ? region.nameDe : region.nameEn}
                    </div>
                    <div className="text-xs text-zinc-500 mt-0.5">{region.associatedEverseed}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedRegionId === region.id ? 'text-[#8d9e64]' : 'text-zinc-600'}`} />
                </button>
              ))}
            </div>

            {/* Region Detail Card */}
            <div className="lg:col-span-7 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
                  <div>
                    <span className="text-xs font-mono text-[#8d9e64] uppercase tracking-widest">
                      {selectedRegion.otherNames}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-100 font-serif">
                      {lang === 'de' ? selectedRegion.nameDe : selectedRegion.nameEn}
                    </h3>
                  </div>
                  <div className="px-3 py-1 rounded-full bg-zinc-800 text-[#a4b57a] border border-[#8d9e64]/30 text-xs font-mono">
                    {selectedRegion.colorTheme}
                  </div>
                </div>

                <div className="space-y-4 text-sm text-zinc-300">
                  <div>
                    <h4 className="text-xs font-bold text-[#8d9e64] uppercase tracking-wider mb-1">
                      {lang === 'de' ? 'Biome & Ästhetik' : 'Biome & Aesthetics'}
                    </h4>
                    <p className="leading-relaxed bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/60">
                      {lang === 'de' ? selectedRegion.biomeDe : selectedRegion.biomeEn}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-[#8d9e64] uppercase tracking-wider mb-1">
                      {lang === 'de' ? 'Bedeutung in der Story' : 'Story Significance'}
                    </h4>
                    <p className="leading-relaxed bg-zinc-950/60 p-3 rounded-lg border border-zinc-800/60">
                      {lang === 'de' ? selectedRegion.storyRoleDe : selectedRegion.storyRoleEn}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-[#8d9e64] uppercase tracking-wider mb-2">
                      {lang === 'de' ? 'Wichtige Orte' : 'Key Locations'}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {(lang === 'de' ? selectedRegion.locationsDe : selectedRegion.locationsEn).map((loc, idx) => (
                        <span key={idx} className="px-2.5 py-1 rounded-md bg-zinc-800 text-zinc-200 text-xs border border-zinc-700">
                          {loc}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CHARACTERS */}
        {activeTab === 'characters' && (
          <div id="characters" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-2">
              <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest mb-3 px-1">
                {lang === 'de' ? 'Schlüsselfiguren' : 'Key Characters'}
              </h3>
              {CHARACTERS.map((char) => (
                <button
                  key={char.id}
                  onClick={() => setSelectedCharacterId(char.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all flex items-center justify-between cursor-pointer ${
                    selectedCharacterId === char.id
                      ? 'bg-[#8d9e64]/15 border-[#8d9e64] text-[#a4b57a]'
                      : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
                  }`}
                >
                  <div>
                    <div className="font-bold text-base font-serif text-zinc-100">{char.name}</div>
                    <div className="text-xs text-zinc-400">{lang === 'de' ? char.roleDe : char.roleEn}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedCharacterId === char.id ? 'text-[#8d9e64]' : 'text-zinc-600'}`} />
                </button>
              ))}
            </div>

            <div className="lg:col-span-7 bg-zinc-900/80 border border-zinc-800 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="text-xs font-mono text-[#8d9e64] uppercase tracking-widest">
                  {lang === 'de' ? selectedCharacter.factionDe : selectedCharacter.factionEn}
                </span>
                <h3 className="text-3xl font-extrabold text-zinc-100 font-serif mt-1">
                  {selectedCharacter.name}
                </h3>
                <p className="text-sm text-[#a4b57a] font-serif mt-1">
                  {lang === 'de' ? selectedCharacter.roleDe : selectedCharacter.roleEn}
                </p>

                <div className="mt-6 space-y-4">
                  <p className="text-sm text-zinc-300 leading-relaxed bg-zinc-950/60 p-4 rounded-xl border border-zinc-800">
                    {lang === 'de' ? selectedCharacter.descriptionDe : selectedCharacter.descriptionEn}
                  </p>

                  <div className="p-4 rounded-xl bg-[#8d9e64]/10 border border-[#8d9e64]/30 italic text-[#d3deb8] text-sm font-serif">
                    "{lang === 'de' ? selectedCharacter.quoteDe : selectedCharacter.quoteEn}"
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: MAGIC ABILITIES */}
        {activeTab === 'magic' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MAGIC_ABILITIES.map((ability) => (
              <div
                key={ability.id}
                className="bg-zinc-900/70 border border-zinc-800 hover:border-[#8d9e64]/50 rounded-2xl p-6 transition-all"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2.5 py-1 rounded bg-[#8d9e64]/20 text-[#a4b57a] text-xs font-mono font-bold uppercase">
                    {ability.everseed} Seed
                  </span>
                  <span className="text-[10px] text-zinc-400 uppercase tracking-wider">{ability.type}</span>
                </div>
                <h3 className="text-xl font-bold text-zinc-100 font-serif">
                  {lang === 'de' ? ability.nameDe : ability.nameEn}
                </h3>
                <p className="mt-3 text-xs text-zinc-300 leading-relaxed">
                  {lang === 'de' ? ability.descriptionDe : ability.descriptionEn}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* TAB 5: BOSS ENCOUNTERS */}
        {activeTab === 'bosses' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {BOSSES.map((boss) => (
              <div
                key={boss.id}
                className="bg-zinc-900/70 border border-zinc-800 hover:border-[#8d9e64]/40 rounded-2xl p-6 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-mono text-[#8d9e64] uppercase tracking-wider">
                    {boss.region}
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-300">
                    {lang === 'de' ? boss.typeDe : boss.typeEn}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-zinc-100 font-serif">
                  {lang === 'de' ? boss.nameDe : boss.nameEn}
                </h3>
                <p className="mt-2 text-xs text-zinc-300 leading-relaxed">
                  {lang === 'de' ? boss.descriptionDe : boss.descriptionEn}
                </p>
                <div className="mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-xs">
                  <span className="text-zinc-500">{lang === 'de' ? 'Belohnung:' : 'Reward:'}</span>
                  <span className="font-semibold text-[#8d9e64]">
                    {lang === 'de' ? boss.rewardDe : boss.rewardEn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
