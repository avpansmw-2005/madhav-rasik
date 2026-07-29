import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { MapPin, ArrowDown } from 'lucide-react';
import { AudioVisualizer } from './AudioVisualizer';
import { BookingForm } from './BookingForm';
import { ThreeCanvas } from './ThreeCanvas';

interface HeroProps {
  currentLang: 'EN' | 'HI';
}

export const Hero: React.FC<HeroProps> = ({ currentLang }) => {
  const shlokaRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);

  const shlokaText = "कस्तूरीतिलकं ललाटपटले वक्षःस्थले कौस्तुभम्। नासाग्रे वरमौक्तिकं करतले वेणुं करे कङ्कणम्॥";

  useEffect(() => {
    // GSAP animation for Main Title
    if (titleRef.current) {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 }
      );
    }

    // GSAP character reveal for Shloka
    if (shlokaRef.current) {
      const chars = shlokaRef.current.querySelectorAll('.shloka-char');
      gsap.fromTo(chars,
        { opacity: 0, y: 8, filter: 'blur(3px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.04,
          stagger: 0.015,
          ease: 'sine.out',
          delay: 0.8,
        }
      );
    }

    // GSAP reveal for subtitle/pill
    if (subtitleRef.current) {
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.5 }
      );
    }
  }, []);

  const handleScrollDown = () => {
    const mediaSection = document.getElementById('media');
    if (mediaSection) {
      mediaSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden">
      
      {/* 3D Flute & Sacred Geometry Canvas Background */}
      <ThreeCanvas />

      {/* Radial overlay for text readability */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,rgba(5,10,18,0.75)_0%,rgba(5,10,18,0.92)_80%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Traditional/Sacred display + Audio HUD */}
          <div className="lg:col-span-7 flex flex-col space-y-8 text-left">
            
            <div ref={subtitleRef} className="space-y-4">
              {/* Location Pill */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-gold-liquid/25 shadow-inner">
                <MapPin size={12} className="text-saffron animate-bounce" />
                <span className="text-[10px] md:text-xs font-semibold tracking-wider text-ivory">
                  📍 Canada • GTA, Vancouver & US Bookings
                </span>
              </div>

              {/* Monogram or Bilingual Intro label */}
              <span className="block text-xs md:text-sm uppercase tracking-[0.2em] text-gold-liquid font-semibold">
                {currentLang === 'EN' ? 'Spiritual Musician & Vocalist' : 'अध्यात्म स्वर साधक'}
              </span>
            </div>

            {/* Regal Shimmer Main Title */}
            <h1 
              ref={titleRef}
              className="font-devanagari text-4xl md:text-5xl lg:text-6xl text-shimmer leading-[1.15] select-none font-bold drop-shadow-md"
            >
              {currentLang === 'EN' ? (
                <>
                  सुरों में श्री कृष्ण <br />
                  <span className="font-english font-medium text-3xl md:text-4xl lg:text-5xl text-ivory block mt-3">
                    Devotional Melodies Dedicated to Lord Krishna
                  </span>
                </>
              ) : (
                <>
                  सुरों में श्री कृष्ण <br />
                  <span className="font-english font-medium text-3xl md:text-4xl lg:text-5xl text-ivory block mt-3">
                    परमात्मा की दिव्य ध्वनि
                  </span>
                </>
              )}
            </h1>

            {/* Sanskrit Shloka Character GSAP Reveal */}
            <div className="bg-white/[0.01] border border-white/5 p-5 rounded-2xl max-w-xl shadow-inner relative overflow-hidden group">
              {/* Gold borders */}
              <div className="absolute top-0 left-0 w-2.5 h-2.5 border-t border-l border-gold-liquid/30" />
              <div className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b border-r border-gold-liquid/30" />

              <p 
                ref={shlokaRef}
                className="font-devanagari text-base md:text-lg leading-relaxed text-gold-glow italic select-none"
              >
                {shlokaText.split('').map((char, index) => (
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
            <BookingForm />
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
