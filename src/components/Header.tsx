import React, { useState, useEffect } from 'react';
import { Clock, Menu, X, Mail, Phone, Globe } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

interface HeaderProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentLang, setLang }) => {
  const [torontoTime, setTorontoTime] = useState('');
  const [vancouverTime, setVancouverTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[currentLang].nav;

  // Dynamic Timezone calculation
  useEffect(() => {
    const updateTimes = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      };
      try {
        setTorontoTime(new Date().toLocaleString('en-US', { ...options, timeZone: 'America/Toronto' }));
        setVancouverTime(new Date().toLocaleString('en-US', { ...options, timeZone: 'America/Vancouver' }));
      } catch (e) {
        setTorontoTime('EST');
        setVancouverTime('PST');
      }
    };

    updateTimes();
    const interval = setInterval(updateTimes, 30000);
    return () => clearInterval(interval);
  }, []);

  // Scroll effect on header height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-8 py-3.5 ${
        scrolled 
          ? 'bg-[#FAF6EE]/40 backdrop-blur-xl shadow-md border-b border-[#8C6A1F]/20' 
          : 'bg-[#FAF6EE]/40 backdrop-blur-md border-b border-[#8C6A1F]/10'
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        
        {/* Left: Monogram / Logo */}
        <div className="flex flex-col cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <span className="font-english text-lg md:text-xl font-bold tracking-widest text-gold-liquid hover:text-gold-glow transition-colors duration-300">
            RADHE GOVIND
          </span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-gold-muted font-semibold mt-0.5">
            Sangeet
          </span>
        </div>

        {/* Center: Floating pill menu */}
        <nav className="hidden md:flex items-center gap-5 glass-panel rounded-full px-6 py-2 shadow-inner border border-gold-liquid/15 backdrop-blur-xl">
          <button 
            onClick={() => scrollToSection('media')} 
            className="text-xs font-semibold tracking-wider text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            {t.music}
          </button>
          <button 
            onClick={() => scrollToSection('gallery')} 
            className="text-xs font-semibold tracking-wider text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            {t.gallery}
          </button>
          <button 
            onClick={() => scrollToSection('story')} 
            className="text-xs font-semibold tracking-wider text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            {t.story}
          </button>
          
          <div className="w-[1px] h-4 bg-white/10" />

          {/* EST / PST Timezone Indicators */}
          <div className="flex items-center gap-3 text-[10px] font-semibold text-gold-muted">
            <Clock size={11} className="text-gold-liquid animate-pulse" />
            <span className="select-none uppercase tracking-wider">
              {t.torontoTime}: <strong className="text-ivory font-sans">{torontoTime}</strong>
            </span>
            <span className="select-none uppercase tracking-wider">
              {t.vancouverTime}: <strong className="text-ivory font-sans">{vancouverTime}</strong>
            </span>
          </div>

          <div className="w-[1px] h-4 bg-white/10" />

          {/* Language Switcher Button Group */}
          <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-0.5">
            <button
              onClick={() => setLang('EN')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                currentLang === 'EN'
                  ? 'bg-gold-liquid text-peacock-dark shadow-sm'
                  : 'text-gold-muted hover:text-ivory'
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang('HI')}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                currentLang === 'HI'
                  ? 'bg-gold-liquid text-peacock-dark shadow-sm'
                  : 'text-gold-muted hover:text-ivory'
              }`}
            >
              HI
            </button>
          </div>
        </nav>

        {/* Right: Contact icons + YT, Insta, FB Icons ONLY */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Email — icon only with tooltip */}
          <div className="relative group">
            <a
              href="mailto:madhavrasikofficial1@gmail.com"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-gold-liquid/25 text-gold-liquid hover:text-ivory hover:border-gold-liquid hover:bg-gold-liquid/15 transition-all duration-300 backdrop-blur-md flex-shrink-0"
              aria-label="Email madhavrasikofficial1@gmail.com"
            >
              <Mail size={14} />
            </a>
            {/* Tooltip */}
            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-[#1B1710]/90 backdrop-blur-md border border-gold-liquid/20 text-[11px] font-medium text-ivory whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-lg">
              madhavrasikofficial1@gmail.com
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#1B1710]/90 border-t border-l border-gold-liquid/20 rotate-45" />
            </div>
          </div>

          {/* Phone — icon only with tooltip */}
          <div className="relative group">
            <a
              href="tel:+14376555535"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-white/5 border border-gold-liquid/25 text-gold-liquid hover:text-ivory hover:border-gold-liquid hover:bg-gold-liquid/15 transition-all duration-300 backdrop-blur-md flex-shrink-0"
              aria-label="Call +1 (437) 655-5535"
            >
              <Phone size={14} />
            </a>
            {/* Tooltip */}
            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-[#1B1710]/90 backdrop-blur-md border border-gold-liquid/20 text-[11px] font-medium text-ivory whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-lg">
              +1 (437) 655-5535
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#1B1710]/90 border-t border-l border-gold-liquid/20 rotate-45" />
            </div>
          </div>

          {/* YouTube Icon (Real Colored) */}
          <a
            href="https://www.youtube.com/@madhav_rasik"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-[#FF0000] flex items-center justify-center text-white shadow-[0_0_10px_rgba(255,0,0,0.35)] hover:shadow-[0_0_18px_rgba(255,0,0,0.75)] hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="YouTube @Madhav_Rasik"
            aria-label="YouTube Channel"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
          </a>

          {/* Instagram Icon (Real Colored) */}
          <a
            href="https://www.instagram.com/madhav_rasik__official"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-[0_0_10px_rgba(220,39,67,0.35)] hover:shadow-[0_0_18px_rgba(220,39,67,0.75)] hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="Instagram @madhav_rasik__official"
            aria-label="Instagram Profile"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* Facebook Icon (Real Colored) */}
          <a
            href="https://www.facebook.com/Radhavaa"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-[#1877F2] flex items-center justify-center text-white shadow-[0_0_10px_rgba(24,119,242,0.35)] hover:shadow-[0_0_18px_rgba(24,119,242,0.75)] hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="Facebook @Radhavaa"
            aria-label="Facebook Profile"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-gold-liquid hover:text-gold-glow p-1 focus:outline-none cursor-pointer"
          aria-label="Toggle mobile menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[65px] bg-peacock-dark/95 backdrop-blur-xl z-40 flex flex-col p-6 space-y-6 border-t border-white/5">
          {/* Timezone for mobile */}
          <div className="flex items-center justify-center gap-4 bg-white/[0.02] border border-white/5 py-3 rounded-xl text-xs font-semibold text-gold-muted">
            <Clock size={12} className="text-gold-liquid" />
            <span>Toronto: <strong className="text-ivory font-sans">{torontoTime}</strong></span>
            <span className="w-[1px] h-3 bg-white/10" />
            <span>Surrey: <strong className="text-ivory font-sans">{vancouverTime}</strong></span>
          </div>

          <div className="flex flex-col space-y-3">
            <a
              href="mailto:madhavrasikofficial1@gmail.com"
              className="flex items-center gap-3 p-3 bg-white/[0.03] border border-white/5 rounded-xl text-xs font-medium text-ivory hover:text-gold-liquid"
            >
              <Mail size={16} className="text-gold-liquid" />
              <span>madhavrasikofficial1@gmail.com</span>
            </a>
            <a
              href="tel:+14376555535"
              className="flex items-center gap-3 p-3 bg-white/[0.03] border border-white/5 rounded-xl text-xs font-medium text-ivory hover:text-gold-liquid"
            >
              <Phone size={16} className="text-gold-liquid" />
              <span>+1 (437) 655-5535</span>
            </a>
            <div className="flex items-center gap-3 pt-1">
              <a
                href="https://www.youtube.com/@madhav_rasik"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#FF0000] text-white text-xs font-semibold shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
                <span>YouTube</span>
              </a>
              <a
                href="https://www.instagram.com/madhav_rasik__official"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] text-white text-xs font-semibold shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
                <span>Instagram</span>
              </a>
              <a
                href="https://www.facebook.com/Radhavaa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#1877F2] text-white text-xs font-semibold shadow-md"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                <span>Facebook</span>
              </a>
            </div>
            {/* Mobile Language Toggle */}
            <div className="flex items-center justify-between p-3 bg-white/[0.03] border border-white/5 rounded-xl text-xs font-semibold text-gold-muted">
              <span className="flex items-center gap-2 text-ivory">
                <Globe size={15} className="text-gold-liquid" />
                <span>Language / भाषा:</span>
              </span>
              <div className="flex items-center bg-white/5 border border-white/10 rounded-full p-0.5">
                <button
                  onClick={() => setLang('EN')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                    currentLang === 'EN'
                      ? 'bg-gold-liquid text-peacock-dark shadow-sm'
                      : 'text-gold-muted hover:text-ivory'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setLang('HI')}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                    currentLang === 'HI'
                      ? 'bg-gold-liquid text-peacock-dark shadow-sm'
                      : 'text-gold-muted hover:text-ivory'
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <button
              onClick={() => scrollToSection('media')}
              className="w-full py-3 bg-white/[0.02] border border-white/5 hover:border-gold-liquid/30 text-left px-5 rounded-xl text-sm font-semibold tracking-wider text-gold-liquid cursor-pointer outline-none"
            >
              {t.music}
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="w-full py-3 bg-white/[0.02] border border-white/5 hover:border-gold-liquid/30 text-left px-5 rounded-xl text-sm font-semibold tracking-wider text-gold-liquid cursor-pointer outline-none"
            >
              {t.gallery}
            </button>
            <button
              onClick={() => scrollToSection('story')}
              className="w-full py-3 bg-white/[0.02] border border-white/5 hover:border-gold-liquid/30 text-left px-5 rounded-xl text-sm font-semibold tracking-wider text-gold-liquid cursor-pointer outline-none"
            >
              {t.story}
            </button>
            <button
              onClick={() => scrollToSection('booking-section')}
              className="w-full py-3.5 bg-gradient-to-r from-gold-liquid to-gold-glow text-peacock-dark rounded-xl text-center text-xs font-bold uppercase tracking-widest cursor-pointer outline-none shadow-md"
            >
              ⚡ {t.booking}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
