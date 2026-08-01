import React, { useState } from 'react';
import { MapPin, Trees, Zap, Compass, Sparkles, Shield, ChevronRight, Eye, Droplets, Flower2, Skull, Sun, Mountain } from 'lucide-react';
import { Language, Region } from '../types';
import { REGIONS } from '../data/gameData';

interface InteractiveMapProps {
  lang: Language;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({ lang }) => {
  const [selectedRegionId, setSelectedRegionId] = useState<string>('verdantis');

  const selectedRegion = REGIONS.find((r) => r.id === selectedRegionId) || REGIONS[1];

  const getRegionIcon = (id: string) => {
    switch (id) {
      case 'ivy-region':
        return Mountain;
      case 'verdantis':
        return Trees;
      case 'florsica':
        return Flower2;
      case 'hydrielle':
        return Droplets;
      case 'mycellix':
        return Skull;
      case 'sun-region':
        return Sun;
      case 'sylvanite-wildlands':
        return Sparkles;
      default:
        return MapPin;
    }
  };

  const getRegionColorClasses = (id: string) => {
    return 'from-[#8d9e64]/20 to-zinc-900/40 border-[#8d9e64]/50 text-[#a4b57a]';
  };

  return (
    <section id="regions" className="py-20 bg-zinc-950 border-t border-[#8d9e64]/30 relative overflow-hidden">
      {/* Background Glow Effects */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 -left-24 w-96 h-96 bg-[#8d9e64]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-zinc-900 border border-[#8d9e64]/40 text-[#a4b57a] text-xs font-bold uppercase tracking-wider mb-3 shadow-lg shadow-[#8d9e64]/20">
            <Compass className="w-3.5 h-3.5 text-[#8d9e64]" />
            <span>{lang === 'de' ? 'Interaktive Karte von Tempelheim' : 'Interactive Tempelheim World Map'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] via-[#a4b57a] to-[#8d9e64] font-serif uppercase tracking-wide">
            {lang === 'de' ? 'Die 7 Regionen von Tempelheim' : 'The 7 Vales of Tempelheim'}
          </h2>
          <p className="mt-4 text-zinc-300 text-sm sm:text-base leading-relaxed">
            {lang === 'de'
              ? 'Wähle eine Region auf der Karte, um ihre Biome, Everseed-Mächte, verborgenen Schreine und die Geschichte zu erkunden.'
              : 'Click any region on the interactive map below to explore its biomes, Everseed magic affinities, locations, and lore.'}
          </p>
        </div>

        {/* Map Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Visual Map Node Selector */}
          <div className="lg:col-span-7 bg-zinc-900/80 border border-[#8d9e64]/30 rounded-3xl p-6 shadow-2xl relative overflow-hidden">
            <div className="flex items-center justify-between mb-4 border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#a4b57a] uppercase tracking-widest">
                <MapPin className="w-4 h-4 text-[#8d9e64]" />
                <span>{lang === 'de' ? 'Kartennavigation (7 Biome)' : 'Map Navigation (7 Biomes)'}</span>
              </div>
              <span className="text-[11px] text-zinc-400 font-mono">
                {lang === 'de' ? 'Klicke zum Auswählen' : 'Click region node'}
              </span>
            </div>

            {/* Map Visual Representation Canvas */}
            <div className="relative min-h-[380px] sm:min-h-[440px] rounded-2xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 p-4 overflow-hidden flex flex-col justify-between">
              {/* Background Cartographic Lines */}
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#8d9e64_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
              
              {/* Region Nodes Layout */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 relative z-10 my-auto">
                {REGIONS.map((region) => {
                  const Icon = getRegionIcon(region.id);
                  const isSelected = region.id === selectedRegionId;
                  const colorClass = getRegionColorClasses(region.id);

                  return (
                    <button
                      key={region.id}
                      onClick={() => setSelectedRegionId(region.id)}
                      className={`p-3.5 rounded-xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between relative group ${
                        isSelected
                          ? `bg-gradient-to-br ${colorClass} ring-2 ring-[#8d9e64] shadow-xl scale-[1.03] z-20`
                          : 'bg-zinc-950/80 border-zinc-800/80 hover:border-[#8d9e64]/50 hover:bg-zinc-900/80'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className={`p-2 rounded-lg bg-zinc-900 border border-zinc-800 ${isSelected ? 'text-[#d3deb8]' : 'text-[#8d9e64]'}`}>
                          <Icon className="w-4 h-4" />
                        </div>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-[#8d9e64] animate-ping"></span>
                        )}
                      </div>

                      <div className="mt-3">
                        <h4 className="text-xs font-bold text-zinc-100 font-serif line-clamp-1 group-hover:text-[#a4b57a] transition-colors">
                          {lang === 'de' ? region.nameDe : region.nameEn}
                        </h4>
                        <p className="text-[10px] text-zinc-400 font-mono line-clamp-1 mt-0.5">
                          {region.otherNames}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Map Footer Compass Tag */}
              <div className="relative z-10 mt-4 pt-3 border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                <span className="flex items-center gap-1">
                  <Trees className="w-3.5 h-3.5 text-[#8d9e64]" />
                  <span>The Vales of Tempelheim</span>
                </span>
                <span className="text-[#8d9e64] font-semibold">
                  {lang === 'de' ? 'Unreal Engine 5 Biome' : 'Unreal Engine 5 Biomes'}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Detailed Region Spotlight Card */}
          <div className="lg:col-span-5 bg-gradient-to-b from-zinc-900/90 via-zinc-950 to-zinc-900/90 border border-[#8d9e64]/40 rounded-3xl p-6 shadow-2xl relative">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4">
              <span className="text-xs font-mono text-[#a4b57a] uppercase tracking-widest flex items-center gap-1.5">
                <Eye className="w-4 h-4 text-[#8d9e64]" />
                <span>{lang === 'de' ? 'Regionen-Details' : 'Region Spotlight'}</span>
              </span>
              <span className="px-2.5 py-0.5 rounded bg-zinc-900 text-[#a4b57a] border border-[#8d9e64]/30 text-[10px] font-mono">
                {selectedRegion.colorTheme}
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#d3deb8] to-[#8d9e64] font-serif">
              {lang === 'de' ? selectedRegion.nameDe : selectedRegion.nameEn}
            </h3>
            <p className="text-xs font-mono text-zinc-400 mt-1">
              {selectedRegion.otherNames}
            </p>

            {/* Everseed Affinity Banner */}
            <div className="mt-4 p-3 rounded-xl bg-zinc-950/80 border border-[#8d9e64]/30 flex items-center gap-3">
              <div className="p-2 rounded-lg bg-[#8d9e64]/20 text-[#a4b57a]">
                <Zap className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-mono text-zinc-400 uppercase block">
                  {lang === 'de' ? 'Everseed-Affinatät' : 'Associated Everseed'}
                </span>
                <span className="text-xs font-extrabold text-zinc-200">
                  {selectedRegion.associatedEverseed}
                </span>
              </div>
            </div>

            {/* Biome Description */}
            <div className="mt-4 space-y-2">
              <span className="text-xs font-bold text-[#8d9e64] uppercase font-mono block">
                {lang === 'de' ? 'Biom & Umgebung' : 'Biome & Environment'}
              </span>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
                {lang === 'de' ? selectedRegion.biomeDe : selectedRegion.biomeEn}
              </p>
            </div>

            {/* Narrative Story Role */}
            <div className="mt-4 space-y-2">
              <span className="text-xs font-bold text-[#8d9e64] uppercase font-mono block">
                {lang === 'de' ? 'Story-Bedeutung' : 'Narrative Role'}
              </span>
              <p className="text-xs text-zinc-300 leading-relaxed bg-zinc-950/60 p-3 rounded-xl border border-zinc-800/80">
                {lang === 'de' ? selectedRegion.storyRoleDe : selectedRegion.storyRoleEn}
              </p>
            </div>

            {/* Key Discoverable Locations */}
            <div className="mt-4 space-y-2">
              <span className="text-xs font-bold text-zinc-200 uppercase font-mono block">
                {lang === 'de' ? 'Wichtige Orte & Schreine' : 'Key Locations & Shrines'}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(lang === 'de' ? selectedRegion.locationsDe : selectedRegion.locationsEn).map((loc, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-zinc-950 text-[11px] font-medium text-zinc-300 border border-zinc-800/80 flex items-center gap-1.5"
                  >
                    <ChevronRight className="w-3 h-3 text-[#8d9e64] shrink-0" />
                    <span className="truncate">{loc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
