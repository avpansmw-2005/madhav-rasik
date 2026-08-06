import React, { useState, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

interface YoutubeHubProps {
  currentLang?: Language;
}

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
    id: 'YRLc0NbRhCQ',
    title: 'Madhav Rasik ji Reveals Best Bhajan Techniques for Spiritual Growth | Bum Bum Bhole',
    category: 'studio',
    categoryLabel: 'Studio & Vocal',
    duration: '14:20',
    date: 'Aug 2026',
    youtubeId: 'YRLc0NbRhCQ',
    thumbnailUrl: 'https://img.youtube.com/vi/YRLc0NbRhCQ/hqdefault.jpg',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-particle-motion-in-gold-and-orange-43093-large.mp4',
  },
  {
    id: 'M6CEJW42U6s',
    title: 'Bhajan Sandhya (भजन संध्या) | 50th Anniversary Grand Celebration ✨ Madhav Rasik Live',
    category: 'live',
    categoryLabel: 'Live Kirtan',
    duration: '45:10',
    date: 'Aug 2026',
    youtubeId: 'M6CEJW42U6s',
    thumbnailUrl: 'https://img.youtube.com/vi/M6CEJW42U6s/hqdefault.jpg',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-concert-stage-light-during-a-performance-41525-large.mp4',
  },
  {
    id: 'iev0DkiZbKo',
    title: 'Radhe Radhe 🙏🏾💐🎤🎶 Live Barsana Kirtan Snippet',
    category: 'shorts',
    categoryLabel: 'Shorts & Reels',
    duration: '0:59',
    date: 'Aug 2026',
    youtubeId: 'iev0DkiZbKo',
    thumbnailUrl: 'https://img.youtube.com/vi/iev0DkiZbKo/hqdefault.jpg',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sparkles-floating-against-a-dark-background-30043-large.mp4',
  },
  {
    id: 'g_Ev3IYM7zo',
    title: 'Khatu Wala Shyam Dhani 🙏🌺 | Madhav Rasik Bhajan Reel',
    category: 'shorts',
    categoryLabel: 'Shorts & Reels',
    duration: '0:58',
    date: 'Aug 2026',
    youtubeId: 'g_Ev3IYM7zo',
    thumbnailUrl: 'https://img.youtube.com/vi/g_Ev3IYM7zo/hqdefault.jpg',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-particle-motion-in-gold-and-orange-43093-large.mp4',
  },
  {
    id: 'yRq2KzJ0k5w',
    title: 'Jai Mata Di 🙏💐 | Jagran & Mata Rani Bhajan Reel',
    category: 'shorts',
    categoryLabel: 'Shorts & Reels',
    duration: '0:55',
    date: 'Aug 2026',
    youtubeId: 'yRq2KzJ0k5w',
    thumbnailUrl: 'https://img.youtube.com/vi/yRq2KzJ0k5w/hqdefault.jpg',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-sparkles-floating-against-a-dark-background-30043-large.mp4',
  },
  {
    id: '4RJ_MW4pdb0',
    title: 'स्वामिनी हे लाडली हे 🙏💐 | Swamini Hey Laadli Hey | Barsana Kirtan',
    category: 'shorts',
    categoryLabel: 'Shorts & Reels',
    duration: '0:45',
    date: 'Aug 2026',
    youtubeId: '4RJ_MW4pdb0',
    thumbnailUrl: 'https://img.youtube.com/vi/4RJ_MW4pdb0/hqdefault.jpg',
    previewUrl: 'https://assets.mixkit.co/videos/preview/mixkit-concert-stage-light-during-a-performance-41525-large.mp4',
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

export const YoutubeHub: React.FC<YoutubeHubProps> = ({ currentLang = 'EN' }) => {
  const [activeTab, setActiveTab] = useState<'all' | 'live' | 'studio' | 'shorts'>('all');
  const [spotlightTilt, setSpotlightTilt] = useState({ x: 0, y: 0 });
  
  const spotlightRef = useRef<HTMLDivElement>(null);
  const t = translations[currentLang].youtube;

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

  const [currentPage, setCurrentPage] = useState(1);
  const ITEMS_PER_PAGE = 6;

  // Filtered Videos list
  const filteredVideos = activeTab === 'all' 
    ? VIDEOS 
    : VIDEOS.filter(vid => vid.category === activeTab);

  // Pagination calculations
  const totalPages = Math.max(1, Math.ceil(filteredVideos.length / ITEMS_PER_PAGE));
  const currentVideos = filteredVideos.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  const handleTabChange = (tab: 'all' | 'live' | 'studio' | 'shorts') => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  return (
    <section id="media" className="py-20 bg-[#F5EDD8]/40 border-t border-[#8C6A1F]/15 border-b relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-[11px] uppercase tracking-[0.25em] text-gold-liquid font-bold block mb-3">
            {t.badge}
          </span>
          <h2 className={`${currentLang === 'HI' ? 'font-devanagari' : 'font-english'} text-4xl md:text-5xl text-shimmer select-none leading-tight mb-4`}>
            {t.title}
          </h2>
          <p className="font-sans text-sm text-gold-muted max-w-xl mx-auto">
            {t.sub}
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
                src="https://www.youtube.com/embed/gqbQeDN_diA?autoplay=0&mute=0"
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
                onClick={() => handleTabChange(tab.id as any)}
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
            {currentVideos.map((video) => (
              <div
                key={video.id}
                className="group glass-panel rounded-xl overflow-hidden shadow-md flex flex-col relative transform hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Embedded YouTube Iframe Player Area */}
                <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-white/5">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
                    title={video.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full object-cover border-0"
                  />
                </div>

                {/* Info Content */}
                <div className="p-5 flex-grow flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-gold-liquid tracking-wider">
                      {video.categoryLabel}
                    </span>
                    <h4 className="font-english font-semibold text-sm md:text-base text-[#1B1710] mt-1 mb-2 leading-snug group-hover:text-[#8C6A1F] transition-colors duration-200">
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

          {/* Pagination Controls (9 items per page) */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-3 mt-12">
              <button
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-gold-liquid/30 text-gold-liquid disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gold-liquid/10 transition-colors"
              >
                Previous
              </button>

              <div className="flex items-center gap-2">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                      currentPage === page
                        ? 'bg-gold-liquid text-peacock-dark shadow-md scale-105'
                        : 'bg-white/5 text-gold-muted hover:text-gold-liquid border border-white/10'
                    }`}
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-full text-xs font-semibold border border-gold-liquid/30 text-gold-liquid disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gold-liquid/10 transition-colors"
              >
                Next
              </button>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
