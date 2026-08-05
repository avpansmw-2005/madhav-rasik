import React, { useState } from 'react';
import { X, Copy, MessageSquare, ZoomIn } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: string;
  location: string;
  description: string;
}

const GALLERY_IMAGES: GalleryImage[] = [
  {
    id: '1',
    src: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200',
    title: 'Vocal Shringar Recital',
    category: 'Vocal Performance',
    location: 'Toronto, ON',
    description: 'Lead vocals dedicated to Krishna Kirtan during the annual GTA Shravan Mahotsav.',
  },
  {
    id: '2',
    src: 'https://images.unsplash.com/photo-1465847899084-d164df4dedc6?q=80&w=1200',
    title: 'Divine Congregation',
    category: 'Live Kirtan',
    location: 'Surrey, BC',
    description: 'Devotees raising hands and chanting Harinam Kirtan at the Surrey Devotional Gala.',
  },
  {
    id: '3',
    src: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=1200',
    title: 'Grand Jagran Stage',
    category: 'Jagran Atmosphere',
    location: 'Brampton, ON',
    description: 'Vibrant stage lighting and acoustic ambiance for the Grand Jagran night.',
  },
  {
    id: '4',
    src: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?q=80&w=1200',
    title: 'Vrindavan Dham Darshan',
    category: 'Spiritual Atmosphere',
    location: 'Temple Setting',
    description: 'Ethereal lights and garlands setting a sacred space for deep meditative bhajans.',
  },
  {
    id: '5',
    src: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=1200',
    title: 'Acoustic Harmonium & Flute',
    category: 'Instrumental Sangat',
    location: 'Calgary, AB',
    description: 'Intimate setting for classic Raag Yaman and Bhairavi bhajan performance.',
  },
  {
    id: '6',
    src: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?q=80&w=1200',
    title: 'Harinam Sankirtan Gathering',
    category: 'Live Kirtan',
    location: 'Vancouver, BC',
    description: 'Connecting the Indo-Canadian diaspora to traditional temple singing culture.',
  },
];

interface GalleryProps {
  currentLang?: Language;
}

export const Gallery: React.FC<GalleryProps> = ({ currentLang = 'EN' }) => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [copied, setCopied] = useState(false);
  const t = translations[currentLang].gallery;

  const handleShareCopy = (img: GalleryImage) => {
    const textToCopy = `${window.location.origin} - Look at "${img.title}" in the Radhe Govind Sangeet Portfolio!`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleTwitterShare = (img: GalleryImage) => {
    const text = encodeURIComponent(`Experience "${img.title}" by Radhe Govind Sangeet: ${window.location.origin}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}`, '_blank');
  };

  const handleWhatsAppShare = (img: GalleryImage) => {
    const text = encodeURIComponent(`Radhe Radhe! Check out "${img.title}" live in Canada: ${window.location.origin}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <section id="gallery" className="py-20 relative">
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

        {/* Masonry Grid (Native CSS Columns for React 19 compatibility) */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance] w-full">
          {GALLERY_IMAGES.map((img) => (
            <div
              key={img.id}
              onClick={() => setSelectedImage(img)}
              className="break-inside-avoid glass-panel rounded-xl overflow-hidden shadow-md cursor-pointer relative group transform hover:scale-[1.02] hover:-translate-y-1 transition-all duration-300 ease-out"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-auto object-cover max-h-[480px] transition-transform duration-700 ease-out group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Luxury gold border shimmer overlay */}
              <div className="absolute inset-0 border border-transparent group-hover:border-gold-liquid/20 rounded-xl transition-all duration-300 pointer-events-none" />

              {/* Hover Dark/Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-peacock-dark via-peacock-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5" />

              {/* Hover Info */}
              <div className="absolute inset-0 flex flex-col justify-end p-5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 pointer-events-none">
                <span className="text-[9px] uppercase font-bold text-gold-liquid tracking-wider mb-1">
                  {img.category} • {img.location}
                </span>
                <h4 className="font-english font-bold text-base text-ivory tracking-wide flex items-center gap-1.5">
                  {img.title} <ZoomIn size={14} className="text-gold-liquid opacity-80" />
                </h4>
              </div>
            </div>
          ))}
        </div>

        {/* Fullscreen Lightbox Modal */}
        {selectedImage && (
          <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4 md:p-8">
            {/* Dark background overlay */}
            <div 
              className="absolute inset-0 bg-peacock-dark/95 backdrop-blur-xl" 
              onClick={() => setSelectedImage(null)} 
            />

            {/* Modal Body Container */}
            <div className="relative glass-panel rounded-2xl overflow-hidden max-w-4xl w-full bg-peacock-medium/90 border border-gold-liquid/25 shadow-[0_20px_60px_rgba(5,10,18,0.7)] flex flex-col md:flex-row z-10">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-peacock-dark/65 hover:bg-peacock-dark border border-white/10 hover:border-gold-liquid text-ivory transition-colors flex items-center justify-center cursor-pointer outline-none"
                aria-label="Close image viewer"
              >
                <X size={18} />
              </button>

              {/* Image Column */}
              <div className="md:w-3/5 bg-black flex items-center justify-center p-4">
                <img
                  src={selectedImage.src}
                  alt={selectedImage.title}
                  className="max-w-full max-h-[75vh] md:max-h-[60vh] object-contain rounded-lg shadow-lg border border-white/5"
                />
              </div>

              {/* Content Column */}
              <div className="md:w-2/5 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gold-liquid">
                    {selectedImage.category}
                  </span>
                  
                  <h3 className="font-english font-semibold text-xl md:text-2xl text-ivory mt-1 mb-2 tracking-wide">
                    {selectedImage.title}
                  </h3>
                  
                  <span className="inline-block text-[11px] font-semibold text-gold-muted border border-gold-muted/30 px-2 py-0.5 rounded mb-4">
                    📍 {selectedImage.location}
                  </span>

                  <p className="text-xs md:text-sm text-gold-muted/95 leading-relaxed">
                    {selectedImage.description}
                  </p>
                </div>

                {/* Social Share Controls */}
                <div className="mt-8 pt-6 border-t border-white/10">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-gold-muted block mb-3.5">
                    Share Divine Experience
                  </span>

                  <div className="flex flex-wrap gap-2.5">
                    {/* Copy Link Button */}
                    <button
                      onClick={() => handleShareCopy(selectedImage)}
                      className="px-3.5 py-2.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.08] text-xs font-semibold text-ivory border border-white/10 flex items-center gap-2 transition-all duration-200 cursor-pointer outline-none select-none"
                    >
                      <Copy size={13} className="text-gold-liquid" />
                      <span>{copied ? 'Copied!' : 'Copy Link'}</span>
                    </button>

                    {/* WhatsApp Button */}
                    <button
                      onClick={() => handleWhatsAppShare(selectedImage)}
                      className="p-2.5 rounded-lg bg-white/[0.03] hover:bg-emerald/10 text-ivory border border-white/10 hover:border-emerald/30 flex items-center justify-center transition-all duration-200 cursor-pointer outline-none"
                      aria-label="Share on WhatsApp"
                    >
                      <MessageSquare size={14} className="text-emerald" />
                    </button>

                    {/* Twitter/X Button */}
                    <button
                      onClick={() => handleTwitterShare(selectedImage)}
                      className="p-2.5 rounded-lg bg-white/[0.03] hover:bg-gold-liquid/10 text-ivory border border-white/10 hover:border-gold-liquid/30 flex items-center justify-center transition-all duration-200 cursor-pointer outline-none"
                      aria-label="Share on Twitter"
                    >
                      <svg className="w-3.5 h-3.5 fill-current text-gold-liquid" viewBox="0 0 24 24">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
