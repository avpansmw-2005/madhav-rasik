import React, { useState } from 'react';
import { translations, type Language } from '../i18n/translations';

interface FooterProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
}

export const Footer: React.FC<FooterProps> = ({ currentLang, setLang }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const t = translations[currentLang].footer;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('madhavrasikofficial1@gmail.com');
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
              {t.tagline}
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
                  {currentLang === 'EN' ? "North American Bookings" : "उत्तरी अमेरिका संकीर्तन सेवा"}
                </span>
                <span className="text-[11px] text-ivory font-semibold block leading-tight">
                  {t.serving}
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
              © {new Date().getFullYear()} Radhe Govind Sangeet. {t.rights}
            </p>
          </div>

          {/* Contact Email Pill */}
          <div className="order-1 md:order-2">
            <button 
              onClick={handleCopyEmail}
              className="glass-panel text-gold-liquid hover:text-gold-glow px-4 py-2 rounded-lg text-xs font-semibold tracking-wider flex items-center gap-2 border border-white/5 hover:border-gold-liquid/40 transition-all duration-300 outline-none cursor-pointer"
            >
              <span>madhavrasikofficial1@gmail.com</span>
              <span className="text-[9px] uppercase bg-gold-liquid/10 text-gold-glow px-1.5 py-0.5 rounded border border-gold-liquid/25">
                {copiedEmail ? t.copiedEmail : t.copyEmail}
              </span>
            </button>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3 order-3">
            {/* Spotify */}
            <a 
              href="https://open.spotify.com/artist/4iPrHOiTy5AhdAczCVy65S" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-[#1DB954] transition-colors duration-200 cursor-pointer p-1"
              aria-label="Spotify Profile"
              title="Listen on Spotify"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.341c-.217.357-.681.469-1.038.252-2.846-1.74-6.429-2.133-10.652-1.168-.403.093-.807-.16-.9-.562-.092-.403.16-.807.562-.9 4.622-1.056 8.587-.611 11.776 1.34.357.217.47.681.252 1.038zm1.472-3.272c-.273.444-.856.587-1.3.314-3.256-2.001-8.22-2.583-12.073-1.413-.499.152-1.026-.134-1.178-.633-.152-.499.134-1.026.633-1.178 4.417-1.34 9.892-.692 13.604 1.59.444.273.587.856.314 1.3zm.145-3.41c-.328.528-1.02.695-1.548.367-3.792-2.251-10.052-2.46-13.687-1.357-.597.181-1.229-.158-1.41-.755-.181-.597.158-1.229.755-1.41 4.22-1.282 11.134-1.036 15.523 1.607.528.328.695 1.02.367 1.548z"/>
              </svg>
            </a>

            {/* Amazon Music */}
            <a 
              href="https://music.amazon.in/artists/B0B7K44Y9F/madhav-manish" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-[#00A8E1] transition-colors duration-200 cursor-pointer p-1"
              aria-label="Amazon Music Profile"
              title="Amazon Music Artist"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M14.07 11.23c-1.54.4-3.03.88-4.57 1.25-1.37.33-2.61.08-3.45-.98-.67-.85-.72-2.15-.12-3.1 1.08-1.7 3.63-2.2 5.56-2.25 1.02-.03 2.05.02 3.07.13v-.35c0-.82-.13-1.78-.69-2.39-.56-.62-1.46-.77-2.25-.77-1.2 0-2.33.37-3.14 1.28-.27.31-.69.41-1.06.27l-2.04-.77c-.35-.13-.53-.51-.38-.85.49-1.08 1.4-1.89 2.47-2.35 1.42-.61 3.07-.74 4.59-.44 1.8.35 3.12 1.34 3.73 3.02.43 1.18.38 2.52.38 3.79v5.99c0 .76.13 1.49.52 2.14.18.3.06.69-.26.83l-2.04.91c-.34.15-.74.02-.92-.3-.34-.61-.48-1.3-.54-1.99-.48.65-1.12 1.18-1.86 1.53-1.07.51-2.28.69-3.46.54-1.48-.19-2.77-.97-3.5-2.27-.72-1.29-.69-2.92.1-4.14 1.01-1.56 2.82-2.26 4.62-2.62zm-.5 3.32c.98-.24 1.95-.54 2.92-.85v-1.86c-.73-.1-1.48-.16-2.22-.14-1.19.03-2.58.33-3.05 1.49-.38.93.26 2.02 1.25 2.16.71.1 1.43-.09 2.1-.8zm-4.73 7.8c5.44 2.17 10.98.71 14.17-1.82.35-.28.45-.77.22-1.13-.22-.36-.71-.48-1.08-.22-2.82 2.23-7.79 3.51-12.6 1.59-.42-.17-.89.04-1.06.46-.17.42.04.89.46 1.06l-.11.06z"/>
              </svg>
            </a>

            {/* YouTube */}
            <a 
              href="https://www.youtube.com/@madhav_rasik" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-[#FF0000] transition-colors duration-200 cursor-pointer p-1"
              aria-label="YouTube Channel"
            >
              <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a 
              href="https://www.instagram.com/madhav_rasik__official" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-[#E1306C] transition-colors duration-200 cursor-pointer p-1"
              aria-label="Instagram Profile"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>

            {/* Facebook */}
            <a 
              href="https://www.facebook.com/Radhavaa" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-gold-muted hover:text-[#1877F2] transition-colors duration-200 cursor-pointer p-1"
              aria-label="Facebook Profile"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
};
