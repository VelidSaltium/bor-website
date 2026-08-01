import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types';

interface MediaGalleryProps {
  lang?: Language;
  onOpenTrailer?: () => void;
}

const GALLERY_IMAGES = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  url: `https://static.saltiumgames.com/resources/BOR/gallery/${i + 1}.jpg`,
}));

export const MediaGallery: React.FC<MediaGalleryProps> = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = scrollContainerRef.current.clientWidth * 0.75;
      scrollContainerRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  const handleNext = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! + 1) % GALLERY_IMAGES.length);
  }, [selectedIndex]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  }, [selectedIndex]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <section id="gallery" className="py-12 bg-zinc-950 border-t border-[#8d9e64]/30 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8d9e64]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-2 sm:px-4 lg:px-6 relative z-10">
        {/* Inline Carousel Container with Controls Outside */}
        <div className="flex items-center gap-2 sm:gap-4">
          {/* Scroll Left Button */}
          <button
            onClick={() => scroll('left')}
            className="flex-none p-2.5 sm:p-3 rounded-full bg-[#121f1a] text-[#a4b57a] hover:text-white border border-[#8d9e64]/50 hover:border-[#8d9e64] shadow-2xl transition-all cursor-pointer hover:scale-110 z-20"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Horizontal Scroll Row */}
          <div
            ref={scrollContainerRef}
            className="flex-1 flex gap-4 sm:gap-5 overflow-x-auto scrollbar-none snap-x snap-mandatory py-3 px-1 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {GALLERY_IMAGES.map((img, index) => (
              <div
                key={img.id}
                onClick={() => setSelectedIndex(index)}
                className="flex-none w-[75vw] sm:w-[42vw] md:w-[30vw] lg:w-[22vw] snap-start group relative rounded-xl overflow-hidden bg-[#121f1a] border border-[#8d9e64]/30 hover:border-[#8d9e64] shadow-[0_8px_20px_rgba(0,0,0,0.7)] hover:shadow-[0_12px_28px_rgba(18,31,26,0.9)] cursor-pointer transition-all duration-300 transform hover:-translate-y-1"
              >
                <div className="aspect-video w-full overflow-hidden relative flex items-center justify-center bg-[#0a120f]">
                  <img
                    src={img.url}
                    alt={`Screenshot ${img.id}`}
                    loading="lazy"
                    className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-105 filter brightness-100 contrast-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121f1a]/40 via-transparent to-transparent opacity-40 group-hover:opacity-10 transition-opacity pointer-events-none" />

                  {/* Hover Maximize Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/30 backdrop-blur-xs pointer-events-none">
                    <div className="p-2.5 rounded-full bg-[#121f1a]/90 text-[#a4b57a] border border-[#8d9e64]/60 shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Scroll Right Button */}
          <button
            onClick={() => scroll('right')}
            className="flex-none p-2.5 sm:p-3 rounded-full bg-[#121f1a] text-[#a4b57a] hover:text-white border border-[#8d9e64]/50 hover:border-[#8d9e64] shadow-2xl transition-all cursor-pointer hover:scale-110 z-20"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4 sm:p-8 animate-fadeIn">
          {/* Close Button */}
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-[#121f1a]/90 text-zinc-300 hover:text-white border border-[#8d9e64]/50 hover:border-[#8d9e64] transition-colors cursor-pointer shadow-xl"
            aria-label="Close modal"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Previous Button */}
          <button
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#121f1a]/90 text-[#a4b57a] hover:text-white border border-[#8d9e64]/50 hover:border-[#8d9e64] transition-all cursor-pointer shadow-xl hover:scale-110"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 p-3 rounded-full bg-[#121f1a]/90 text-[#a4b57a] hover:text-white border border-[#8d9e64]/50 hover:border-[#8d9e64] transition-all cursor-pointer shadow-xl hover:scale-110"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Active Image Container */}
          <div className="relative max-w-5xl w-full flex flex-col items-center">
            <div className="relative rounded-2xl overflow-hidden border border-[#8d9e64]/40 shadow-[0_20px_60px_rgba(0,0,0,0.95)] bg-[#121f1a]">
              <img
                src={GALLERY_IMAGES[selectedIndex].url}
                alt={`Screenshot ${GALLERY_IMAGES[selectedIndex].id}`}
                className="w-full max-h-[85vh] object-contain select-none"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};


