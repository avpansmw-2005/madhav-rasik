import React, { useState, useRef } from 'react';
import { Play, ExternalLink } from 'lucide-react';

interface VideoData {
  id: string;
  title: string;
  category: 'live' | 'studio' | 'shorts';
  categoryLabel: string;
  duration: string;
  date: string;
  youtubeId: string;
  previewUrl: string; // fallback preview visual
  thumbnailUrl: string;
}

const VIDEOS: VideoData[] = [
  {
    id: '1',
    title: 'Radhe Govind Krishna Kirtan Live Surrey BC',
    category: 'live',
    categoryLabel: 'Live Kirtans (GTA/Surrey)',
    duration: '14:25',
    date: 'July 2026',
    youtubeId: 'DPHFf8mF_mQ', // Sample popular devotional ID
    thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-concert-stage-light-during-a-performance-41525-large.mp4',
  },
  {
    id: '2',
    title: 'Achyutam Keshavam Studio Shringar Edit',
    category: 'studio',
    categoryLabel: 'Studio Tracks',
    duration: '05:40',
    date: 'May 2026',
    youtubeId: 'yv731e8V34U',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-particle-motion-in-gold-and-orange-43093-large.mp4',
  },
  {
    id: '3',
    title: 'Madhurashtakam - Sweetness of Lord Krishna',
    category: 'studio',
    categoryLabel: 'Studio Tracks',
    duration: '06:12',
    date: 'March 2026',
    youtubeId: 'Tz87FwBqGjE',
    thumbnailUrl: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=600',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sparkles-floating-against-a-dark-background-30043-large.mp4',
  },
  {
    id: '4',
    title: 'Toronto ISKCON Janmashtami Gala 2025 Live',
    category: 'live',
    categoryLabel: 'Live Kirtans (GTA/Surrey)',
    duration: '22:10',
    date: 'Sept 2025',
    youtubeId: '8QJp6v6xI4A',
    thumbnailUrl: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=600',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-concert-stage-light-during-a-performance-41525-large.mp4',
  },
  {
    id: '5',
    title: 'Govind Bolo Hari Gopal Bolo - Reels Short',
    category: 'shorts',
    categoryLabel: 'Shorts & Reels',
    duration: '00:58',
    date: 'Jan 2026',
    youtubeId: 'eH6i1e8zIok',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=600',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-warm-fireworks-burst-on-black-background-40763-large.mp4',
  },
  {
    id: '6',
    title: 'Calgary Community Satsang Harinam Kirtan',
    category: 'live',
    categoryLabel: 'Live Kirtans (GTA/Surrey)',
    duration: '18:35',
    date: 'Nov 2025',
    youtubeId: '5L4c6q6xI4B',
    thumbnailUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=600',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-particle-motion-in-gold-and-orange-43093-large.mp4',
  },
];

// Corner Filigree Ornaments SVG
const Filigree: React.FC<{ position: 'tl' | 'tr' | 'bl' | 'br' }> = ({ position }) => {
  const classes = {
    tl: 'top-0 left-0 origin-top-left',
    tr: 'top-0 right-0 rotate-90 origin-top-right',
    bl: 'bottom-0 left-0 -rotate-90 origin-bottom-left',
    br: 'bottom-0 right-0 rotate-180 origin-bottom-right',
  }[position];

  return (
    <svg 
      className={`absolute w-10 h-10 text-gold-liquid pointer-events-none z-20 ${classes}`} 
      viewBox="0 0 40 40" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="1.5"
    >
      {/* Outer border curve */}
      <path d="M 2 30 L 2 2 L 30 2" />
      <path d="M 6 22 L 6 6 L 22 6" strokeWidth="1" opacity="0.6" />
      {/* Decorative spirals */}
      <path d="M 12 12 Q 8 16 12 20 Q 16 16 12 12 Z" fill="currentColor" opacity="0.2" />
      <circle cx="2" cy="2" r="2.5" fill="currentColor" />
      <circle cx="6" cy="6" r="1.5" fill="currentColor" />
      <circle cx="12" cy="12" r="1" fill="currentColor" />
    </svg>
  );
};

export const YoutubeHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'live' | 'studio' | 'shorts'>('all');
  const [hoveredVideo, setHoveredVideo] = useState<string | null>(null);
  
  // Spotlight 3D Tilt Ref
  const spotlightRef = useRef<HTMLDivElement>(null);
  const [spotlightTilt, setSpotlightTilt] = useState({ x: 0, y: 0 });

  const handleSpotlightMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = spotlightRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotX = -(y / (rect.height / 2)) * 4;
    const rotY = (x / (rect.width / 2)) * 4;
    setSpotlightTilt({ x: rotX, y: rotY });
  };

  const handleSpotlightMouseLeave = () => {
    setSpotlightTilt({ x: 0, y: 0 });
  };

  // Filtered Videos list
  const filteredVideos = activeTab === 'all' 
    ? VIDEOS 
    : VIDEOS.filter(vid => vid.category === activeTab);

  return (
    <section id="media" className="py-20 bg-peacock-medium/35 relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-gold-liquid font-bold block mb-3">
            Bhaktimay Videos
          </span>
          <h2 className="font-devanagari text-4xl md:text-5xl text-shimmer select-none leading-tight mb-4">
            भक्ति संगीत प्रवाह
          </h2>
          <p className="font-sans text-sm text-gold-muted max-w-xl mx-auto">
            Experience divine kirtans, meditative bhajan recitals, and studio albums bridging traditional Vedic roots with premium acoustic arrangements.
          </p>
        </div>

        {/* Feature Spotlight Video (3D Tilt with Filigree Frame) */}
        <div className="mb-20">
          <span className="text-xs uppercase font-semibold text-gold-liquid tracking-wider mb-4 flex items-center justify-center gap-2">
            <svg className="w-4 h-4 fill-current text-saffron" viewBox="0 0 24 24">
              <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.871.508 9.388.508 9.388.508s7.517 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
            </svg>
            Featured Spotlight Presentation
          </span>
          
          <div 
            ref={spotlightRef}
            onMouseMove={handleSpotlightMouseMove}
            onMouseLeave={handleSpotlightMouseLeave}
            style={{
              transform: `perspective(1200px) rotateX(${spotlightTilt.x}deg) rotateY(${spotlightTilt.y}deg)`,
              transition: 'transform 0.15s ease-out',
            }}
            className="relative max-w-4xl mx-auto rounded-xl overflow-hidden shadow-[0_25px_60px_rgba(5,10,18,0.6)] border border-gold-liquid/25 bg-peacock-dark p-2 md:p-3"
          >
            {/* Mirroring Corner Filigrees */}
            <Filigree position="tl" />
            <Filigree position="tr" />
            <Filigree position="bl" />
            <Filigree position="br" />

            <div className="relative aspect-video rounded-lg overflow-hidden bg-black z-10">
              <iframe
                src="https://www.youtube.com/embed/DPHFf8mF_mQ?autoplay=0&mute=0"
                title="Featured Krishna Bhajan Live"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* High-Density Video Grid & Tabs */}
        <div>
          {/* Custom Pill Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-10">
            {[
              { id: 'all', label: 'All Melodies' },
              { id: 'live', label: 'Live Kirtans (GTA/Surrey)' },
              { id: 'studio', label: 'Studio Tracks' },
              { id: 'shorts', label: 'Shorts & Reels' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 border focus:outline-none cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gold-liquid text-peacock-dark border-gold-liquid shadow-[0_4px_15px_rgba(243,202,107,0.25)]'
                    : 'bg-white/[0.02] text-gold-muted border-white/5 hover:border-gold-liquid/30 hover:text-gold-liquid'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.map((video) => (
              <div
                key={video.id}
                className="group glass-panel rounded-xl overflow-hidden shadow-md flex flex-col relative transform hover:-translate-y-1.5 transition-all duration-300"
                onMouseEnter={() => setHoveredVideo(video.id)}
                onMouseLeave={() => setHoveredVideo(null)}
              >
                {/* Thumbnail / Video Preview Area */}
                <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-white/5">
                  
                  {/* Default static image */}
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className={`w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                      hoveredVideo === video.id ? 'opacity-0 scale-105' : 'opacity-100'
                    }`}
                  />

                  {/* Looping video snippet on hover */}
                  {hoveredVideo === video.id && (
                    <video
                      src={video.previewUrl}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className="absolute inset-0 w-full h-full object-cover scale-105 transition-opacity duration-300"
                    />
                  )}

                  {/* Hover dark tint overlay */}
                  <div className="absolute inset-0 bg-peacock-dark/20 group-hover:bg-peacock-dark/40 transition-colors duration-300 pointer-events-none" />

                  {/* Play Action Circle Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-gold-liquid text-peacock-dark flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Play size={18} fill="currentColor" className="ml-0.5" />
                    </div>
                  </div>

                  {/* Duration Badge */}
                  <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded bg-peacock-dark/80 text-[10px] text-ivory font-semibold tracking-wider border border-white/10 select-none">
                    {video.duration}
                  </div>
                </div>

                {/* Info Content */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-liquid tracking-wider">
                      {video.categoryLabel}
                    </span>
                    <h4 className="font-english font-semibold text-sm md:text-base text-ivory mt-1 mb-2 leading-snug group-hover:text-gold-glow transition-colors duration-200">
                      {video.title}
                    </h4>
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/5">
                    <span className="text-[10px] text-gold-muted/80">{video.date}</span>
                    <a
                      href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] uppercase font-bold tracking-widest text-gold-liquid hover:text-gold-glow flex items-center gap-1 transition-colors duration-150 cursor-pointer"
                    >
                      Watch <ExternalLink size={10} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
