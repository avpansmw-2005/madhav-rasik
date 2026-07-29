import React, { useState } from 'react';
import { Music } from 'lucide-react';

interface FooterProps {
  currentLang: 'EN' | 'HI';
  setLang: (lang: 'EN' | 'HI') => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, setLang }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('bookings@radhegovindsangeet.ca');
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <footer className="bg-peacock-dark border-t border-white/5 py-12 md:py-16 relative overflow-hidden select-none">
      
      {/* Background radial highlight */}
      <div className="absolute left-1/2 -bottom-20 -translate-x-1/2 w-[500px] h-[200px] rounded-full bg-gold-liquid/5 blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center pb-8 border-b border-white/5 mb-8">
          
          {/* Logo & Description */}
          <div className="text-center md:text-left">
            <span className="font-english text-lg font-bold tracking-widest text-gold-liquid">
              RADHE GOVIND SANGEET
            </span>
            <p className="text-[11px] text-gold-muted/80 mt-1 max-w-[260px] mx-auto md:mx-0 leading-relaxed font-sans">
              Spiritual Vocalist & Musician specializing in Hindi Krishna Bhajans, Kirtans, and Devotional Music.
            </p>
          </div>

          {/* Localized Booking Badge (with Maple Leaf Embossed) */}
          <div className="flex justify-center">
            <div className="glass-panel rounded-xl px-5 py-3 flex items-center gap-3.5 border border-gold-liquid/25 shadow-md relative group overflow-hidden">
              {/* Embossed Maple Leaf SVG background */}
              <svg 
                className="w-10 h-10 text-saffron/10 absolute -right-2 -bottom-2 transform rotate-12 group-hover:scale-110 transition-transform duration-500 pointer-events-none" 
                viewBox="0 0 24 24" 
                fill="currentColor"
              >
                <path d="M12 2s-.5.5-.3 1.8c.2.8.5 1.5.8 2.2L11 7s-1-.5-2-.3c-1 .2-1.5 1-1.5 1s.8.2 1.3 0c.5-.2.7-.4.7-.4l.8.8s-1.8.8-2 2.2c-.2.8.3 1.2.3 1.2s.5-.5.5-1c0-.5.4-1.2.4-1.2l1.2.5s-.3 1-.3 1.8c0 .8.5 1.2.5 1.2s.5-.5.3-1.3c-.2-.8-.2-1.5-.2-1.5l1.8.3s-.2 1.8-.2 2.5c0 .7.5 1 .5 1s.4-.4.4-1c0-.6.1-1.3.1-1.3l.5.5v3h1v-3l.5-.5s.1.7.1 1.3c0 .6.4 1 .4 1s.5-.3.5-1c0-.7-.2-2.5-.2-2.5l1.8-.3s0 .7-.2 1.5c-.2.8.3 1.3.3 1.3s.5-.4.5-1.2c0-.8-.3-1.8-.3-1.8l1.2-.5s.4.7.4 1.2c0 .5.5 1 .5 1s.5-.4.3-1.2c-.2-1.4-2-2.2-2-2.2l.8-.8s.2.2.7.4c.5.2 1.3 0 1.3 0s-.5-.8-1.5-1c-1-.2-2 .3-2 .3l-1.5-1c.3-.7.6-1.4.8-2.2C12.5 2.5 12 2 12 2z"/>
              </svg>
              
              <div className="w-8 h-8 rounded-full bg-gold-liquid/10 flex items-center justify-center text-saffron border border-gold-liquid/20 shadow-inner select-none font-bold text-sm">
                🇨🇦
              </div>
              <div className="text-left font-sans">
                <span className="text-[10px] font-bold text-gold-liquid uppercase tracking-wider block">
                  North American Bookings
                </span>
                <span className="text-[11px] text-ivory font-semibold block leading-tight">
                  Serving Canada & USA
                </span>
              </div>
            </div>
          </div>

          {/* Bilingual Toggle (EN / HI) */}
          <div className="flex justify-center md:justify-end">
            <div className="bg-peacock-medium/50 border border-white/10 rounded-full p-1 flex items-center gap-1 shadow-inner relative z-10">
              <button
                onClick={() => setLang('EN')}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  currentLang === 'EN'
                    ? 'bg-gold-liquid text-peacock-dark shadow-sm'
                    : 'text-gold-muted hover:text-ivory'
                }`}
              >
                English
              </button>
              <button
                onClick={() => setLang('HI')}
                className={`px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                  currentLang === 'HI'
                    ? 'bg-gold-liquid text-peacock-dark shadow-sm'
                    : 'text-gold-muted hover:text-ivory'
                }`}
              >
                हिन्दी
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-4 text-center md:text-left">
          
          {/* Contact Copy & Copyright */}
          <div className="order-2 md:order-1 font-sans">
            <p className="text-[10px] text-gold-muted">
              © {new Date().getFullYear()} Radhe Govind Sangeet. All Rights Reserved.
            </p>
            <p className="text-[9px] text-gold-muted/60 mt-0.5">
              Designed with sacred metrics and traditional architectures.
            </p>
          </div>

          {/* Contact Email Pill */}
          <div className="order-1 md:order-2">
            <button 
              onClick={handleCopyEmail}
              className="glass-panel text-gold-liquid hover:text-gold-glow px-4 py-2 rounded-lg text-xs font-semibold tracking-wider flex items-center gap-2 border border-white/5 hover:border-gold-liquid/40 transition-all duration-300 outline-none cursor-pointer"
            >
              <span>bookings@radhegovindsangeet.ca</span>
              <span className="text-[9px] uppercase bg-gold-liquid/10 text-gold-glow px-1.5 py-0.5 rounded border border-gold-liquid/25">
                {copiedEmail ? 'Copied' : 'Copy'}
              </span>
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4 order-3">
            <a 
              href="https://youtube.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer p-1"
              aria-label="YouTube Channel"
            >
              {/* YouTube SVG */}
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>
            <a 
              href="https://spotify.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer p-1"
              aria-label="Spotify Profile"
            >
              <Music size={16} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer p-1"
              aria-label="Instagram Profile"
            >
              {/* Instagram SVG */}
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a 
              href="https://apple.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-gold-liquid transition-colors duration-250 cursor-pointer p-1"
              aria-label="Website"
            >
              {/* Globe SVG */}
              <svg className="w-4.5 h-4.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <line x1="2" y1="12" x2="22" y2="12"/>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
              </svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
