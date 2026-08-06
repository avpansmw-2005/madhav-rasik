import React, { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";
import { translations, type Language } from "../i18n/translations";

interface FAQSectionProps {
  currentLang: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ currentLang }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const t = translations[currentLang].faq || {
    badge: "Knowledge Base & Booking Info",
    title: "Frequently Asked Questions",
    sub: "Everything you need to know about Madhav Rasik, booking Shri Radha Naam Sankirtan, and streaming official tracks.",
    q1: "Who is Madhav Rasik?",
    a1: "Madhav Rasik (also known as Madhav Manish) is a soulful devotional vocalist and kirtan artist guided by the divine grace of Shri Radha Rani and Thakur Shree Radha Raman Lal Ji. He started his sacred singing journey performing at holy shrines including Shri Anand Bhawan Bhaleshwar Mahadev Temple and Maa Tara Devi Temple in Himachal Pradesh. Based in Brampton, Ontario, Canada, he spreads the bliss of Shri Radha Naam Sankirtan, Krishna Bhajans, and Mata Rani Bhajans across Canada, Vrindavan, and worldwide.",
    q2: "How can I book Madhav Rasik for a Kirtan, Jagran, or Bhajan Sandhya?",
    a2: "You can book Madhav Rasik for private Kirtan sessions, Jagrans, Mata Ki Chowki, Bhajan Sandhya, and spiritual festivals by emailing madhavrasikofficial1@gmail.com or calling +1 (437) 655-5535.",
    q3: "Where can I listen to Madhav Rasik's official music?",
    a3: "Madhav Rasik's devotional songs are available on Spotify (under Madhav Manish), YouTube (@madhav_rasik with 2K+ subscribers), Amazon Music, and Instagram (@madhav_rasik__official).",
    q4: "Does Madhav Rasik perform in Brampton, Canada and internationally?",
    a4: "Yes, Madhav Rasik regularly performs Shri Radha Naam Sankirtan, Krishna Bhajans, and devotional concerts in Brampton, Toronto, Vancouver, across Canada, Vrindavan (India), and international venues.",
  };

  const faqs = [
    { q: t.q1, a: t.a1 },
    { q: t.q2, a: t.a2 },
    { q: t.q3, a: t.a3 },
    { q: t.q4, a: t.a4 },
  ];

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="py-20 bg-sandalwood-light/40 border-t border-gold-liquid/15 relative overflow-hidden"
    >
      <div className="max-w-4xl mx-auto px-4 relative z-10">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-saffron/10 border border-saffron/30 text-saffron text-xs font-semibold uppercase tracking-widest">
            <HelpCircle size={14} />
            <span>{t.badge}</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#8C6A1F]">
            {t.title}
          </h2>
          <p className="text-sm md:text-base text-[#4A3B2C]/80 max-w-2xl mx-auto">
            {t.sub}
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white/80 border border-[#8C6A1F]/20 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:border-[#8C6A1F]/40"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-base md:text-lg text-[#3E2723] pr-4">
                    {faq.q}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`text-[#8C6A1F] transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "transform rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-sm md:text-base text-[#4A3B2C] leading-relaxed border-t border-[#8C6A1F]/10 bg-[#FAF6EE]/50">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
