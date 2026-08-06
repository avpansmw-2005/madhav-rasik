import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Heart, Sparkles, Music, Users, Globe, ArrowRight } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

gsap.registerPlugin(ScrollTrigger);

interface BioAndLyricsProps {
  currentLang?: Language;
}

export const BioAndLyrics: React.FC<BioAndLyricsProps> = ({ currentLang = 'EN' }) => {
  const imageRef = useRef<HTMLDivElement>(null);
  const imageInnerRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLSpanElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);
  const paragraphRefs = useRef<(HTMLParagraphElement | null)[]>([]);
  const quoteRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const decorativeOrbsRef = useRef<(HTMLDivElement | null)[]>([]);

  const t = translations[currentLang].bio;

  // Stats data for the bio section
  const statsData = [
    { icon: Heart, value: '15+', label: currentLang === 'EN' ? 'Years of Seva' : 'वर्षों की सेवा', color: 'text-saffron' },
    { icon: Music, value: '500+', label: currentLang === 'EN' ? 'Kirtan Events' : 'संकीर्तन कार्यक्रम', color: 'text-emerald' },
    { icon: Users, value: '124K+', label: currentLang === 'EN' ? 'YouTube Subscribers' : 'यूट्यूब रसिक', color: 'text-red-500' },
    { icon: Globe, value: '50+', label: currentLang === 'EN' ? 'Cities & Temples' : 'नगर एवं मंदिर', color: 'text-gold-liquid' },
  ];

  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Master timeline for the entire section
      gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      });

      // Animate decorative orbs
      gsap.to(decorativeOrbsRef.current[0], {
        x: -50,
        y: -30,
        rotation: 15,
        duration: 20,
        ease: 'none',
        repeat: -1,
        yoyo: true
      });

      gsap.to(decorativeOrbsRef.current[1], {
        x: 40,
        y: 50,
        rotation: -10,
        duration: 25,
        ease: 'none',
        repeat: -1,
        yoyo: true
      });

      // Badge animation
      if (badgeRef.current) {
        gsap.fromTo(badgeRef.current,
          { opacity: 0, x: -30 },
          { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
        );
      }

      // Title animation with character stagger
      if (titleRef.current) {
        gsap.fromTo(titleRef.current,
          { opacity: 0, y: 40 },
          { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out', delay: 0.2 }
        );
      }

      // Subtitle animation
      if (subtitleRef.current) {
        gsap.fromTo(subtitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power2.out', delay: 0.4 }
        );
      }

      // Paragraphs stagger animation
      paragraphRefs.current.forEach((ref, index) => {
        if (ref) {
          gsap.fromTo(ref,
            { opacity: 0, y: 25 },
            { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 0.6 + index * 0.15 }
          );
        }
      });

      // Quote animation
      if (quoteRef.current) {
        gsap.fromTo(quoteRef.current,
          { opacity: 0, scale: 0.95, y: 20 },
          { opacity: 1, scale: 1, y: 0, duration: 1, ease: 'elastic.out(1, 0.5)', delay: 1.4 }
        );
      }

      // Locations animation
      if (locationsRef.current) {
        gsap.fromTo(locationsRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out', delay: 1.6 }
        );
      }

      // Stats stagger animation
      statsRef.current.forEach((ref, index) => {
        if (ref) {
          gsap.fromTo(ref,
            { opacity: 0, y: 30, scale: 0.9 },
            { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: 'back.out(1.7)', delay: 1.8 + index * 0.1 }
          );
        }
      });

      // Image parallax and reveal
      if (imageRef.current && imageInnerRef.current) {
        // Initial reveal
        gsap.fromTo(imageInnerRef.current,
          { opacity: 0, scale: 1.1, rotation: 2 },
          { opacity: 1, scale: 1, rotation: 0, duration: 1.5, ease: 'power3.out', delay: 0.3 }
        );

        // Parallax on scroll
        gsap.to(imageInnerRef.current, {
          yPercent: 15,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });

        // Subtle rotation on scroll
        gsap.to(imageInnerRef.current, {
          rotation: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          }
        });
      }

      // Magnetic hover effect for image container
      const imageContainer = imageRef.current;
      if (imageContainer) {
        const handleMouseMove = (e: MouseEvent) => {
          const rect = imageContainer.getBoundingClientRect();
          const x = e.clientX - rect.left - rect.width / 2;
          const y = e.clientY - rect.top - rect.height / 2;

          gsap.to(imageInnerRef.current, {
            x: x * 0.08,
            y: y * 0.08,
            rotationY: x * 0.02,
            rotationX: -y * 0.02,
            duration: 0.4,
            ease: 'power2.out'
          });
        };

        const handleMouseLeave = () => {
          gsap.to(imageInnerRef.current, {
            x: 0,
            y: 0,
            rotationY: 0,
            rotationX: 0,
            duration: 0.8,
            ease: 'elastic.out(1, 0.5)'
          });
        };

        imageContainer.addEventListener('mousemove', handleMouseMove);
        imageContainer.addEventListener('mouseleave', handleMouseLeave);

        return () => {
          imageContainer.removeEventListener('mousemove', handleMouseMove);
          imageContainer.removeEventListener('mouseleave', handleMouseLeave);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [currentLang]);

  const addParagraphRef = (index: number) => (el: HTMLParagraphElement | null) => {
    paragraphRefs.current[index] = el;
  };

  const addStatRef = (index: number) => (el: HTMLDivElement | null) => {
    statsRef.current[index] = el;
  };

  const addOrbRef = (index: number) => (el: HTMLDivElement | null) => {
    decorativeOrbsRef.current[index] = el;
  };

  return (
    <section ref={sectionRef} id="story" className="py-12 md:py-16 lg:py-20 bg-[#FBF6EA] relative overflow-hidden border-t border-[#8C6A1F]/15">

      {/* Decorative Background Orbs - Animated */}
      <div
        ref={addOrbRef(0)}
        className="absolute top-1/4 left-0 w-[600px] h-[600px] rounded-full bg-gold-liquid/5 blur-[150px] pointer-events-none"
        style={{ filter: 'blur(150px)' }}
        aria-hidden="true"
      />
      <div
        ref={addOrbRef(1)}
        className="absolute bottom-1/4 right-0 w-[500px] h-[500px] rounded-full bg-emerald-hover/5 blur-[150px] pointer-events-none"
        style={{ filter: 'blur(150px)' }}
        aria-hidden="true"
      />

      {/* Subtle geometric pattern overlay */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23F3CA6B\' fill-opacity=\'0.02\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 36v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 6V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] opacity-50 pointer-events-none" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">

          {/* LEFT COLUMN: IMAGE WITH ADVANCED EFFECTS */}
          <div className="lg:col-span-6 relative" ref={imageRef}>
            {/* Floating Gold Accent Lines - Top Left */}
            <div className="absolute -top-6 -left-6 w-24 h-24 border-t-2 border-l-2 border-gold-liquid/30 rounded-tl-3xl pointer-events-none" />
            {/* Floating Gold Accent Lines - Bottom Right */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 border-b-2 border-r-2 border-gold-liquid/30 rounded-br-3xl pointer-events-none" />

            {/* Ambient glow behind image */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold-liquid/10 via-transparent to-emerald-hover/5 rounded-3xl blur-3xl -z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-700" aria-hidden="true" />

            {/* Main Image Container with 3D transparent floating effect */}
            <div
              ref={imageInnerRef}
              className="relative w-full aspect-[4/5] flex items-center justify-center cursor-pointer group"
              role="img"
              aria-label={currentLang === 'EN' ? 'Madhav Rasik offering devotional kirtan seva' : 'माधव रसिक भक्ति संकीर्तन सेवा अर्पित करते हुए'}
            >
              {/* Radial ambient background glow for 3D depth */}
              <div className="absolute inset-0 bg-radial-glow from-gold-liquid/25 via-saffron/10 to-transparent blur-3xl rounded-full transform group-hover:scale-110 transition-transform duration-700 pointer-events-none" />

              {/* No-background PNG with lightweight GPU acceleration */}
              <img
                src="/image11-nobg.png"
                alt="Madhav Rasik Devotional Vocalist"
                className="relative z-10 w-full h-auto max-h-[580px] object-contain transition-transform duration-500 ease-out group-hover:scale-[1.02] will-change-transform"
                loading="eager"
              />

              {/* Gold shimmer border animation */}
              <div className="absolute inset-0 border border-transparent rounded-3xl pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-r from-gold-liquid via-gold-glow to-gold-liquid opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ backgroundSize: '200% 100%' }}>
                  <style>{`
                    @keyframes border-shine {
                      to { background-position: 200% center; }
                    }
                    .group:hover & { animation: border-shine 3s linear infinite; }
                  `}</style>
                </div>
              </div>

              {/* Floating spiritual symbols overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="flex flex-col items-center gap-4">
                  <Music size={32} className="text-gold-liquid/90 drop-shadow-lg animate-pulse" />
                  <Heart size={24} className="text-saffron/90 drop-shadow-lg animate-pulse" style={{ animationDelay: '0.3s' }} />
                  <Sparkles size={20} className="text-emerald/90 drop-shadow-lg animate-pulse" style={{ animationDelay: '0.6s' }} />
                </div>
              </div>

              {/* Bottom-left badge on image */}
              <div className="absolute bottom-6 left-6 glass-panel px-4 py-3 rounded-xl border border-gold-liquid/30 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gold-liquid/20 border border-gold-liquid/30 flex items-center justify-center">
                    <Music size={16} className="text-gold-liquid" />
                  </div>
                  <div>
                    <p className="font-english text-xs uppercase tracking-widest text-gold-liquid font-bold">
                      {currentLang === 'EN' ? 'Live Kirtan Seva' : 'लाइव कीर्तन सेवा'}
                    </p>
                    <p className="font-sans text-[10px] text-ivory/70">
                      {currentLang === 'EN' ? 'Shri Radha Naam Sankirtan' : 'श्री राधा नाम संकीर्तन'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating stat badges around image */}
            <div className="absolute -top-4 -right-4 md:-top-6 md:-right-6 hidden lg:block">
              <div className="glass-panel-heavy px-4 py-3 rounded-2xl border border-gold-liquid/20 shadow-lg animate-float-slow">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-saffron/20 flex items-center justify-center">
                    <Heart size={14} className="text-saffron" />
                  </div>
                  <span className="font-english text-xs md:text-sm font-bold text-gold-liquid">15+ Years</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 md:-bottom-6 md:-left-6 hidden lg:block">
              <div className="glass-panel-heavy px-4 py-3 rounded-2xl border border-emerald/20 shadow-lg animate-float" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-emerald/20 flex items-center justify-center">
                    <Music size={14} className="text-emerald" />
                  </div>
                  <span className="font-english text-xs md:text-sm font-bold text-emerald">500+ Events</span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: BIO CONTENT */}
          <div className="lg:col-span-6 lg:pl-8 xl:pl-12 flex flex-col justify-center min-h-[500px]">

            {/* Section Badge */}
            <span ref={badgeRef} className="inline-block text-[11px] uppercase tracking-[0.3em] text-gold-liquid font-bold mb-6 select-none">
              {t.badge}
            </span>

            {/* Main Title with Shimmer Effect */}
            <h2
              ref={titleRef}
              className={`${currentLang === 'HI' ? 'font-devanagari' : 'font-english'} text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-shimmer leading-[1.1] select-none font-bold mb-6 drop-shadow-[0_4px_20px_rgba(243,202,107,0.3)]`}
            >
              {t.title}
            </h2>

            {/* Subtitle */}
            <h3 ref={subtitleRef} className="font-english text-lg md:text-xl text-gold-liquid tracking-wider font-semibold mb-10">
              {currentLang === 'EN' ? "The Journey of Faith & Music" : "संगीत एवं भक्ति साधना"}
            </h3>

            {/* Bio Paragraphs with stagger animation */}
            <div className="space-y-5 md:space-y-6 text-base md:text-lg text-[#6E5C3B] leading-relaxed font-sans mb-10">
              <p ref={addParagraphRef(0)} className="text-[#1B1710] font-normal">{t.p1}</p>
              <p ref={addParagraphRef(1)} className="text-[#1B1710] font-normal">{t.p2}</p>
              <p ref={addParagraphRef(2)} className="text-[#1B1710] font-normal">{t.p3}</p>
              <p ref={addParagraphRef(3)} className="text-[#1B1710] font-normal">{t.p4}</p>
              <p ref={addParagraphRef(4)} className="text-[#1B1710] font-normal">{t.p5}</p>

              {/* Divine Quote */}
              <div
                ref={quoteRef}
                className="relative mt-8 border-l-4 border-gold-liquid pl-6 py-5 bg-gradient-to-r from-gold-liquid/10 via-transparent to-saffron/10 rounded-r-2xl font-devanagari text-base md:text-lg leading-relaxed shadow-sm border border-y border-r border-[#8C6A1F]/20"
              >
                {/* Quote marks decoration */}
                <span className="absolute -top-3 -left-2 text-5xl text-gold-liquid/40 font-serif select-none">"</span>
                <span className="absolute bottom-3 right-2 text-5xl text-gold-liquid/40 font-serif select-none">"</span>

                <p className="relative z-10 text-[#B34700] font-semibold italic">{t.quote}</p>

                {/* Shimmer line under quote */}
                <div className="absolute bottom-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-gold-liquid/50 to-transparent" />
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 md:gap-6 mb-10" role="list" aria-label={currentLang === 'EN' ? 'Divine service statistics' : 'दिव्य सेवा आंकड़े'}>
              {statsData.map((stat, index) => (
                <div
                  key={index}
                  ref={addStatRef(index)}
                  className="glass-panel-heavy p-4 md:p-5 rounded-2xl border border-white/5 hover:border-gold-liquid/30 transition-all duration-300 group cursor-pointer"
                  role="listitem"
                >
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 ${stat.color} bg-current/15 border border-current/30`}>
                      <stat.icon size={20} className="stroke-2" strokeWidth={2} />
                    </div>
                    <div className="min-w-0">
                      <div className="font-english text-xl md:text-2xl font-bold text-[#8C6A1F] leading-none">{stat.value}</div>
                      <div className="text-[10px] md:text-xs uppercase tracking-wider text-[#6E5C3B] font-semibold mt-1">{stat.label}</div>
                    </div>
                  </div>
                  {/* Hover shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-r from-gold-liquid/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
                </div>
              ))}
            </div>

            {/* Locations / Service Areas */}
            <div ref={locationsRef} className="glass-panel px-5 py-4 rounded-2xl border border-gold-liquid/20">
              <div className="flex flex-wrap items-center gap-3 md:gap-4">
                <MapPin size={16} className="text-gold-liquid flex-shrink-0" />
                <span className="text-xs font-semibold text-gold-liquid uppercase tracking-wider flex-shrink-0">
                  {currentLang === 'EN' ? 'Serving:' : 'सेवारत:'}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {['GTA', 'VAN', 'CGY', 'MTL', 'OTT', 'VRN'].map((city, i) => (
                    <span
                      key={city}
                      className="px-3 py-1.5 rounded-full bg-gold-liquid/10 border border-gold-liquid/20 text-[10px] font-bold text-gold-liquid transition-all duration-200 hover:bg-gold-liquid hover:text-peacock-dark cursor-default"
                      style={{ transitionDelay: `${i * 50}ms` }}
                    >
                      {city}
                    </span>
                  ))}
                </div>
                <span className="text-xs text-gold-muted/70 ml-2 hidden sm:inline">
                  {currentLang === 'EN' ? '& across North America, Vrindavan & Worldwide' : 'एवं उत्तर अमेरिका, वृंदावन एवं विश्वभर में'}
                </span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <a
                href="#booking"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-gradient-to-r from-gold-liquid via-gold-glow to-gold-liquid text-peacock-dark text-[11px] uppercase font-bold tracking-widest hover:scale-105 hover:shadow-[0_10px_40px_rgba(243,202,107,0.4)] transition-all duration-300 shadow-lg cursor-pointer select-none"
                style={{ backgroundSize: '200% 100%' }}
              >
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                {currentLang === 'EN' ? 'Reserve Kirtan Seva' : 'कीर्तन सेवा आमंत्रित करें'}
              </a>
              <a
                href="https://www.youtube.com/@madhav_rasik"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-7 py-4 rounded-full glass-panel-heavy border border-white/10 hover:border-gold-liquid/50 text-ivory text-[11px] uppercase font-bold tracking-widest hover:bg-gold-liquid/10 transition-all duration-300 cursor-pointer select-none"
              >
                <svg className="w-5 h-5 text-red-500" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.166 3.166 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.166 3.166 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.166 3.166 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.166 3.166 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM12 17c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6zm0-10c-2.209 0-4 1.791-4 4s1.791 4 4 4 4-1.791 4-4-1.791-4-4-4zm0 6c-1.105 0-2-.895-2-2s.895-2 2-2 2 .895 2 2-.895 2-2 2z"/>
                </svg>
                {currentLang === 'EN' ? 'Watch Live Kirtans' : 'लाइव कीर्तन देखें'}
              </a>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};