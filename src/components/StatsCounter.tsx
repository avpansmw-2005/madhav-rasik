import React, { useEffect, useState, useRef } from 'react';
import { Users, PlayCircle, Music, Landmark } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

const DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

interface RollingDigitProps {
  digit: string;
  isAnimated: boolean;
  delayIndex: number;
}

const RollingDigit: React.FC<RollingDigitProps> = ({ digit, isAnimated, delayIndex }) => {
  if (isNaN(Number(digit))) {
    return <span className="inline-block text-gold-liquid px-[1px]">{digit}</span>;
  }

  const targetNum = parseInt(digit, 10);

  return (
    <span className="inline-block overflow-hidden h-[1.2em] relative align-bottom">
      <span
        className="flex flex-col transition-transform duration-[1600ms] ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: isAnimated ? `translateY(-${targetNum * 10}%)` : 'translateY(0%)',
          transitionDelay: `${delayIndex * 90}ms`,
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="h-[1.2em] flex items-center justify-center font-english">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
};

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  subLabel: string;
  displayValue: string;
}

const StatItem: React.FC<StatItemProps> = ({
  icon,
  label,
  subLabel,
  displayValue,
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.15 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const characters = displayValue.split('');

  return (
    <div 
      ref={elementRef}
      className="glass-panel rounded-2xl p-4 flex flex-col items-center text-center relative group overflow-hidden shadow-lg transform hover:-translate-y-1.5 transition-all duration-300 border border-gold-liquid/15 hover:border-gold-liquid/40"
    >
      {/* Glow highlight inside card */}
      <div className="absolute -right-10 -bottom-10 w-24 h-24 rounded-full bg-gold-liquid/5 group-hover:bg-gold-liquid/10 blur-xl transition-all duration-500" />
      
      <div className="w-10 h-10 rounded-full bg-gold-liquid/10 border border-gold-liquid/20 flex items-center justify-center text-gold-liquid mb-2.5 group-hover:bg-gold-liquid/20 group-hover:text-gold-glow transition-all duration-300">
        {icon}
      </div>

      <div className="font-english font-bold text-2xl md:text-3xl text-ivory tracking-tight select-none mb-1 flex items-center justify-center h-9">
        {characters.map((char, idx) => (
          <RollingDigit 
            key={idx} 
            digit={char} 
            isAnimated={hasStarted} 
            delayIndex={idx} 
          />
        ))}
      </div>

      <div className="text-[11px] font-bold text-gold-liquid uppercase tracking-wider mb-1 leading-snug">
        {label}
      </div>

      <div className="text-[10px] text-gold-muted/80 max-w-[130px] leading-tight font-sans">
        {subLabel}
      </div>
    </div>
  );
};

interface StatsCounterProps {
  currentLang?: Language;
}

export const StatsCounter: React.FC<StatsCounterProps> = ({ currentLang = 'EN' }) => {
  const t = translations[currentLang].stats;

  return (
    <section className="py-10 relative">
      <div className="max-w-6xl mx-auto px-4">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(243,202,107,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,202,107,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4 relative z-10">
          {/* YouTube Subscribers */}
          <StatItem
            icon={<Users size={18} />}
            label={t.subscribers}
            subLabel="@Madhav_Rasik"
            displayValue="124K+"
          />

          {/* Instagram Followers */}
          <StatItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-[#dc2743]">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            }
            label={t.followers}
            subLabel="@madhav_rasik__official"
            displayValue="6,728"
          />

          {/* Facebook Followers */}
          <StatItem
            icon={
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" className="text-[#1877F2]">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            }
            label={t.facebookFollowers}
            subLabel="@Radhavaa • Facebook"
            displayValue="105K+"
          />

          {/* Spiritual Views */}
          <StatItem
            icon={<PlayCircle size={18} />}
            label={currentLang === 'EN' ? "Spiritual Views" : "अलौकिक व्यूज"}
            subLabel={currentLang === 'EN' ? "Streaming views" : "कुल संकीर्तन दृश्य"}
            displayValue="18M+"
          />

          {/* Sacred Tracks */}
          <StatItem
            icon={<Music size={18} />}
            label={currentLang === 'EN' ? "Sacred Tracks" : "पावन भजन रचित"}
            subLabel={currentLang === 'EN' ? "Original releases" : "मूल भजन रचनाएं"}
            displayValue="45+"
          />

          {/* Cities Served */}
          <StatItem
            icon={<Landmark size={18} />}
            label={t.cities}
            subLabel={currentLang === 'EN' ? "Jagrans & Kirtans" : "उत्सव एवं संकीर्तन"}
            displayValue="250+"
          />
        </div>
      </div>
    </section>
  );
};
