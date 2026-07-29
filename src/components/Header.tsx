import React, { useState, useEffect } from 'react';
import { Clock, Menu, X } from 'lucide-react';

export const Header: React.FC = () => {
  const [torontoTime, setTorontoTime] = useState('');
  const [vancouverTime, setVancouverTime] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-8 py-4 ${
        scrolled ? 'bg-peacock-dark/90 backdrop-blur-md shadow-lg border-b border-white/5' : 'bg-transparent'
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
        <nav className="hidden md:flex items-center gap-6 glass-panel rounded-full px-6 py-2.5 shadow-inner border border-gold-liquid/15 backdrop-blur-xl">
          <button 
            onClick={() => scrollToSection('media')} 
            className="text-xs font-semibold tracking-wider text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            Media Hub
          </button>
          <button 
            onClick={() => scrollToSection('gallery')} 
            className="text-xs font-semibold tracking-wider text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            Darshan Gallery
          </button>
          <button 
            onClick={() => scrollToSection('story')} 
            className="text-xs font-semibold tracking-wider text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            Our Story
          </button>
          
          <div className="w-[1px] h-4 bg-white/10" />

          {/* EST / PST Timezone Indicators */}
          <div className="flex items-center gap-3 text-[10px] font-semibold text-gold-muted">
            <Clock size={11} className="text-gold-liquid animate-pulse" />
            <span className="select-none uppercase tracking-wider">
              GTA: <strong className="text-ivory font-sans">{torontoTime}</strong>
            </span>
            <span className="select-none uppercase tracking-wider">
              GVA: <strong className="text-ivory font-sans">{vancouverTime}</strong>
            </span>
          </div>
        </nav>

        {/* Right: Quick Booking CTA with pulse glow border */}
        <div className="hidden md:block">
          <button
            onClick={() => scrollToSection('booking-section')}
            className="px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-transparent text-gold-liquid border border-gold-liquid hover:bg-gold-liquid hover:text-peacock-dark transition-all duration-300 shadow-[0_0_10px_rgba(243,202,107,0.1)] hover:shadow-[0_0_20px_rgba(243,202,107,0.4)] animate-glow-pulse cursor-pointer outline-none"
          >
            ⚡ Quick Booking
          </button>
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

          <div className="flex flex-col space-y-4">
            <button
              onClick={() => scrollToSection('media')}
              className="w-full py-3.5 bg-white/[0.02] border border-white/5 hover:border-gold-liquid/30 text-left px-5 rounded-xl text-sm font-semibold tracking-wider text-gold-liquid cursor-pointer outline-none"
            >
              Media Hub
            </button>
            <button
              onClick={() => scrollToSection('gallery')}
              className="w-full py-3.5 bg-white/[0.02] border border-white/5 hover:border-gold-liquid/30 text-left px-5 rounded-xl text-sm font-semibold tracking-wider text-gold-liquid cursor-pointer outline-none"
            >
              Darshan Gallery
            </button>
            <button
              onClick={() => scrollToSection('story')}
              className="w-full py-3.5 bg-white/[0.02] border border-white/5 hover:border-gold-liquid/30 text-left px-5 rounded-xl text-sm font-semibold tracking-wider text-gold-liquid cursor-pointer outline-none"
            >
              Our Story
            </button>
            <button
              onClick={() => scrollToSection('booking-section')}
              className="w-full py-4 bg-gradient-to-r from-gold-liquid to-gold-glow text-peacock-dark rounded-xl text-center text-xs font-bold uppercase tracking-widest cursor-pointer outline-none shadow-md"
            >
              ⚡ Request Booking
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
