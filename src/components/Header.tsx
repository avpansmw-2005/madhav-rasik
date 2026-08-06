import React, { useState, useEffect } from "react";
import { Clock, Menu, X, Mail, Phone, Globe } from "lucide-react";
import { translations, type Language } from "../i18n/translations";

interface HeaderProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentLang, setLang }) => {
  const [torontoTime, setTorontoTime] = useState("");
  const [vancouverTime, setVancouverTime] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = translations[currentLang].nav;

  // Dynamic Timezone calculation
  useEffect(() => {
    const updateTimes = () => {
      const options: Intl.DateTimeFormatOptions = {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      };
      try {
        setTorontoTime(
          new Date().toLocaleString("en-US", {
            ...options,
            timeZone: "America/Toronto",
          }),
        );
        setVancouverTime(
          new Date().toLocaleString("en-US", {
            ...options,
            timeZone: "America/Vancouver",
          }),
        );
      } catch (e) {
        setTorontoTime("EST");
        setVancouverTime("PST");
      }
    };

    updateTimes();
    const interval = setInterval(updateTimes, 30000);
    return () => clearInterval(interval);
  }, []);

  // Scroll effect on header height
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 px-4 md:px-8 py-3.5 ${
        mobileMenuOpen
          ? "bg-[#FAF6EE] shadow-md border-b border-[#8C6A1F]/20"
          : scrolled
            ? "bg-[#FAF6EE]/40 backdrop-blur-xl shadow-md border-b border-[#8C6A1F]/20"
            : "bg-[#FAF6EE]/40 backdrop-blur-md border-b border-[#8C6A1F]/10"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Left: Monogram / Logo */}
        <div
          className="flex flex-col cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <span className="font-english text-lg md:text-xl font-bold tracking-widest text-[#8C6A1F] hover:text-[#B34700] transition-colors duration-300">
            MADHAV RASIK
          </span>
          <span className="text-[9px] uppercase tracking-[0.3em] text-[#6E5C3B] font-bold mt-0.5">
            Devotional Vocalist
          </span>
        </div>

        {/* Center: Floating pill menu */}
        <nav className="hidden md:flex items-center gap-5 bg-[#FAF6EE]/90 rounded-full px-6 py-2.5 shadow-sm border border-[#8C6A1F]/30 backdrop-blur-xl">
          <button
            onClick={() => scrollToSection("media")}
            className="text-xs font-bold tracking-wider text-[#6E5C3B] hover:text-[#8C6A1F] transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            {t.music}
          </button>
          <button
            onClick={() => scrollToSection("gallery")}
            className="text-xs font-bold tracking-wider text-[#6E5C3B] hover:text-[#8C6A1F] transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            {t.gallery}
          </button>
          <button
            onClick={() => scrollToSection("story")}
            className="text-xs font-bold tracking-wider text-[#6E5C3B] hover:text-[#8C6A1F] transition-colors duration-250 cursor-pointer focus:outline-none"
          >
            {t.story}
          </button>

          <div className="w-[1px] h-4 bg-[#8C6A1F]/20" />

          {/* EST / PST Timezone Indicators */}
          <div className="flex items-center gap-3 text-[11px] font-bold text-[#6E5C3B]">
            <Clock size={12} className="text-[#B34700] animate-pulse" />
            <span className="select-none uppercase tracking-wider">
              {t.torontoTime}:{" "}
              <strong className="text-[#1B1710] font-sans font-bold">
                {torontoTime}
              </strong>
            </span>
            <span className="select-none uppercase tracking-wider">
              {t.vancouverTime}:{" "}
              <strong className="text-[#1B1710] font-sans font-bold">
                {vancouverTime}
              </strong>
            </span>
          </div>

          <div className="w-[1px] h-4 bg-[#8C6A1F]/20" />

          {/* Language Switcher Button Group */}
          <div className="flex items-center bg-[#FAF6EE] border border-[#8C6A1F]/30 rounded-full p-0.5">
            <button
              onClick={() => setLang("EN")}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                currentLang === "EN"
                  ? "bg-[#8C6A1F] text-white shadow-sm"
                  : "text-[#6E5C3B] hover:text-[#1B1710]"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("HI")}
              className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider transition-all duration-300 cursor-pointer ${
                currentLang === "HI"
                  ? "bg-[#8C6A1F] text-white shadow-sm"
                  : "text-[#6E5C3B] hover:text-[#1B1710]"
              }`}
            >
              HI
            </button>
          </div>
        </nav>

        {/* Right: Contact icons + YT, Insta, FB Icons ONLY */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Email — icon only with tooltip */}
          <div className="relative group">
            <a
              href="mailto:madhavrasikofficial1@gmail.com"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FAF6EE] border border-[#8C6A1F]/40 text-[#8C6A1F] hover:text-white hover:border-[#8C6A1F] hover:bg-[#8C6A1F] transition-all duration-300 shadow-sm flex-shrink-0"
              aria-label="Email madhavrasikofficial1@gmail.com"
            >
              <Mail size={15} strokeWidth={2.2} />
            </a>
            {/* Tooltip */}
            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-[#1B1710] border border-[#8C6A1F]/30 text-[11px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-lg">
              madhavrasikofficial1@gmail.com
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#1B1710] border-t border-l border-[#8C6A1F]/30 rotate-45" />
            </div>
          </div>

          {/* Phone — icon only with tooltip */}
          <div className="relative group">
            <a
              href="tel:+14376555535"
              className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FAF6EE] border border-[#8C6A1F]/40 text-[#8C6A1F] hover:text-white hover:border-[#8C6A1F] hover:bg-[#8C6A1F] transition-all duration-300 shadow-sm flex-shrink-0"
              aria-label="Call +1 (437) 655-5535"
            >
              <Phone size={15} strokeWidth={2.2} />
            </a>
            {/* Tooltip */}
            <div className="pointer-events-none absolute top-full left-1/2 -translate-x-1/2 mt-2 px-3 py-1.5 rounded-lg bg-[#1B1710] border border-[#8C6A1F]/30 text-[11px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-50 shadow-lg">
              +1 (437) 655-5535
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#1B1710] border-t border-l border-[#8C6A1F]/30 rotate-45" />
            </div>
          </div>

          {/* YouTube Icon (Real Colored) */}
          <a
            href="https://www.youtube.com/@madhav_rasik"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-[#FF0000] flex items-center justify-center text-white shadow-[0_0_10px_rgba(255,0,0,0.35)] hover:shadow-[0_0_18px_rgba(255,0,0,0.75)] hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="YouTube @Madhav_Rasik"
            aria-label="YouTube Channel"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>

          {/* Instagram Icon (Real Colored) */}
          <a
            href="https://www.instagram.com/madhav_rasik__official"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-[0_0_10px_rgba(220,39,67,0.35)] hover:shadow-[0_0_18px_rgba(220,39,67,0.75)] hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="Instagram @madhav_rasik__official"
            aria-label="Instagram Profile"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* Facebook Icon (Real Colored) */}
          <a
            href="https://www.facebook.com/Radhavaa"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-[#1877F2] flex items-center justify-center text-white shadow-[0_0_10px_rgba(24,119,242,0.35)] hover:shadow-[0_0_18px_rgba(24,119,242,0.75)] hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="Facebook @Radhavaa"
            aria-label="Facebook Profile"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>

        {/* Mobile Actions: YouTube, Instagram & Hamburger Trigger */}
        <div className="flex md:hidden items-center gap-2">
          {/* YouTube Icon */}
          <a
            href="https://www.youtube.com/@madhav_rasik"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-[#FF0000] flex items-center justify-center text-white shadow-sm hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="YouTube @Madhav_Rasik"
            aria-label="YouTube Channel"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>

          {/* Instagram Icon */}
          <a
            href="https://www.instagram.com/madhav_rasik__official"
            target="_blank"
            rel="noopener noreferrer"
            className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#f09433] via-[#dc2743] to-[#bc1888] flex items-center justify-center text-white shadow-sm hover:scale-110 transition-all duration-300 flex-shrink-0"
            title="Instagram @madhav_rasik__official"
            aria-label="Instagram Profile"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            onTouchEnd={(e) => {
              e.preventDefault();
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#8C6A1F] hover:text-[#B34700] hover:bg-[#8C6A1F]/10 focus:outline-none cursor-pointer touch-manipulation flex-shrink-0"
            aria-label="Toggle mobile menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 w-full h-[calc(100vh-100%)] min-h-[calc(100vh-70px)] bg-[#FAF6EE] z-50 flex flex-col p-6 pb-12 space-y-5 border-t border-[#8C6A1F]/20 shadow-2xl overflow-y-auto">
          {/* Timezone for mobile */}
          <div className="flex items-center justify-center gap-4 bg-white/90 border border-[#8C6A1F]/30 py-3 px-4 rounded-xl text-xs font-semibold text-[#4A3B2C] shadow-sm">
            <Clock size={14} className="text-[#B34700]" />
            <span>
              Toronto:{" "}
              <strong className="text-[#1B1710] font-sans">
                {torontoTime}
              </strong>
            </span>
            <span className="w-[1px] h-3 bg-[#8C6A1F]/20" />
            <span>
              Vancouver:{" "}
              <strong className="text-[#1B1710] font-sans">
                {vancouverTime}
              </strong>
            </span>
          </div>

          <div className="flex flex-col space-y-3">
            <a
              href="mailto:madhavrasikofficial1@gmail.com"
              className="flex items-center gap-3 p-3.5 bg-white/90 border border-[#8C6A1F]/30 rounded-xl text-xs font-bold text-[#3E2723] hover:text-[#8C6A1F] shadow-sm transition-all"
            >
              <Mail size={16} className="text-[#8C6A1F]" />
              <span>madhavrasikofficial1@gmail.com</span>
            </a>
            <a
              href="tel:+14376555535"
              className="flex items-center gap-3 p-3.5 bg-white/90 border border-[#8C6A1F]/30 rounded-xl text-xs font-bold text-[#3E2723] hover:text-[#8C6A1F] shadow-sm transition-all"
            >
              <Phone size={16} className="text-[#8C6A1F]" />
              <span>+1 (437) 655-5535</span>
            </a>
            {/* Mobile Language Toggle */}
            <div className="flex items-center justify-between p-3.5 bg-white/90 border border-[#8C6A1F]/30 rounded-xl text-xs font-bold text-[#4A3B2C] shadow-sm">
              <span className="flex items-center gap-2 text-[#1B1710]">
                <Globe size={15} className="text-[#8C6A1F]" />
                <span>Language / भाषा:</span>
              </span>
              <div className="flex items-center bg-[#FAF6EE] border border-[#8C6A1F]/30 rounded-full p-0.5">
                <button
                  type="button"
                  onClick={() => setLang("EN")}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                    currentLang === "EN"
                      ? "bg-[#8C6A1F] text-white shadow-sm"
                      : "text-[#6E5C3B] hover:text-[#1B1710]"
                  }`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => setLang("HI")}
                  className={`px-3.5 py-1 rounded-full text-xs font-bold transition-all duration-300 ${
                    currentLang === "HI"
                      ? "bg-[#8C6A1F] text-white shadow-sm"
                      : "text-[#6E5C3B] hover:text-[#1B1710]"
                  }`}
                >
                  हिन्दी
                </button>
              </div>
            </div>

            <button
              onClick={() => scrollToSection("media")}
              className="w-full py-3.5 bg-white/90 border border-[#8C6A1F]/30 text-left px-5 rounded-xl text-sm font-bold tracking-wider text-[#3E2723] hover:text-[#8C6A1F] hover:bg-white shadow-sm cursor-pointer transition-all"
            >
              {t.music}
            </button>
            <button
              onClick={() => scrollToSection("gallery")}
              className="w-full py-3.5 bg-white/90 border border-[#8C6A1F]/30 text-left px-5 rounded-xl text-sm font-bold tracking-wider text-[#3E2723] hover:text-[#8C6A1F] hover:bg-white shadow-sm cursor-pointer transition-all"
            >
              {t.gallery}
            </button>
            <button
              onClick={() => scrollToSection("story")}
              className="w-full py-3.5 bg-white/90 border border-[#8C6A1F]/30 text-left px-5 rounded-xl text-sm font-bold tracking-wider text-[#3E2723] hover:text-[#8C6A1F] hover:bg-white shadow-sm cursor-pointer transition-all"
            >
              {t.story}
            </button>
            <button
              onClick={() => scrollToSection("booking")}
              className="w-full py-4 bg-gradient-to-r from-[#8C6A1F] via-[#B34700] to-[#8C6A1F] text-white rounded-xl text-center text-xs font-bold uppercase tracking-widest cursor-pointer shadow-lg hover:brightness-110 transition-all font-semibold"
            >
              ⚡ {t.booking}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
