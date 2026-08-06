import React, { useState, useEffect } from 'react';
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

interface GalleryProps {
  currentLang?: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ currentLang = 'EN' }) => {
  const [startIndex, setStartIndex] = useState(0);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [visibleCount, setVisibleCount] = useState(3);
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
    if (isHovered || selectedImage) return;

    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [isHovered, selectedImage]);

  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % GALLERY_IMAGES.length);
  };

  const prevSlide = () => {
    setStartIndex((prev) => (prev === 0 ? GALLERY_IMAGES.length - 1 : prev - 1));
  };

  // Compute translateX percentage dynamically according to visibleCount
  const translatePercent = (startIndex * (100 / visibleCount));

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

        {/* Dynamic Responsive Photo Cards Carousel (1 Phone, 2 Tablet, 3 Desktop) */}
        <div 
          className="relative max-w-6xl mx-auto overflow-hidden px-2 py-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Sliding Track */}
          <div 
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] will-change-transform gap-4 sm:gap-6"
            style={{
              transform: `translateX(calc(-${translatePercent}% - ${startIndex * 16}px))`,
            }}
          >
            {GALLERY_IMAGES.map((img) => (
              <div
                key={img.id}
                onClick={() => setSelectedImage(img)}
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
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(img);
                    }}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6EE]/95 hover:bg-[#8C6A1F] text-[#8C6A1F] hover:text-white text-[11px] font-bold transition-all duration-300 shadow-lg border border-[#8C6A1F]/40 cursor-pointer backdrop-blur-md"
                  >
                    <ZoomIn size={13} />
                    <span>View Full Screen</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Left Arrow Button */}
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FAF6EE] hover:bg-[#8C6A1F] text-[#8C6A1F] hover:text-white flex items-center justify-center shadow-xl border border-[#8C6A1F]/30 transition-all duration-300 cursor-pointer outline-none"
            aria-label="Previous Image"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-30 w-11 h-11 rounded-full bg-[#FAF6EE] hover:bg-[#8C6A1F] text-[#8C6A1F] hover:text-white flex items-center justify-center shadow-xl border border-[#8C6A1F]/30 transition-all duration-300 cursor-pointer outline-none"
            aria-label="Next Image"
          >
            <ChevronRight size={22} />
          </button>

          {/* Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {GALLERY_IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setStartIndex(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer border border-[#8C6A1F]/30 ${
                  idx === startIndex ? 'w-8 bg-[#8C6A1F]' : 'w-2.5 bg-[#8C6A1F]/40 hover:bg-[#8C6A1F]/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>

        {/* 40% Opacity Background Lightbox Pop-up */}
        {selectedImage && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-10">
            <div 
              className="absolute inset-0 bg-[#050A12]/40 backdrop-blur-md transition-opacity duration-300" 
              onClick={() => setSelectedImage(null)} 
            />

            <div className="relative z-10 max-w-5xl w-full max-h-[85vh] rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.5)] border border-[#8C6A1F]/30 flex items-center justify-center bg-black/60">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-5 right-5 z-30 w-12 h-12 rounded-full bg-[#1B1710]/80 hover:bg-[#8C6A1F] text-white border border-white/20 transition-all duration-300 flex items-center justify-center cursor-pointer outline-none shadow-xl"
                aria-label="Close image viewer"
              >
                <X size={20} />
              </button>

              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full max-h-[85vh] object-contain rounded-2xl"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
