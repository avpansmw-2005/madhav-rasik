import React, { useState } from 'react';
import { Music, ChevronDown, ChevronUp, BookOpen, Disc, Play } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

interface Bhajan {
  title: string;
  subTitle: string;
  raag: string;
  taal: string;
  devanagari: string;
  transliteration: string;
  streamUrl: string;
}

const BHAJANS: Bhajan[] = [
  {
    title: 'Madhurashtakam',
    subTitle: 'मधुराष्टकम् - The Sweetness of Krishna',
    raag: 'Raag Yaman',
    taal: 'Kaherva (8 Beats)',
    devanagari: 'अधरं मधुरं वदनं मधुरं नयनं मधुरं हसितं मधुरम्।\nहृदयं मधुरं गमनं मधुरं मधुराधिपतेरखिलं मधुरम्॥\n\nवचनं मधुरं चरितं मधुरं वसनं मधुरं वलितं मधुरम्।\nचलितं मधुरं भ्रमितं मधुरं मधुराधिपतेरखिलं मधुरम्॥',
    transliteration: 'Adharam Madhuram Vadanam Madhuram Nayanam Madhuram Hasitam Madhuram...\nHridauyam Madhuram Gamanam Madhuram Madhuradhipater Akhilam Madhuram...\n\nVachanam Madhuram Charitam Madhuram Vasanam Madhuram Valitam Madhuram...\nChalitam Madhuram Bhramitam Madhuram Madhuradhipater Akhilam Madhuram...',
    streamUrl: 'https://www.youtube.com/results?search_query=Madhurashtakam+Radhe+Govind+Sangeet',
  },
  {
    title: 'Shri Krishna Govind',
    subTitle: 'श्री कृष्ण गोविन्द हरे मुरारी - Meditative Chant',
    raag: 'Raag Bhairavi',
    taal: 'Dadra (6 Beats)',
    devanagari: 'श्री कृष्ण गोविन्द हरे मुरारी, हे नाथ नारायण वासुदेवा।\nपितु मात स्वामी सखा हमारे, हे नाथ नारायण वासुदेवा॥\n\nराधे गोविन्द भजो राधेश्याम, गोविन्द बोलो गोपाल बोलो।\nप्यारे गोविन्द बोलो हरी गोपाल बोलो॥',
    transliteration: 'Shri Krishna Govind Hare Murari, Hey Nath Narayan Vasudeva...\nPitu Mata Swami Sakha Hamare, Hey Nath Narayan Vasudeva...\n\nRadhe Govind Bhajo Radheshyam, Govind Bolo Gopal Bolo...\nPyare Govind Bolo Hari Gopal Bolo...',
    streamUrl: 'https://www.youtube.com/results?search_query=Shri+Krishna+Govind+Radhe+Govind+Sangeet',
  },
  {
    title: 'Achyutam Keshavam',
    subTitle: 'अच्युतम् केशवम् - Live in Toronto',
    raag: 'Raag Yaman Kalyan',
    taal: 'Kaherva (8 Beats)',
    devanagari: 'अच्युतं केशवं कृष्ण दामोदरं, राम नारायणं जानकी वल्लभम्।\nकौन कहता है भगवान आते नहीं, तुम मीरा के जैसे बुलाते नहीं॥\n\nकौन कहता है भगवान खाते नहीं, बेर शबरी के जैसे खिलाते नहीं।\nअच्युतं केशवं कृष्ण दामोदरं॥',
    transliteration: 'Achyutam Keshavam Krishna Damodaram, Rama Narayanam Janaki Vallabham...\nKaun Kehta Hai Bhagwan Aate Nahi, Tum Meera Ke Jaise Bulate Nahi...\n\nKaun Kehta Hai Bhagwan Khaate Nahi, Ber Shabri Ke Jaise Khilate Nahi...\nAchyutam Keshavam Krishna Damodaram...',
    streamUrl: 'https://www.youtube.com/results?search_query=Achyutam+Keshavam+Radhe+Govind+Sangeet',
  },
];

interface BioAndLyricsProps {
  currentLang?: Language;
}

export const BioAndLyrics: React.FC<BioAndLyricsProps> = ({ currentLang = 'EN' }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const t = translations[currentLang].bio;

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="story" className="py-20 bg-peacock-dark relative overflow-hidden">
      {/* Decorative Aura */}
      <div className="absolute right-0 top-1/4 w-96 h-96 rounded-full bg-emerald-hover/5 blur-3xl" />
      <div className="absolute left-0 bottom-1/4 w-96 h-96 rounded-full bg-saffron/5 blur-3xl" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Story/Bio */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-gold-liquid font-bold block">
              {t.badge}
            </span>
            
            <h2 className={`${currentLang === 'HI' ? 'font-devanagari' : 'font-english'} text-4xl md:text-5xl text-ivory leading-tight`}>
              {t.title}
            </h2>
            
            <h3 className="font-english text-lg text-gold-liquid tracking-wider font-semibold">
              {currentLang === 'EN' ? "The Journey of Faith & Music" : "संगीत एवं भक्ति साधना"}
            </h3>

            <div className="space-y-4 text-sm text-gold-muted/95 leading-relaxed font-sans">
              <p>{t.p1}</p>
              <p>{t.p2}</p>
              <p>{t.p3}</p>
              <p>{t.p4}</p>
              <p>{t.p5}</p>
              <div className="border-l-2 border-gold-liquid pl-4 py-2 text-ivory bg-gold-liquid/5 rounded-r-lg font-devanagari text-sm md:text-base leading-relaxed shadow-sm">
                {t.quote}
              </div>
            </div>
            
            <div className="pt-4 flex items-center gap-4">
              <div className="flex -space-x-2.5">
                <div className="w-9 h-9 rounded-full border border-gold-liquid/30 bg-peacock-medium flex items-center justify-center text-[10px] text-gold-liquid font-bold">TOR</div>
                <div className="w-9 h-9 rounded-full border border-gold-liquid/30 bg-peacock-medium flex items-center justify-center text-[10px] text-gold-liquid font-bold">VAN</div>
                <div className="w-9 h-9 rounded-full border border-gold-liquid/30 bg-peacock-medium flex items-center justify-center text-[10px] text-gold-liquid font-bold">CGY</div>
              </div>
              <span className="text-xs font-semibold text-gold-muted">
                {currentLang === 'EN' ? "Serving GTA, Metro Vancouver, Calgary & across North America." : "कनाडा, अमेरिका एवं विश्वभर में सेवारत।"}
              </span>
            </div>
          </div>

          {/* Right Column: Lyric Accordion Drawer */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] text-gold-liquid font-bold block">
              {t.lyricsTitle}
            </span>
            
            <h3 className="font-english text-xl text-ivory tracking-wider font-semibold flex items-center gap-2 mb-6">
              <BookOpen size={20} className="text-gold-liquid" /> {t.lyricsSub}
            </h3>

            <div className="space-y-4">
              {BHAJANS.map((bhajan, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={index}
                    className={`glass-panel rounded-xl overflow-hidden transition-all duration-300 border ${
                      isOpen ? 'border-gold-liquid/30 bg-white/[0.04]' : 'border-white/5 bg-transparent hover:border-gold-liquid/20'
                    }`}
                  >
                    {/* Header trigger */}
                    <button
                      onClick={() => toggleAccordion(index)}
                      className="w-full px-5 py-4 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                          isOpen ? 'bg-gold-liquid border-gold-liquid text-peacock-dark' : 'border-white/10 text-gold-liquid'
                        }`}>
                          <Music size={14} />
                        </div>
                        <div>
                          <h4 className="font-english font-bold text-sm md:text-base text-ivory tracking-wide">
                            {bhajan.title}
                          </h4>
                          <p className="text-[10px] font-semibold text-gold-muted/80 tracking-wide uppercase mt-0.5">
                            {bhajan.raag} • {bhajan.taal}
                          </p>
                        </div>
                      </div>
                      <div className="text-gold-muted">
                        {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                      </div>
                    </button>

                    {/* Expandable Body */}
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 border-t border-white/5' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="p-5 space-y-6">
                          
                          {/* Metadata row */}
                          <div className="grid grid-cols-2 gap-4 bg-peacock-dark/50 p-3 rounded-lg border border-white/5">
                            <div className="flex items-center gap-2">
                              <Disc size={13} className="text-saffron" />
                              <div className="text-[10px]">
                                <span className="text-gold-muted block uppercase font-bold">Raga Basis</span>
                                <span className="text-ivory font-semibold">{bhajan.raag}</span>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Music size={13} className="text-emerald" />
                              <div className="text-[10px]">
                                <span className="text-gold-muted block uppercase font-bold">Rhythm / Taal</span>
                                <span className="text-ivory font-semibold">{bhajan.taal}</span>
                              </div>
                            </div>
                          </div>

                          {currentLang === 'EN' ? (
                            <>
                              {/* Transliteration First in English Mode */}
                              <div className="space-y-2.5">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-gold-liquid">
                                  English Lyrics & Transliteration
                                </span>
                                <p className="font-sans text-xs md:text-sm leading-relaxed text-ivory whitespace-pre-line bg-white/[0.01] p-4 rounded-lg border border-white/5 shadow-inner">
                                  {bhajan.transliteration}
                                </p>
                              </div>

                              {/* Devanagari Script */}
                              <div className="space-y-2.5">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-gold-muted/80">
                                  Devanagari Script (Hindi / Sanskrit)
                                </span>
                                <p className="font-devanagari text-base leading-relaxed text-gold-muted/90 whitespace-pre-line bg-white/[0.01] p-4 rounded-lg border border-white/5 shadow-inner">
                                  {bhajan.devanagari}
                                </p>
                              </div>
                            </>
                          ) : (
                            <>
                              {/* Devanagari First in Hindi Mode */}
                              <div className="space-y-2.5">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-gold-liquid">
                                  भजन बोल (देवनागरी)
                                </span>
                                <p className="font-devanagari text-lg leading-relaxed text-ivory whitespace-pre-line bg-white/[0.01] p-4 rounded-lg border border-white/5 shadow-inner">
                                  {bhajan.devanagari}
                                </p>
                              </div>

                              {/* Transliteration */}
                              <div className="space-y-2.5">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-gold-muted/80">
                                  अंग्रेजी लिप्यांतर (Transliteration)
                                </span>
                                <p className="font-sans text-xs md:text-sm leading-relaxed text-gold-muted/90 whitespace-pre-line bg-white/[0.01] p-4 rounded-lg border border-white/5 shadow-inner">
                                  {bhajan.transliteration}
                                </p>
                              </div>
                            </>
                          )}

                          {/* Action Link */}
                          <div className="pt-2">
                            <a
                              href={bhajan.streamUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gold-liquid text-peacock-dark text-[10px] uppercase font-bold tracking-widest hover:bg-gold-glow hover:scale-105 transition-all duration-200 cursor-pointer shadow-md select-none"
                            >
                              <Play size={10} fill="currentColor" /> Listen to recording
                            </a>
                          </div>

                        </div>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
