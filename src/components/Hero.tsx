import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, ArrowDown } from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';
import { BookingForm } from './BookingForm';
import { translations, type Language } from '../i18n/translations';

interface HeroProps {
  currentLang: Language;
}

export const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  const shlokaRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  const t = translations[currentLang].hero;

  useEffect(() => {
    // GSAP Stagger animation for title & shloka
    if (shlokaRef.current) {
      const chars = shlokaRef.current.querySelectorAll('.shloka-char');
      gsap.fromTo(
        chars,
        { opacity: 0, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.05,
          stagger: 0.015,
          ease: 'power1.out',
          delay: 0.4,
        }
      );
    }

    if (titleRef.current) {
      gsap.fromTo(
        titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );
    }

    if (subtitleRef.current) {
      gsap.fromTo(
        subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.5 }
      );
    }
  }, [currentLang]);

  const handleScrollDown = () => {
    const mediaSection = document.getElementById('media');
    if (mediaSection) {
      mediaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      
      {/* Ambient background glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(243,202,107,0.06)_0%,rgba(5,10,18,0)_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Traditional/Sacred display + Audio HUD */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
            
            <div ref={subtitleRef} className="space-y-4">
              {/* Location Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF6EE] border border-[#8C6A1F]/30 shadow-sm">
                <MapPin size={13} className="text-[#B34700] animate-bounce" />
                <span className="text-xs md:text-sm font-bold tracking-wide text-[#1B1710]">
                  {t.locationPill}
                </span>
              </div>

              {/* Monogram or Bilingual Intro label */}
              <span className="block text-xs md:text-sm uppercase tracking-[0.2em] text-gold-liquid font-semibold">
                {t.badge}
              </span>
            </div>

            {/* Regal Shimmer Main Title */}
            <h1 
              ref={titleRef}
              className={`${currentLang === 'HI' ? 'font-devanagari' : 'font-english'} text-4xl md:text-5xl lg:text-6xl text-shimmer leading-[1.15] select-none font-bold drop-shadow-sm`}
            >
              {t.titleMain} <br />
              <span className="font-english font-medium text-2xl md:text-3xl lg:text-4xl text-[#1B1710] block mt-3">
                {t.titleSub}
              </span>
            </h1>

            {/* Sanskrit Shloka Character GSAP Reveal */}
            <div className="bg-[#FAF6EE]/80 border border-[#8C6A1F]/20 p-5 rounded-2xl max-w-xl shadow-sm relative overflow-hidden group">
              {/* Gold borders */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-gold-liquid/40" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-gold-liquid/40" />

              <p 
                ref={shlokaRef}
                className={`${currentLang === 'HI' ? 'font-devanagari' : 'font-sans'} text-base md:text-lg leading-relaxed text-[#B34700] font-semibold italic select-none`}
              >
                {t.shloka.split('').map((char, index) => (
                  <span 
                    key={index} 
                    className="shloka-char inline-block opacity-0"
                    style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                  >
                    {char}
                  </span>
                ))}
              </p>
              
              <span className="block text-[10px] uppercase tracking-widest text-gold-muted mt-2 select-none">
                — Shri Krishna Dhyana Shloka
              </span>
            </div>

            {/* Audio HUD */}
            <div className="w-full">
              <AudioVisualizer />
            </div>

          </div>

          {/* Right Column: Top-Mounted Booking Form */}
          <div id="booking-section" className="lg:col-span-5 w-full">
            <BookingForm currentLang={currentLang} />
          </div>

        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-1 cursor-pointer group" onClick={handleScrollDown}>
          <span className="text-[10px] uppercase tracking-[0.25em] text-gold-muted group-hover:text-gold-liquid transition-colors select-none font-semibold">
            Explore Melodies
          </span>
          <ArrowDown size={14} className="text-gold-liquid animate-bounce" />
        </div>

      </div>
    </section>
  );
};
