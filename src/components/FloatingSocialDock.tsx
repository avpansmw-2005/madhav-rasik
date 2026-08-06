import React, { useState } from 'react';
import { Radio, X, MessageCircle } from 'lucide-react';
import { type Language } from '../i18n/translations';

interface FloatingSocialDockProps {
  currentLang?: Language;
}

export const FloatingSocialDock: React.FC<FloatingSocialDockProps> = ({ currentLang = 'EN' }) => {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    {
      id: 'spotify',
      name: 'Spotify',
      sub: currentLang === 'EN' ? 'Listen on Spotify' : 'स्पॉटिफ़ाई पर सुनें',
      url: 'https://open.spotify.com/artist/4iPrHOiTy5AhdAczCVy65S',
      bgColor: 'bg-[#1DB954]',
      hoverColor: 'hover:bg-[#1ed760]',
      shadowColor: 'shadow-[0_4px_15px_rgba(29,185,84,0.4)]',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.376 0 0 5.376 0 12s5.376 12 12 12 12-5.376 12-12S18.624 0 12 0zm5.521 17.341c-.217.357-.681.469-1.038.252-2.846-1.74-6.429-2.133-10.652-1.168-.403.093-.807-.16-.9-.562-.092-.403.16-.807.562-.9 4.622-1.056 8.587-.611 11.776 1.34.357.217.47.681.252 1.038zm1.472-3.272c-.273.444-.856.587-1.3.314-3.256-2.001-8.22-2.583-12.073-1.413-.499.152-1.026-.134-1.178-.633-.152-.499.134-1.026.633-1.178 4.417-1.34 9.892-.692 13.604 1.59.444.273.587.856.314 1.3zm.145-3.41c-.328.528-1.02.695-1.548.367-3.792-2.251-10.052-2.46-13.687-1.357-.597.181-1.229-.158-1.41-.755-.181-.597.158-1.229.755-1.41 4.22-1.282 11.134-1.036 15.523 1.607.528.328.695 1.02.367 1.548z"/>
        </svg>
      )
    },
    {
      id: 'amazon',
      name: 'Amazon Music',
      sub: currentLang === 'EN' ? 'Amazon Music Artist' : 'अमेज़न म्यूज़िक',
      url: 'https://music.amazon.in/artists/B0B7K44Y9F/madhav-manish',
      bgColor: 'bg-[#00A8E1]',
      hoverColor: 'hover:bg-[#1fc4fc]',
      shadowColor: 'shadow-[0_4px_15px_rgba(0,168,225,0.4)]',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M14.07 11.23c-1.54.4-3.03.88-4.57 1.25-1.37.33-2.61.08-3.45-.98-.67-.85-.72-2.15-.12-3.1 1.08-1.7 3.63-2.2 5.56-2.25 1.02-.03 2.05.02 3.07.13v-.35c0-.82-.13-1.78-.69-2.39-.56-.62-1.46-.77-2.25-.77-1.2 0-2.33.37-3.14 1.28-.27.31-.69.41-1.06.27l-2.04-.77c-.35-.13-.53-.51-.38-.85.49-1.08 1.4-1.89 2.47-2.35 1.42-.61 3.07-.74 4.59-.44 1.8.35 3.12 1.34 3.73 3.02.43 1.18.38 2.52.38 3.79v5.99c0 .76.13 1.49.52 2.14.18.3.06.69-.26.83l-2.04.91c-.34.15-.74.02-.92-.3-.34-.61-.48-1.3-.54-1.99-.48.65-1.12 1.18-1.86 1.53-1.07.51-2.28.69-3.46.54-1.48-.19-2.77-.97-3.5-2.27-.72-1.29-.69-2.92.1-4.14 1.01-1.56 2.82-2.26 4.62-2.62zm-.5 3.32c.98-.24 1.95-.54 2.92-.85v-1.86c-.73-.1-1.48-.16-2.22-.14-1.19.03-2.58.33-3.05 1.49-.38.93.26 2.02 1.25 2.16.71.1 1.43-.09 2.1-.8zm-4.73 7.8c5.44 2.17 10.98.71 14.17-1.82.35-.28.45-.77.22-1.13-.22-.36-.71-.48-1.08-.22-2.82 2.23-7.79 3.51-12.6 1.59-.42-.17-.89.04-1.06.46-.17.42.04.89.46 1.06l-.11.06z"/>
        </svg>
      )
    },
    {
      id: 'youtube',
      name: 'YouTube',
      sub: currentLang === 'EN' ? '2K Subscribers' : '2K रसिक',
      url: 'https://www.youtube.com/@madhav_rasik',
      bgColor: 'bg-[#FF0000]',
      hoverColor: 'hover:bg-[#ff2626]',
      shadowColor: 'shadow-[0_4px_15px_rgba(255,0,0,0.4)]',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
        </svg>
      )
    },
    {
      id: 'instagram',
      name: 'Instagram',
      sub: currentLang === 'EN' ? '6,728 Followers' : '6,728 फॉलोअर्स',
      url: 'https://www.instagram.com/madhav_rasik__official',
      bgColor: 'bg-gradient-to-tr from-[#f09433] via-[#e6683c] to-[#bc1888]',
      hoverColor: 'hover:opacity-90',
      shadowColor: 'shadow-[0_4px_15px_rgba(225,48,108,0.4)]',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      )
    },
    {
      id: 'facebook',
      name: 'Facebook',
      sub: currentLang === 'EN' ? '105K Followers' : '105K फॉलोअर्स',
      url: 'https://www.facebook.com/Radhavaa',
      bgColor: 'bg-[#1877F2]',
      hoverColor: 'hover:bg-[#3b88f5]',
      shadowColor: 'shadow-[0_4px_15px_rgba(24,119,242,0.4)]',
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
        </svg>
      )
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Seva',
      sub: currentLang === 'EN' ? 'Book / Contact' : 'संपर्क / कीर्तन सेवा',
      url: 'https://wa.me/14376555535',
      bgColor: 'bg-[#25D366]',
      hoverColor: 'hover:bg-[#20bd5a]',
      shadowColor: 'shadow-[0_4px_15px_rgba(37,211,102,0.4)]',
      icon: <MessageCircle size={18} />
    }
  ];

  return (
    <div className="fixed bottom-6 right-6 z-[9990] flex flex-col items-end pointer-events-none">
      {/* Expanded Links Menu */}
      <div 
        className={`flex flex-col items-end gap-2.5 mb-3 transition-all duration-300 transform origin-bottom-right ${
          isOpen 
            ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto' 
            : 'opacity-0 scale-90 translate-y-6 pointer-events-none invisible'
        }`}
      >
        {links.map((link, idx) => (
          <a
            key={link.id}
            href={isOpen ? link.url : undefined}
            onClick={(e) => {
              if (!isOpen) {
                e.preventDefault();
                e.stopPropagation();
              }
            }}
            target={isOpen ? "_blank" : undefined}
            rel="noopener noreferrer"
            style={{ transitionDelay: `${isOpen ? idx * 40 : 0}ms` }}
            className={`group ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center gap-3 px-4 py-2.5 rounded-full text-white font-medium text-xs shadow-lg transform hover:-translate-x-1.5 transition-all duration-200 cursor-pointer touch-manipulation ${link.bgColor} ${link.hoverColor} ${link.shadowColor}`}
          >
            <span className="flex flex-col text-right">
              <span className="font-bold leading-none">{link.name}</span>
              <span className="text-[9px] opacity-90 leading-tight mt-0.5">{link.sub}</span>
            </span>
            <span className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0 group-hover:scale-110 transition-transform duration-200">
              {link.icon}
            </span>
          </a>
        ))}
      </div>

      {/* Primary Floating Speed-Dial Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        onTouchEnd={(e) => {
          e.preventDefault();
          setIsOpen(!isOpen);
        }}
        aria-label="Listen & Connect Social Links"
        className={`pointer-events-auto relative w-14 h-14 rounded-full flex items-center justify-center text-peacock-dark font-bold shadow-[0_10px_30px_rgba(243,202,107,0.4)] border-2 border-gold-glow transition-all duration-300 cursor-pointer group focus:outline-none touch-manipulation ${
          isOpen ? 'bg-peacock-dark text-gold-liquid border-gold-liquid rotate-90' : 'bg-gradient-to-r from-gold-liquid via-gold-glow to-gold-liquid text-peacock-dark hover:scale-105'
        }`}
      >
        {/* Glowing aura pulse ring */}
        {!isOpen && (
          <span className="absolute inset-0 rounded-full bg-gold-liquid/30 animate-ping pointer-events-none" />
        )}

        {isOpen ? (
          <X size={24} className="transition-transform duration-300" />
        ) : (
          <div className="flex flex-col items-center justify-center">
            <Radio size={22} className="animate-pulse text-peacock-dark group-hover:scale-110 transition-transform" />
          </div>
        )}
      </button>


    </div>
  );
};
