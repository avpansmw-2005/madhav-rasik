import React, { useRef, useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Play, Pause, Volume2, VolumeX, Bell, X } from 'lucide-react';

interface AudioVisualizerProps {
  externalAudioRef?: React.RefObject<HTMLAudioElement | null>;
  isMutedGlobal?: boolean;
  setIsMutedGlobal?: (muted: boolean) => void;
}

export const AudioVisualizer: React.FC<AudioVisualizerProps> = ({
  externalAudioRef,
  isMutedGlobal,
  setIsMutedGlobal
}) => {
  const localAudioRef = useRef<HTMLAudioElement>(null);
  // Use external ref if provided, otherwise fallback to local ref
  const audioRef = externalAudioRef || localAudioRef;
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showToast, setShowToast] = useState(true);
  const [hasTappedToast, setHasTappedToast] = useState(false);
  const [analyser, setAnalyser] = useState<AnalyserNode | null>(null);
  const [audioCtx, setAudioCtx] = useState<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Unified mute function that updates HTMLAudioElement, Web Audio GainNode, and React state
  const applyMuteState = (muted: boolean) => {
    setIsMuted(muted);
    if (audioRef.current) {
      audioRef.current.muted = muted;
      audioRef.current.volume = muted ? 0 : 1;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.gain.value = muted ? 0 : 1;
    }
    if (setIsMutedGlobal) {
      setIsMutedGlobal(muted);
    }
  };

  // Sync with global mute state if available
  useEffect(() => {
    if (isMutedGlobal !== undefined) {
      applyMuteState(isMutedGlobal);
    }
  }, [isMutedGlobal]);

  // Audio source URL - Master Recording of Madhav Rasik
  const audioUrl = encodeURI("/Shri Radha- Madhav Rasik MASTER.wav");

  // Initialize Web Audio API on first Play
  const initAudioContext = () => {
    if (audioCtx || !audioRef.current) return;

    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      const analyserNode = ctx.createAnalyser();
      analyserNode.fftSize = 64; // Low fftSize for compact, beautiful visualizer bars

      const gainNode = ctx.createGain();
      gainNode.gain.value = isMuted ? 0 : 1;
      gainNodeRef.current = gainNode;

      // Enable CORS on audio element
      audioRef.current.crossOrigin = "anonymous";
      
      const source = ctx.createMediaElementSource(audioRef.current);
      source.connect(gainNode);
      gainNode.connect(analyserNode);
      analyserNode.connect(ctx.destination);

      setAudioCtx(ctx);
      setAnalyser(analyserNode);
    } catch (e) {
      console.warn("Web Audio API not fully supported, using procedural visualizer fallback:", e);
    }
  };

  // Toggle Play / Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    initAudioContext();

    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        // Automatically unmute when they click play
        if (isMuted) {
          handleUnmute();
        }
      }).catch(err => {
        console.error("Audio play failed:", err);
      });
    }
  };

  // Handle Unmute
  const handleUnmute = () => {
    applyMuteState(false);
  };

  // Toggle Mute with Mobile AudioContext resume & play trigger
  const toggleMute = (e?: React.SyntheticEvent) => {
    if (e) {
      e.stopPropagation();
    }
    initAudioContext();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const nextMuteState = !isMuted;
    applyMuteState(nextMuteState);

    // If unmuting, start playing if paused so sound is immediately audible
    if (!nextMuteState && audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play().then(() => {
          setIsPlaying(true);
        }).catch((err) => {
          console.warn("Play on unmute failed:", err);
        });
      }
    }
  };

  // Tap for Divine Sound (Toast Click)
  const handleToastClick = () => {
    if (!audioRef.current) return;
    initAudioContext();
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    
    applyMuteState(false);
    setHasTappedToast(true);
    
    audioRef.current.play().then(() => {
      setIsPlaying(true);
    }).catch(err => {
      console.error("Failed to autoplay audio:", err);
    });
  };

  // Canvas visualizer loop (Runs ONLY when playing to save CPU/battery on mobile)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number | null = null;
    const bufferLength = analyser ? analyser.frequencyBinCount : 16;
    const dataArray = new Uint8Array(bufferLength);

    const drawFrame = (active: boolean) => {
      const width = canvas.width;
      const height = canvas.height;
      
      ctx.clearRect(0, 0, width, height);

      if (analyser && active) {
        analyser.getByteFrequencyData(dataArray);
      } else if (active) {
        // Procedural simulation if analyzer fails
        const t = performance.now() * 0.005;
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = Math.abs(Math.sin(t + i * 0.4) * 80) + Math.random() * 20 + 30;
        }
      } else {
        // Flat line when paused
        for (let i = 0; i < bufferLength; i++) {
          dataArray[i] = 10;
        }
      }

      const barWidth = (width / bufferLength) * 0.7;
      const barGap = (width / bufferLength) * 0.3;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        // Calculate height
        const val = dataArray[i] / 255; // 0 to 1
        const barHeight = Math.max(4, val * height * 0.95);
        
        // Liquid gold gradient
        const gradient = ctx.createLinearGradient(0, height - barHeight, 0, height);
        gradient.addColorStop(0, '#FFDF94'); // Gold light
        gradient.addColorStop(0.5, '#F3CA6B'); // Gold
        gradient.addColorStop(1, '#E66A00'); // Saffron accent

        ctx.fillStyle = gradient;
        
        // Draw rounded rectangle for bar
        const y = height - barHeight;
        ctx.beginPath();
        if (ctx.roundRect) {
          ctx.roundRect(x, y, barWidth, barHeight, 2);
        } else {
          ctx.rect(x, y, barWidth, barHeight);
        }
        ctx.fill();

        x += barWidth + barGap;
      }
    };

    if (!isPlaying) {
      // Draw static flat line ONCE, do NOT run requestAnimationFrame loop when paused
      drawFrame(false);
      return;
    }

    const render = () => {
      drawFrame(true);
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationId !== null) {
        cancelAnimationFrame(animationId);
      }
    };
  }, [analyser, isPlaying]);

  return (
    <>
      {/* Hidden Audio element (only created if no external ref provided) */}
      {!externalAudioRef && (
        <audio
          ref={localAudioRef}
          src={audioUrl}
          loop
          preload="auto"
          muted={isMuted}
        />
      )}

      {/* Audio visualizer bar container */}
      <div className="glass-panel rounded-full px-5 py-3 flex items-center justify-between gap-6 max-w-md w-full shadow-lg relative overflow-hidden group">
        {/* Shimmer background animation */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-gold-liquid/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
        
        <div className="flex items-center gap-3">
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className="w-10 h-10 rounded-full bg-gold-liquid text-peacock-dark flex items-center justify-center transition-all duration-300 hover:scale-105 hover:bg-gold-glow focus:outline-none shadow-md cursor-pointer"
            aria-label={isPlaying ? "Pause Devotional Music" : "Play Devotional Music"}
          >
            {isPlaying ? <Pause size={18} fill="currentColor" /> : <Play size={18} className="ml-0.5" fill="currentColor" />}
          </button>

          {/* Track Information */}
          <div className="flex flex-col select-none">
            <span className="text-[11px] uppercase tracking-wider text-gold-muted font-semibold">Madhav Rasik Voice</span>
            <span className="text-xs text-ivory font-bold truncate max-w-[190px]">
              Shri Radha — Master Recording
            </span>
          </div>
        </div>

        {/* Dynamic Canvas Visualizer */}
        <div className="w-24 h-8">
          <canvas
            ref={canvasRef}
            width={96}
            height={32}
            className="w-full h-full opacity-80"
          />
        </div>

        {/* Volume Mute Toggle */}
        <button
          type="button"
          onClick={toggleMute}
          onTouchEnd={(e) => {
            e.preventDefault();
            toggleMute(e);
          }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-gold-muted hover:text-gold-liquid hover:bg-white/10 transition-colors duration-200 focus:outline-none cursor-pointer touch-manipulation flex-shrink-0"
          aria-label={isMuted ? "Unmute sound" : "Mute sound"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </div>

      {/* Floating Divine Sound Controller (Portaled to document.body for top-level stacking) */}
      {showToast && typeof document !== 'undefined' && createPortal(
        !hasTappedToast ? (
          <button
            type="button"
            onClick={handleToastClick}
            onTouchEnd={(e) => {
              e.preventDefault();
              handleToastClick();
            }}
            className="fixed bottom-6 left-6 z-[9999999] bg-[#FAF6EE] text-[#8C6A1F] hover:text-[#B34700] flex items-center gap-2.5 px-5 py-3.5 rounded-full shadow-[0_12px_40px_rgba(27,23,16,0.3)] border-2 border-[#8C6A1F] hover:scale-105 transition-all duration-300 animate-bounce cursor-pointer group pointer-events-auto touch-manipulation"
            style={{ position: 'fixed', zIndex: 9999999 }}
            aria-label="Tap for Divine Sound"
          >
            <Bell size={18} className="animate-wiggle text-[#B34700] group-hover:text-[#8C6A1F]" />
            <span className="text-xs font-bold tracking-wide uppercase select-none">
              Tap for Divine Sound 🔔
            </span>
          </button>
        ) : (
          <div
            className="fixed bottom-6 left-6 z-[9999999] bg-[#FAF6EE] text-[#1B1710] flex items-center gap-3 px-4 py-2.5 rounded-full shadow-[0_12px_40px_rgba(27,23,16,0.35)] border-2 border-[#8C6A1F] backdrop-blur-md transition-all duration-300 pointer-events-auto"
            style={{ position: 'fixed', zIndex: 9999999 }}
          >
            {/* Play / Pause button at exact same location */}
            <button
              type="button"
              onClick={togglePlay}
              onTouchEnd={(e) => {
                e.preventDefault();
                togglePlay();
              }}
              className="w-9 h-9 rounded-full bg-[#8C6A1F] text-white flex items-center justify-center hover:bg-[#B34700] transition-colors shadow-md cursor-pointer focus:outline-none touch-manipulation"
              aria-label={isPlaying ? "Pause Divine Sound" : "Play Divine Sound"}
            >
              {isPlaying ? <Pause size={16} fill="currentColor" /> : <Play size={16} className="ml-0.5" fill="currentColor" />}
            </button>

            {/* Track Info */}
            <div className="flex flex-col text-left select-none pr-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#8C6A1F]">Divine Sound</span>
              <span className="text-xs font-bold text-[#1B1710]">
                {isPlaying ? "Playing..." : "Paused"}
              </span>
            </div>

            {/* Mute Toggle */}
            <button
              type="button"
              onClick={toggleMute}
              onTouchEnd={(e) => {
                e.preventDefault();
                toggleMute(e);
              }}
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#8C6A1F] hover:text-[#B34700] hover:bg-[#8C6A1F]/10 transition-colors cursor-pointer touch-manipulation flex-shrink-0"
              aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            >
              {isMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
            </button>

            {/* Close Button */}
            <button
              onClick={() => setShowToast(false)}
              className="text-[#6E5C3B] hover:text-[#1B1710] p-1 transition-colors cursor-pointer ml-1"
              aria-label="Close sound player widget"
            >
              <X size={14} />
            </button>
          </div>
        ),
        document.body
      )}

      <style>{`
        @keyframes wiggle {
          0%, 100% { transform: rotate(0); }
          15% { transform: rotate(-15deg); }
          30% { transform: rotate(10deg); }
          45% { transform: rotate(-10deg); }
          60% { transform: rotate(5deg); }
          75% { transform: rotate(-5deg); }
        }
        .animate-wiggle {
          animation: wiggle 2s ease-in-out infinite;
        }
      `}</style>
    </>
  );
};
