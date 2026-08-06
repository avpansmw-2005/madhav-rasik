import React, { useState, useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

interface GalleryImage {
  id: string;
  src: string;
  alt: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  { id: '1', src: '/award_perf1.jpg', alt: 'Live Stage Award & Kirtan Performance' },
  { id: '2', src: '/stage.jpeg', alt: 'Live Stage Kirtan Performance' },
  { id: '3', src: '/stage.png', alt: 'Outdoor Devotional Music Festival' },
  { id: '4', src: '/image12.jpeg', alt: 'Mata Rani Jagran & Bhentan' },
  { id: '5', src: '/image10.jpeg', alt: 'Shri Radha Naam Sankirtan' },
  { id: '6', src: '/image9.jpeg', alt: 'Shri Sundarkand Path Recitation' },
];

// Extend images array to provide seamless infinite wrapping with zero empty spaces
const EXTENDED_IMAGES = [...GALLERY_IMAGES, ...GALLERY_IMAGES];

interface GalleryProps {
  currentLang?: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ currentLang = 'EN' }) => {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  const t = translations[currentLang].gallery;

  // Responsive Breakpoint Listener (1 on Mobile, 2 on Tablet, 3 on Desktop)
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setVisibleCount(1);
      } else if (width < 1024) {
        setVisibleCount(2);
      } else {
        setVisibleCount(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto-rotate horizontal carousel every 5 seconds
  useEffect(() => {
    if (isHovered || selectedIndex !== null) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isHovered, selectedIndex]);

  // Keyboard navigation for modal lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') nextModalImage();
      if (e.key === 'ArrowLeft') prevModalImage();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex]);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  const nextModalImage = () => {
    setSelectedIndex((prev) => (prev !== null ? (prev + 1) % GALLERY_IMAGES.length : 0));
  };

  const prevModalImage = () => {
    setSelectedIndex((prev) => (prev !== null ? (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1) : 0));
  };

  // Mobile Touch Swipe Handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      nextSlide();
    } else if (distance < -40) {
      prevSlide();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Compute translateX percentage dynamically according to visibleCount
  const translatePercent = startIndex * (100 / visibleCount);

  return (
    <section id="gallery" className="pt-16 pb-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center mb-10">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#8C6A1F] font-bold block mb-3">
            {t.badge}
          </span>
          <h2 className={`${currentLang === 'HI' ? 'font-devanagari' : 'font-english'} text-4xl md:text-5xl text-shimmer select-none leading-tight mb-4`}>
            {t.title}
          </h2>
          <p className="font-sans text-sm md:text-base text-[#6E5C3B] max-w-xl mx-auto font-medium">
            {t.sub}
          </p>
        </div>

        {/* Dynamic Responsive Photo Cards Carousel */}
        <div 
          className="relative max-w-6xl mx-auto overflow-hidden px-2 py-4 select-none"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Sliding Track using extended images array */}
          <div 
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform gap-4 sm:gap-6"
            style={{
              transform: `translateX(calc(-${translatePercent}% - ${startIndex * 16}px))`,
            }}
          >
            {EXTENDED_IMAGES.map((img, idx) => {
              const originalIndex = idx % GALLERY_IMAGES.length;
              return (
                <div
                  key={`${img.id}-${idx}`}
                  onClick={() => setSelectedIndex(originalIndex)}
                  className="w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)] flex-shrink-0 group relative rounded-2xl overflow-hidden glass-panel border border-[#8C6A1F]/30 shadow-md cursor-pointer transform hover:-translate-y-2 hover:shadow-2xl transition-all duration-500 ease-out h-[340px] sm:h-[360px] md:h-[380px] bg-black/40"
                >
                  <img
                    src={img.src}
                    alt={img.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  
                  {/* Subtle Luxury Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A12]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* View Full Screen Button */}
                  <div className="absolute bottom-4 right-4 z-20">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedIndex(originalIndex);
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6EE]/95 hover:bg-[#8C6A1F] text-[#8C6A1F] hover:text-white text-[11px] font-bold transition-all duration-300 shadow-lg border border-[#8C6A1F]/40 cursor-pointer backdrop-blur-md"
                    >
                      <ZoomIn size={13} />
                      <span>View Full Screen</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              prevSlide();
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-[#FAF6EE] hover:bg-[#8C6A1F] text-[#8C6A1F] hover:text-white flex items-center justify-center shadow-xl border border-[#8C6A1F]/40 transition-all duration-300 cursor-pointer outline-none active:scale-95"
            aria-label="Previous Image"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              nextSlide();
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-[#FAF6EE] hover:bg-[#8C6A1F] text-[#8C6A1F] hover:text-white flex items-center justify-center shadow-xl border border-[#8C6A1F]/40 transition-all duration-300 cursor-pointer outline-none active:scale-95"
            aria-label="Next Image"
          >
            <ChevronRight size={24} />
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {GALLERY_IMAGES.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setStartIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer border border-[#8C6A1F]/30 ${
                  idx === startIndex ? 'w-8 bg-[#8C6A1F]' : 'w-2.5 bg-[#8C6A1F]/40 hover:bg-[#8C6A1F]/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Full Screen Lightbox Modal */}
        {selectedIndex !== null && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-10 select-none">
            <div 
              className="absolute inset-0 bg-[#050A12]/80 backdrop-blur-md transition-opacity duration-300" 
              onClick={() => setSelectedIndex(null)} 
            />

            <div className="relative z-10 max-w-5xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.8)] border border-[#8C6A1F]/40 flex items-center justify-center bg-black/80 p-2 md:p-4">
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                className="absolute top-5 right-5 z-40 w-11 h-11 rounded-full bg-[#1B1710]/90 hover:bg-[#8C6A1F] text-white border border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer outline-none shadow-2xl"
                aria-label="Close image viewer"
              >
                <X size={20} />
              </button>

              {/* Modal Previous Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prevModalImage();
                }}
                className="absolute left-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-[#1B1710]/80 hover:bg-[#8C6A1F] text-white border border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer outline-none shadow-2xl active:scale-95"
                aria-label="Previous full image"
              >
                <ChevronLeft size={24} />
              </button>

              {/* Modal Next Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  nextModalImage();
                }}
                className="absolute right-4 top-1/2 -translate-y-1/2 z-40 w-12 h-12 rounded-full bg-[#1B1710]/80 hover:bg-[#8C6A1F] text-white border border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer outline-none shadow-2xl active:scale-95"
                aria-label="Next full image"
              >
                <ChevronRight size={24} />
              </button>

              {/* Image */}
              <img
                src={GALLERY_IMAGES[selectedIndex].src}
                alt={GALLERY_IMAGES[selectedIndex].alt}
                className="w-full h-full max-h-[80vh] object-contain rounded-2xl"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
