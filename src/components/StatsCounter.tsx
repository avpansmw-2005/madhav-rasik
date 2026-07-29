import React, { useEffect, useState, useRef } from 'react';
import { Users, PlayCircle, Music, Landmark } from 'lucide-react';

interface StatItemProps {
  icon: React.ReactNode;
  label: string;
  subLabel: string;
  targetNumber: number;
  suffix: string;
  duration?: number;
}

const StatItem: React.FC<StatItemProps> = ({
  icon,
  label,
  subLabel,
  targetNumber,
  suffix,
  duration = 2000,
}) => {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasStarted(true);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const progressRatio = Math.min(progress / duration, 1);
      
      // Cubic-out easing function for smooth slowing down at the end
      const easeOutCubic = 1 - Math.pow(1 - progressRatio, 3);
      const currentVal = Math.floor(easeOutCubic * targetNumber);
      
      setCount(currentVal);

      if (progressRatio < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [hasStarted, targetNumber, duration]);

  return (
    <div 
      ref={elementRef}
      className="glass-panel rounded-2xl p-6 flex flex-col items-center text-center relative group overflow-hidden shadow-lg transform hover:-translate-y-1 transition-all duration-300"
    >
      {/* Glow highlight inside card */}
      <div className="absolute -right-10 -bottom-10 w-24 h-24 rounded-full bg-gold-liquid/5 group-hover:bg-gold-liquid/10 blur-xl transition-all duration-500" />
      
      <div className="w-12 h-12 rounded-full bg-gold-liquid/10 border border-gold-liquid/20 flex items-center justify-center text-gold-liquid mb-4 group-hover:bg-gold-liquid/20 group-hover:text-gold-glow transition-all duration-300">
        {icon}
      </div>

      <div className="font-english font-bold text-3xl md:text-4xl text-ivory tracking-wide select-none mb-1">
        {count.toLocaleString()}{suffix}
      </div>

      <div className="text-xs font-semibold text-gold-liquid uppercase tracking-widest mb-1.5">
        {label}
      </div>

      <div className="text-[11px] text-gold-muted/80 max-w-[150px]">
        {subLabel}
      </div>
    </div>
  );
};

export const StatsCounter: React.FC = () => {
  return (
    <section className="py-12 relative">
      <div className="max-w-6xl mx-auto px-4">
        {/* Decorative Grid Background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(243,202,107,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(243,202,107,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
          <StatItem
            icon={<Users size={22} />}
            label="Devoted Subscribers"
            subLabel="GTA, Vancouver & global audience base"
            targetNumber={124}
            suffix="K+"
          />
          <StatItem
            icon={<PlayCircle size={22} />}
            label="Spiritual Views"
            subLabel="Total streaming bhajan & kirtan views"
            targetNumber={18}
            suffix="M+"
          />
          <StatItem
            icon={<Music size={22} />}
            label="Sacred Tracks"
            subLabel="Original releases on Spotify & YouTube"
            targetNumber={45}
            suffix="+"
          />
          <StatItem
            icon={<Landmark size={22} />}
            label="Canadian Galas"
            subLabel="Fundraisers, Jagrans, & private Kirtans"
            targetNumber={250}
            suffix="+"
          />
        </div>
      </div>
    </section>
  );
};
