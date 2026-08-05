import { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { StatsCounter } from './components/StatsCounter';
import { YoutubeHub } from './components/YoutubeHub';
import { EventServices } from './components/EventServices';
import { Gallery } from './components/Gallery';
import { BioAndLyrics } from './components/BioAndLyrics';
import { FAQSection } from './components/FAQSection';
import { Footer } from './components/Footer';
import { FloatingSocialDock } from './components/FloatingSocialDock';

function App() {
  const [lang, setLang] = useState<'EN' | 'HI'>('EN');
  const [isDesktop, setIsDesktop] = useState(false);
  
  const cursorRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  // Detect screen size for custom cursor fallback
  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth > 1024);
    };
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  // Custom Magnetic Cursor trail physics
  useEffect(() => {
    if (!isDesktop) return;

    const onMouseMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      
      if (dotRef.current) {
        dotRef.current.style.left = `${x}px`;
        dotRef.current.style.top = `${y}px`;
      }
      
      if (cursorRef.current) {
        gsap.to(cursorRef.current, {
          left: x,
          top: y,
          duration: 0.22,
          ease: 'power2.out',
        });
      }
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      // Expand cursor on hovering interactive elements
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('.group') || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.cursor-pointer')
      ) {
        if (cursorRef.current) {
          gsap.to(cursorRef.current, {
            scale: 1.8,
            backgroundColor: 'rgba(243, 202, 107, 0.12)',
            borderColor: '#FFDF94',
            borderWidth: '1.5px',
            duration: 0.3,
          });
        }
      }
    };

    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('.group') || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.cursor-pointer')
      ) {
        if (cursorRef.current) {
          gsap.to(cursorRef.current, {
            scale: 1,
            backgroundColor: 'transparent',
            borderColor: '#F3CA6B',
            borderWidth: '2px',
            duration: 0.3,
          });
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, [isDesktop]);

  return (
    <>
      {/* Custom Gold Magnetic Cursor */}
      {isDesktop && (
        <>
          <div ref={cursorRef} className="custom-cursor" style={{ left: 0, top: 0 }} />
          <div ref={dotRef} className="custom-cursor-dot" style={{ left: 0, top: 0 }} />
        </>
      )}

      {/* Main Page Layout Wrapper */}
      <div className="flex flex-col min-h-screen bg-peacock-dark text-ivory selection:bg-gold-liquid selection:text-peacock-dark">
        <Header currentLang={lang} setLang={setLang} />
        
        <main className="flex-grow">
          {/* Hero Section (including audio HUD & Booking form) */}
          <Hero currentLang={lang} />
          
          {/* YouTube Live Counter statistics */}
          <StatsCounter currentLang={lang} />
          
          {/* YouTube Hub Spotlight and grid */}
          <YoutubeHub currentLang={lang} />

          {/* Devotional Performances & Event Services with Stage Photo */}
          <EventServices currentLang={lang} />
          
          {/* Photo Masonry Gallery with share & lightbox */}
          <Gallery currentLang={lang} />
          
          {/* Story narratives and Bhajan Lyric accordions */}
          <BioAndLyrics currentLang={lang} />

          {/* Frequently Asked Questions Knowledge Base for SEO & GEO */}
          <FAQSection currentLang={lang} />
        </main>
        
        <Footer currentLang={lang} setLang={setLang} />
        
        {/* Floating Social & Streaming Music Dock */}
        <FloatingSocialDock currentLang={lang} />
      </div>
    </>
  );
}

export default App;
