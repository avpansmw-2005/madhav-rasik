import React, { useState, useEffect } from 'react';
import { type Language } from '../i18n/translations';
import { useSocialStats } from '../hooks/useSocialStats';

interface EventServicesProps {
  currentLang: Language;
}

const events = [
  {
    icon: '🌺',
    iconBg: 'rgba(243,202,107,0.18)',
    accentColor: '#8C6A1F',
    tag: 'Most Requested',
    tagColor: '#8C6A1F',
    tagBg: 'rgba(140,106,31,0.12)',
    en: {
      title: 'Shri Radha Naam Sankirtan & Kirtan Sandhya',
      desc: 'Soulful recitations of Shri Radha Naam and Vrindavan ras kirtans that fill every home with divine peace and spiritual joy.',
      details: 'Perfect for home poojas, community gatherings, and temple evenings. Available as a 1-hour to full-evening format with live harmonium, tabla, and chorus.',
    },
    hi: {
      title: 'श्री राधा नाम संकीर्तन एवं भक्ति संध्या',
      desc: 'श्री राधा नाम के सुमधुर संकीर्तन एवं वृंदावन रस धारा से संपूर्ण वातावरण को असीम शांति एवं आध्यात्मिक आनंद से परिपूर्ण करना।',
      details: 'गृह पूजा, सामुदायिक सत्संग एवं मंदिर संध्या के लिए आदर्श। हारमोनियम, तबला एवं भजन मंडली सहित 1 घंटे से पूर्ण संध्या तक।',
    },
  },
  {
    icon: '🪔',
    iconBg: 'rgba(179,71,0,0.18)',
    accentColor: '#B34700',
    tag: 'Night Long',
    tagColor: '#B34700',
    tagBg: 'rgba(179,71,0,0.12)',
    en: {
      title: 'Mata Ki Chowki & Grand Jagran',
      desc: 'High-energy Mata Rani bhents and night-long Jagrans filled with intense devotion, traditional percussion, and divine blessings.',
      details: 'Traditional Navratri chowkis, monthly Jagrans, and Mata celebrations. Full night format with energetic bhents, dhol, and devi stotra recitations.',
    },
    hi: {
      title: 'माता की चौकी एवं विशाल भगवती जागरण',
      desc: 'माता रानी की पावन भेंटों, भक्तिमयी भजनों एवं पूरी रात चलने वाले जागरण का भव्य एवं भक्तिमय आयोजन।',
      details: 'नवरात्रि चौकी, मासिक जागरण एवं माता उत्सव। भेंट, ढोल एवं देवी स्तोत्र पाठ सहित पूर्ण रात्रि कार्यक्रम।',
    },
  },
  {
    icon: '🕉️',
    iconBg: 'rgba(2,104,72,0.18)',
    accentColor: '#026848',
    tag: 'Raag Sangeet',
    tagColor: '#026848',
    tagBg: 'rgba(2,104,72,0.12)',
    en: {
      title: 'Krishna Bhajan Sandhya & Satsang',
      desc: 'Melodious Krishna recitals, Raag-based renditions, and spiritual satsangs for temples, cultural centres, and private gatherings.',
      details: 'Classical raag-based devotional sessions featuring Yaman, Bhairavi, and Bhairav. Ideal for cultural events, anniversaries, and exclusive private satsangs.',
    },
    hi: {
      title: 'कृष्ण भजन संध्या एवं सत्संग',
      desc: 'शास्त्रीय रागों पर आधारित श्री कृष्ण भजनों, पद गायन एवं धार्मिक सत्संगों की सुमधुर संगीतमय प्रस्तुति।',
      details: 'यमन, भैरवी एवं भैरव रागों पर आधारित भक्ति सत्र। सांस्कृतिक आयोजनों, वर्षगाँठों एवं विशेष सत्संगों के लिए आदर्श।',
    },
  },
  {
    icon: '🚩',
    iconBg: 'rgba(230,126,34,0.16)',
    accentColor: '#C2410C',
    tag: 'Hanuman Seva',
    tagColor: '#C2410C',
    tagBg: 'rgba(194,65,12,0.12)',
    en: {
      title: 'Shri Sundarkand Path',
      desc: 'Complete melodious Sundarkand recitation with sangeet, chaupai gayan, and Hanuman Chalisa for strength, protection, and removal of obstacles.',
      details: 'Traditional 2–3 hour Sundarkand paath with harmonium, dholak, and manjira. Ideal for Tuesdays, Saturdays, new beginnings, and family sankalp poojas.',
    },
    hi: {
      title: 'श्री सुंदरकाण्ड पाठ',
      desc: 'संगीतमय सुंदरकाण्ड पाठ, चौपाई गायन एवं हनुमान चालीसा — बल, रक्षा एवं संकट निवारण हेतु।',
      details: 'हारमोनियम, ढोलक एवं मंजीरा सहित पारंपरिक 2–3 घंटे का सुंदरकाण्ड पाठ। मंगलवार, शनिवार, नव आरंभ एवं पारिवारिक संकल्प पूजा के लिए आदर्श।',
    },
  },
  {
    icon: '🦚',
    iconBg: 'rgba(37,99,235,0.14)',
    accentColor: '#1D4ED8',
    tag: 'Khatu Shyam',
    tagColor: '#1D4ED8',
    tagBg: 'rgba(29,78,216,0.10)',
    en: {
      title: 'Shyam Sankirtan & Khatu Shyam Bhajan',
      desc: 'Heart-touching Khatu Naresh bhajans and Shyam sankirtan that immerse every devotee in the love of Baba Shyam.',
      details: 'Perfect for Shyam Baba chowkis, Ekadashi kirtans, Phalgun Mela celebrations, and Nishan Yatra programs. Available in chowki or full-night format.',
    },
    hi: {
      title: 'श्याम संकीर्तन एवं खाटू श्याम भजन',
      desc: 'खाटू नरेश के मनमोहक भजन एवं श्याम संकीर्तन — बाबा श्याम के प्रेम रस में सराबोर कर देने वाली प्रस्तुति।',
      details: 'श्याम बाबा की चौकी, एकादशी कीर्तन, फाल्गुन मेला एवं निशान यात्रा कार्यक्रम हेतु। चौकी अथवा पूर्ण रात्रि प्रारूप में उपलब्ध।',
    },
  },
  {
    icon: '🙏',
    iconBg: 'rgba(21,128,61,0.14)',
    accentColor: '#15803D',
    tag: 'Guru Kripa',
    tagColor: '#15803D',
    tagBg: 'rgba(21,128,61,0.10)',
    en: {
      title: 'Guruji Satsang & Guru Mahima Bhajan',
      desc: 'Serene satsang sessions with Guru vandana, Guru mahima bhajans, and spiritual discourse in the sacred Guru-Shishya tradition.',
      details: 'Suited for Guru Purnima, ashram satsangs, Guruji darbar programs, and weekly sangat gatherings. Includes Guru aarti and bhajan sangeet.',
    },
    hi: {
      title: 'गुरुजी सत्संग एवं गुरु महिमा भजन',
      desc: 'गुरु वंदना, गुरु महिमा भजन एवं आध्यात्मिक प्रवचन सहित पावन गुरु-शिष्य परंपरा का शांतिमय सत्संग।',
      details: 'गुरु पूर्णिमा, आश्रम सत्संग, गुरुजी दरबार कार्यक्रम एवं साप्ताहिक संगत हेतु। गुरु आरती एवं भजन संगीत सम्मिलित।',
    },
  },
  {
    icon: '📖',
    iconBg: 'rgba(180,83,9,0.15)',
    accentColor: '#B45309',
    tag: 'Akhand Path',
    tagColor: '#B45309',
    tagBg: 'rgba(180,83,9,0.10)',
    en: {
      title: 'Shri Ramayan Path & Akhand Ram Naam',
      desc: 'Sacred Ramcharitmanas recitation and continuous Ram Naam sankirtan that sanctify your home with Prabhu Shri Ram’s blessings.',
      details: 'Available as Akhand Ramayan (24-hour), Navahn Parayan (9-day), or single-chapter paath, concluding with hawan, aarti, and prasad distribution.',
    },
    hi: {
      title: 'श्री रामायण पाठ एवं अखण्ड राम नाम',
      desc: 'श्री रामचरितमानस पाठ एवं अखण्ड राम नाम संकीर्तन — प्रभु श्री राम की कृपा से गृह एवं परिवार का मंगल।',
      details: 'अखण्ड रामायण (24 घंटे), नवाह्न पारायण (9 दिवसीय) अथवा एकल काण्ड पाठ। हवन, आरती एवं प्रसाद वितरण सहित समापन।',
    },
  },
  {
    icon: '💒',
    iconBg: 'rgba(225,48,108,0.15)',
    accentColor: '#E1306C',
    tag: 'Auspicious',
    tagColor: '#E1306C',
    tagBg: 'rgba(225,48,108,0.10)',
    en: {
      title: 'Wedding Devotional Music & Mangal Gaan',
      desc: 'Sacred Mangal Gaan, Vedic Shloka recitations, and wedding kirtan for beautiful matrimonial celebrations.',
      details: 'Covers the full wedding ceremony: Ganesh vandana, Mangal phere, and post-ceremony kirtans. Available for Hindu, Sikh, and inter-faith ceremonies.',
    },
    hi: {
      title: 'शुभ विवाह भक्ति संगीत एवं मङ्गल गान',
      desc: 'पावन वैवाहिक आयोजनों के अवसर पर वैदिक मङ्गल गान, मंत्रोच्चार एवं भक्ति कीर्तन सेवा।',
      details: 'गणेश वंदना, मङ्गल फेरे एवं विवाहोत्तर कीर्तन सहित संपूर्ण विवाह कार्यक्रम। हिंदू, सिख एवं अंतर-धार्मिक समारोहों के लिए उपलब्ध।',
    },
  },
  {
    icon: '🌏',
    iconBg: 'rgba(0,168,225,0.15)',
    accentColor: '#0095C8',
    tag: 'Global',
    tagColor: '#0095C8',
    tagBg: 'rgba(0,168,225,0.10)',
    en: {
      title: 'Temple Festivals & Community Cultural Galas',
      desc: 'Inspiring devotional performances for temple fundraisers and community galas across Canada, USA, India and worldwide.',
      details: 'Large-scale stage performances for ISKCON events, mandir fundraisers, Diwali galas, and South Asian cultural festivals. Fully equipped with PA system and professional setup.',
    },
    hi: {
      title: 'मंदिर उत्सव एवं सांस्कृतिक महोत्सव',
      desc: 'कनाडा, अमेरिका एवं भारत के प्रमुख मंदिरों और धार्मिक संस्थाओं में पावन संकीर्तन एवं सांस्कृतिक प्रस्तुति।',
      details: 'ISKCON कार्यक्रम, मंदिर फंडरेजर, दीपावली गाला एवं दक्षिण एशियाई सांस्कृतिक उत्सवों के लिए भव्य मंच प्रस्तुति। PA सिस्टम सहित।',
    },
  },
  {
    icon: '🏠',
    iconBg: 'rgba(120,60,170,0.15)',
    accentColor: '#7B2FBE',
    tag: 'Private',
    tagColor: '#7B2FBE',
    tagBg: 'rgba(123,47,190,0.10)',
    en: {
      title: 'Griha Pravesh, Satyanarayan & Home Pooja',
      desc: 'Auspicious Vedic kirtan and bhajan sessions for housewarming, Satyanarayan Katha, and all home rituals.',
      details: 'Customised devotional programs for Griha Pravesh, Satyanarayan Pooja, Naming Ceremony (Naamkaran), and other sacred home occasions.',
    },
    hi: {
      title: 'गृह प्रवेश, सत्यनारायण एवं गृह पूजन',
      desc: 'गृह प्रवेश, सत्यनारायण कथा एवं गृह पूजन के अवसर पर वैदिक कीर्तन एवं भजन सेवा।',
      details: 'गृह प्रवेश, सत्यनारायण पूजा, नामकरण एवं अन्य पावन गृह अवसरों के लिए अनुकूलित भक्ति कार्यक्रम।',
    },
  },
  {
    icon: '🎓',
    iconBg: 'rgba(255,165,0,0.15)',
    accentColor: '#D97706',
    tag: 'Educational',
    tagColor: '#D97706',
    tagBg: 'rgba(217,119,6,0.10)',
    en: {
      title: 'Bhajan Workshops & Vocal Training Sessions',
      desc: 'Interactive workshops teaching devotional singing, classical raag fundamentals, and Vrindavan kirtan styles.',
      details: 'Workshops available for groups, schools, temples, and community centres. Online and in-person formats available. Covers basic swaras to advanced raag bhajans.',
    },
    hi: {
      title: 'भजन कार्यशाला एवं स्वर प्रशिक्षण',
      desc: 'भक्ति गायन, शास्त्रीय राग मूल एवं वृंदावन कीर्तन शैलियों का व्यावहारिक प्रशिक्षण।',
      details: 'समूह, विद्यालयों, मंदिरों एवं सामुदायिक केंद्रों के लिए कार्यशालाएं। ऑनलाइन एवं व्यक्तिगत उपलब्ध। बेसिक स्वर से उन्नत राग भजनों तक।',
    },
  },
  {
    icon: '📺',
    iconBg: 'rgba(220,38,38,0.12)',
    accentColor: '#DC2626',
    tag: 'Media',
    tagColor: '#DC2626',
    tagBg: 'rgba(220,38,38,0.10)',
    en: {
      title: 'YouTube Collaborations & Studio Recordings',
      desc: 'Join Madhav Rasik for devotional collabs, featured bhajan recordings, and special YouTube premiere sessions.',
      details: 'Official YouTube channel with 124K+ subscribers. Available for guest appearances, collaborative tracks, and dedicated studio bhajan productions.',
    },
    hi: {
      title: 'यूट्यूब सहयोग एवं स्टूडियो रिकॉर्डिंग',
      desc: '124K+ सब्सक्राइबर चैनल पर सहयोग, भजन रिकॉर्डिंग एवं विशेष यूट्यूब प्रीमियर।',
      details: 'अतिथि उपस्थिति, सहयोगी भजन ट्रैक एवं समर्पित स्टूडियो भजन प्रोडक्शन के लिए उपलब्ध।',
    },
  },
  {
    icon: '🕉',
    iconBg: 'rgba(140,106,31,0.16)',
    accentColor: '#8C6A1F',
    tag: 'Custom Seva',
    tagColor: '#8C6A1F',
    tagBg: 'rgba(140,106,31,0.12)',
    en: {
      title: 'All Types of Devotional Programs',
      desc: 'Any bhakti program of your choice — kirtan, katha, path, jagran, or aarti — arranged exactly as per your family’s tradition and sankalp.',
      details: 'Shrimad Bhagwat Katha, Shiv Charcha, Sai Sandhya, Ganpati Utsav, Navratri programs, birthday and anniversary bhajans, memorial shanti path, and more. Share your occasion and a custom program is planned for you.',
    },
    hi: {
      title: 'सभी प्रकार के भक्ति कार्यक्रम',
      desc: 'आपकी इच्छानुसार कोई भी भक्ति आयोजन — कीर्तन, कथा, पाठ, जागरण अथवा आरती — आपके परिवार की परंपरा एवं संकल्प के अनुरूप।',
      details: 'श्रीमद् भागवत कथा, शिव चर्चा, साईं संध्या, गणपति उत्सव, नवरात्रि कार्यक्रम, जन्मदिन एवं वर्षगाँठ भजन, शांति पाठ इत्यादि। अपने अवसर की जानकारी दें एवं अनुकूलित कार्यक्रम की योजना बनवाएं।',
    },
  },
];

// ─────────────────────────────────────────────────────────────
//  Modal component
// ─────────────────────────────────────────────────────────────
const EventsModal: React.FC<{ open: boolean; onClose: () => void; lang: 'en' | 'hi'; currentLang: Language }> = ({
  open, onClose, lang, currentLang,
}) => {
  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onClose]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  return (
    <div
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed', inset: 0, zIndex: 1000,
        background: 'rgba(10,6,2,0.75)',
        backdropFilter: 'blur(12px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '24px',
        animation: 'fadeInOverlay 0.25s ease',
      }}
    >
      <div style={{
        width: '100%', maxWidth: '900px',
        maxHeight: '90vh',
        background: 'linear-gradient(160deg, #FFFDF8 0%, #FBF5E8 100%)',
        borderRadius: '28px',
        border: '1.5px solid rgba(140,106,31,0.35)',
        boxShadow: '0 32px 80px rgba(0,0,0,0.35), 0 0 0 1px rgba(243,202,107,0.12)',
        display: 'flex', flexDirection: 'column',
        overflow: 'hidden',
        animation: 'slideUpModal 0.3s cubic-bezier(.2,.8,.2,1)',
      }}>
        {/* Modal Header */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '22px 28px 18px',
          borderBottom: '1px solid rgba(140,106,31,0.15)',
          background: 'linear-gradient(to right, rgba(243,202,107,0.08), transparent)',
          flexShrink: 0,
        }}>
          <div>
            <div style={{
              fontSize: '10px', fontWeight: 700, letterSpacing: '2.5px',
              textTransform: 'uppercase', color: '#8C6A1F', marginBottom: '4px',
            }}>
              ✨ {currentLang === 'HI' ? 'संपूर्ण सेवा सूची' : 'Complete Service Catalogue'}
            </div>
            <h3 style={{
              fontFamily: "'Cinzel', Georgia, serif",
              fontSize: 'clamp(1.1rem, 2.5vw, 1.5rem)',
              fontWeight: 700, color: '#4A2C0A', margin: 0,
            }}>
              {currentLang === 'HI' ? 'सभी कार्यक्रम एवं सेवाएं' : 'All Events & Devotional Services'}
            </h3>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            style={{
              width: '38px', height: '38px', borderRadius: '50%',
              border: '1px solid rgba(140,106,31,0.25)',
              background: 'rgba(140,106,31,0.08)',
              color: '#6E5C3B', fontSize: '1.1rem', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
              transition: 'background 0.2s, color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(140,106,31,0.2)';
              (e.currentTarget as HTMLButtonElement).style.color = '#4A2C0A';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(140,106,31,0.08)';
              (e.currentTarget as HTMLButtonElement).style.color = '#6E5C3B';
            }}
          >
            ✕
          </button>
        </div>

        {/* Scrollable grid */}
        <div style={{
          overflowY: 'auto', padding: '24px 28px 28px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '16px',
        }}>
          {events.map((ev, idx) => (
            <div key={idx} style={{
              padding: '20px',
              borderRadius: '18px',
              background: 'rgba(255,255,255,0.7)',
              border: `1.5px solid ${ev.accentColor}28`,
              boxShadow: '0 2px 12px rgba(0,0,0,0.06)',
              transition: 'transform 0.2s, box-shadow 0.2s',
              cursor: 'default',
              animation: `fadeSlideIn 0.3s ease ${idx * 0.05}s both`,
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-3px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 8px 28px ${ev.accentColor}22`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.transform = 'none';
                (e.currentTarget as HTMLDivElement).style.boxShadow = '0 2px 12px rgba(0,0,0,0.06)';
              }}
            >
              {/* Icon + tag row */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
                <div style={{
                  fontSize: '1.6rem', lineHeight: 1,
                  background: ev.iconBg, padding: '10px',
                  borderRadius: '12px',
                }}>
                  {ev.icon}
                </div>
                <span style={{
                  fontSize: '9.5px', fontWeight: 700, letterSpacing: '0.5px',
                  padding: '3px 10px', borderRadius: '999px',
                  color: ev.tagColor, background: ev.tagBg,
                }}>
                  {ev.tag}
                </span>
              </div>

              {/* Title */}
              <h4 style={{
                fontFamily: "'Cinzel', Georgia, serif",
                fontSize: '0.82rem', fontWeight: 700,
                color: '#4A2C0A', margin: '0 0 8px 0', lineHeight: 1.35,
              }}>
                {ev[lang].title}
              </h4>

              {/* Desc */}
              <p style={{ margin: '0 0 10px 0', fontSize: '0.75rem', color: '#6E5C3B', lineHeight: 1.6 }}>
                {ev[lang].desc}
              </p>

              {/* Details */}
              <p style={{
                margin: 0, fontSize: '0.72rem', color: '#8C6A1F',
                lineHeight: 1.55, paddingTop: '10px',
                borderTop: `1px solid ${ev.accentColor}20`,
              }}>
                {ev[lang].details}
              </p>
            </div>
          ))}
        </div>

        {/* Footer CTA */}
        <div style={{
          padding: '16px 28px 22px',
          borderTop: '1px solid rgba(140,106,31,0.12)',
          display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap',
          flexShrink: 0,
          background: 'rgba(253,248,240,0.85)',
        }}>
          <a
            href="#book"
            onClick={onClose}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '12px 28px', borderRadius: '999px',
              background: 'linear-gradient(135deg, #B34700, #8C6A1F)',
              color: '#FFFDF8', fontWeight: 700, fontSize: '0.82rem',
              letterSpacing: '1px', textTransform: 'uppercase',
              textDecoration: 'none',
              boxShadow: '0 6px 20px rgba(140,106,31,0.35)',
              transition: 'transform 0.2s, box-shadow 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 28px rgba(140,106,31,0.5)';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLAnchorElement).style.transform = 'none';
              (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 20px rgba(140,106,31,0.35)';
            }}
          >
            ⚡ {currentLang === 'HI' ? 'कीर्तन सेवा बुक करें' : 'Reserve Kirtan Seva'}
          </a>
          <button
            onClick={onClose}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '12px 24px', borderRadius: '999px',
              background: 'transparent',
              border: '1.5px solid rgba(140,106,31,0.35)',
              color: '#6E5C3B', fontWeight: 600, fontSize: '0.82rem',
              letterSpacing: '0.5px', cursor: 'pointer',
              transition: 'background 0.2s, color 0.2s',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'rgba(140,106,31,0.08)';
              (e.currentTarget as HTMLButtonElement).style.color = '#4A2C0A';
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLButtonElement).style.background = 'transparent';
              (e.currentTarget as HTMLButtonElement).style.color = '#6E5C3B';
            }}
          >
            {currentLang === 'HI' ? 'बंद करें' : 'Close'}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes fadeInOverlay { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideUpModal  { from { opacity: 0; transform: translateY(32px) scale(0.97); } to { opacity: 1; transform: none; } }
        @keyframes fadeSlideIn   { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
      `}</style>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────
//  Carousel photos
// ─────────────────────────────────────────────────────────────
const stagePhotos = [
  {
    src: '/stage.jpeg',
    alt: 'Madhav Rasik performing Kirtan at the golden temple stage',
    caption: 'Temple Kirtan — Canada',
  },
  {
    src: '/stage.png',
    alt: 'Madhav Rasik performing at an outdoor music festival',
    caption: 'Outdoor Festival Stage',
  },
  {
    src: '/stage.jpeg',
    alt: 'Madhav Rasik devotional performance live on stage',
    caption: 'Radha Naam Sankirtan Live',
  },
];

// ─────────────────────────────────────────────────────────────
//  Main Section
// ─────────────────────────────────────────────────────────────
export const EventServices: React.FC<EventServicesProps> = ({ currentLang }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [showAll, setShowAll] = useState(false);
  const [photoIdx, setPhotoIdx] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const { stats: socialStats, loading: statsLoading } = useSocialStats();
  const lang = currentLang === 'HI' ? 'hi' : 'en';

  // Auto-rotate photos every 4 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setPhotoIdx(p => (p + 1) % stagePhotos.length);
        setIsTransitioning(false);
      }, 350);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const goToPhoto = (idx: number) => {
    if (idx === photoIdx) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setPhotoIdx(idx);
      setIsTransitioning(false);
    }, 350);
  };

  // Collapsed preview shows the first 5; "See All Events" expands the full list inline
  const previewEvents = showAll ? events : events.slice(0, 5);

  return (
    <>
      <EventsModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        lang={lang}
        currentLang={currentLang}
      />

      <section
        id="services"
        style={{
          padding: '96px 0',
          background: 'linear-gradient(135deg, #FDF8F0 0%, #FAF6EE 50%, #F5EDD8 100%)',
          borderTop: '1px solid rgba(140,106,31,0.15)',
          borderBottom: '1px solid rgba(140,106,31,0.15)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Decorative rings */}
        <div style={{ position: 'absolute', top: '-100px', right: '-100px', width: '400px', height: '400px', borderRadius: '50%', border: '1px solid rgba(140,106,31,0.08)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: '-60px', right: '-60px', width: '300px', height: '300px', borderRadius: '50%', border: '1px solid rgba(140,106,31,0.06)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', bottom: '-80px', left: '-80px', width: '320px', height: '320px', borderRadius: '50%', border: '1px solid rgba(179,71,0,0.07)', pointerEvents: 'none' }} />

        <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px' }}>

          {/* Section Badge + Title */}
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 18px', borderRadius: '999px',
              background: 'rgba(140,106,31,0.10)', border: '1px solid rgba(140,106,31,0.30)',
              color: '#8C6A1F', fontSize: '11px', fontWeight: 700,
              letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px',
            }}>
              ✨ {currentLang === 'HI' ? 'पावन कार्यक्रम एवं संगीत सेवाएं' : 'Sacred Offerings & Services'}
            </div>
            <h2 style={{
              fontFamily: "'Cinzel', 'Cormorant Garamond', Georgia, serif",
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              fontWeight: 700, color: '#4A2C0A', lineHeight: 1.2, margin: '0 0 14px 0',
            }}>
              {currentLang === 'HI' ? 'भक्ति कार्यक्रम एवं संकीर्तन सेवाएं' : 'Devotional Events & Kirtan Services'}
            </h2>
            <p style={{ maxWidth: '580px', margin: '0 auto', fontSize: '0.95rem', color: '#6E5C3B', lineHeight: 1.7 }}>
              {currentLang === 'HI'
                ? 'श्री राधा नाम संकीर्तन, विशाल जागरण एवं प्रामाणिक वैदिक भजनों का अलौकिक रस आपके पावन आयोजनों तक।'
                : 'Bringing the celestial vibrations of Shri Radha Naam Sankirtan and traditional Vedic bhajans to your sacred celebrations.'}
            </p>
          </div>

          {/* Two-column layout */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '0',
            alignItems: 'start',
          }}>

            {/* ── LEFT: Event cards ── */}
            <div style={{ position: 'relative', paddingRight: '48px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {previewEvents.map((ev, idx) => {
                  const isActive = activeIdx === idx;
                  return (
                    <div
                      key={idx}
                      onClick={() => setActiveIdx(idx)}
                      style={{
                        display: 'flex', gap: '16px', alignItems: 'flex-start',
                        padding: isActive ? '20px 22px' : '16px 20px',
                        borderRadius: '18px', cursor: 'pointer',
                        background: isActive ? 'linear-gradient(135deg, #FFFDF8, #FFF8EE)' : 'rgba(255,255,255,0.55)',
                        border: isActive ? '1.5px solid rgba(140,106,31,0.5)' : '1px solid rgba(140,106,31,0.15)',
                        boxShadow: isActive ? '0 8px 32px rgba(140,106,31,0.18)' : '0 2px 8px rgba(0,0,0,0.04)',
                        transition: 'all 0.25s ease',
                        transform: isActive ? 'translateX(4px)' : 'none',
                      }}
                    >
                      <div style={{
                        fontSize: '1.4rem', lineHeight: 1,
                        background: ev.iconBg, padding: '10px', borderRadius: '12px',
                        flexShrink: 0,
                        transform: isActive ? 'scale(1.1)' : 'scale(1)',
                        transition: 'transform 0.25s ease',
                      }}>
                        {ev.icon}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
                          <h3 style={{
                            margin: 0, fontSize: isActive ? '1rem' : '0.95rem',
                            fontWeight: 700, color: isActive ? '#4A2C0A' : '#5C4A2A',
                            fontFamily: "'Cinzel', Georgia, serif",
                            lineHeight: 1.3, transition: 'all 0.2s ease', flex: 1,
                          }}>
                            {ev[lang].title}
                          </h3>
                          <span style={{
                            fontSize: '10px', fontWeight: 700, letterSpacing: '0.5px',
                            padding: '2px 10px', borderRadius: '999px',
                            color: ev.tagColor, background: ev.tagBg,
                            whiteSpace: 'nowrap', flexShrink: 0,
                          }}>
                            {ev.tag}
                          </span>
                        </div>
                        {isActive && (
                          <p style={{
                            margin: '6px 0 0 0', fontSize: '0.82rem',
                            color: '#6E5C3B', lineHeight: 1.65,
                            animation: 'fadeSlideInCard 0.25s ease forwards',
                          }}>
                            {ev[lang].desc}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}

                {/* CTA Buttons row */}
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px', position: 'relative', zIndex: 3 }}>
                  {/* Reserve button */}
                  <a
                    href="#book"
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      padding: '13px 26px', borderRadius: '999px',
                      background: 'linear-gradient(135deg, #B34700, #8C6A1F)',
                      color: '#FFFDF8', fontWeight: 700, fontSize: '0.82rem',
                      letterSpacing: '1px', textTransform: 'uppercase',
                      textDecoration: 'none',
                      boxShadow: '0 6px 24px rgba(140,106,31,0.35)',
                      transition: 'box-shadow 0.25s ease, transform 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 10px 32px rgba(140,106,31,0.5)';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = '0 6px 24px rgba(140,106,31,0.35)';
                      (e.currentTarget as HTMLAnchorElement).style.transform = 'none';
                    }}
                  >
                    <span>⚡</span>
                    <span>{currentLang === 'HI' ? 'कीर्तन सेवा बुक करें' : 'Reserve Kirtan Seva'}</span>
                  </a>

                  {/* See All Events button — expands the list inline */}
                  <button
                    onClick={() => setShowAll(v => !v)}
                    style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      padding: '13px 22px', borderRadius: '999px',
                      background: 'rgba(255,255,255,0.7)',
                      border: '1.5px solid rgba(140,106,31,0.4)',
                      color: '#6E5C3B', fontWeight: 700, fontSize: '0.82rem',
                      letterSpacing: '0.5px', cursor: 'pointer',
                      backdropFilter: 'blur(8px)',
                      boxShadow: '0 4px 16px rgba(140,106,31,0.12)',
                      transition: 'all 0.25s ease',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'rgba(140,106,31,0.1)';
                      (e.currentTarget as HTMLButtonElement).style.color = '#4A2C0A';
                      (e.currentTarget as HTMLButtonElement).style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.7)';
                      (e.currentTarget as HTMLButtonElement).style.color = '#6E5C3B';
                      (e.currentTarget as HTMLButtonElement).style.transform = 'none';
                    }}
                  >
                    <span>🗓️</span>
                    <span>
                      {showAll
                        ? (currentLang === 'HI' ? 'कम कार्यक्रम देखें' : 'Show Less')
                        : (currentLang === 'HI' ? 'सभी कार्यक्रम देखें' : 'See All Events')}
                    </span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>({events.length})</span>
                  </button>
                </div>
              </div>
            </div>

            {/* ── RIGHT: Stage Photo Carousel ── */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
              <div style={{ position: 'relative', width: '100%', maxWidth: '460px' }}>

                {/* Glow aura */}
                <div style={{
                  position: 'absolute', inset: '-12px',
                  background: 'radial-gradient(ellipse at center, rgba(243,202,107,0.35) 0%, rgba(179,71,0,0.15) 50%, transparent 75%)',
                  borderRadius: '32px', filter: 'blur(20px)', pointerEvents: 'none',
                }} />

                {/* Photo card */}
                <div style={{
                  position: 'relative', borderRadius: '28px', overflow: 'hidden',
                  border: '2px solid rgba(140,106,31,0.45)',
                  boxShadow: '0 20px 60px rgba(140,106,31,0.22), 0 4px 16px rgba(0,0,0,0.12)',
                  height: 'clamp(320px, 50vw, 500px)',
                }}>

                  {/* Crossfade layers — background-image approach avoids broken-img glyphs */}
                  {stagePhotos.map((photo, i) => (
                    <div
                      key={i}
                      aria-label={photo.alt}
                      style={{
                        position: 'absolute', inset: 0,
                        backgroundImage: `url(${photo.src})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center top',
                        opacity: i === photoIdx ? (isTransitioning ? 0 : 1) : 0,
                        transition: 'opacity 0.5s ease',
                      }}
                    />
                  ))}

                  {/* Bottom-to-top dark gradient */}
                  <div style={{
                    position: 'absolute', inset: 0,
                    background: 'linear-gradient(to top, rgba(15,8,2,0.88) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)',
                    pointerEvents: 'none', zIndex: 2,
                  }} />

                  {/* Left-edge section-colour fade */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, bottom: 0, width: '55%',
                    background: 'linear-gradient(to right, #FAF6EE 0%, transparent 100%)',
                    pointerEvents: 'none', zIndex: 3,
                  }} />

                  {/* Top-right badge */}
                  <div style={{
                    position: 'absolute', top: '16px', right: '16px', zIndex: 5,
                    display: 'inline-flex', alignItems: 'center', gap: '6px',
                    padding: '6px 14px', borderRadius: '999px',
                    background: 'rgba(5,10,18,0.72)', backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(243,202,107,0.45)',
                    fontSize: '11px', fontWeight: 700, color: '#F3CA6B',
                    letterSpacing: '0.5px',
                  }}>
                    <span>✨</span>
                    <span>Live Stage Darshan</span>
                  </div>

                  {/* Prev / Next arrows */}
                  <button
                    onClick={() => goToPhoto((photoIdx - 1 + stagePhotos.length) % stagePhotos.length)}
                    aria-label="Previous photo"
                    style={{
                      position: 'absolute', top: '50%', left: '12px',
                      transform: 'translateY(-50%)',
                      zIndex: 5, width: '32px', height: '32px',
                      borderRadius: '50%', border: '1px solid rgba(243,202,107,0.4)',
                      background: 'rgba(5,10,18,0.55)', backdropFilter: 'blur(8px)',
                      color: '#F3CA6B', fontSize: '0.85rem', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(140,106,31,0.6)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(5,10,18,0.55)')}
                  >‹</button>

                  <button
                    onClick={() => goToPhoto((photoIdx + 1) % stagePhotos.length)}
                    aria-label="Next photo"
                    style={{
                      position: 'absolute', top: '50%', right: '12px',
                      transform: 'translateY(-50%)',
                      zIndex: 5, width: '32px', height: '32px',
                      borderRadius: '50%', border: '1px solid rgba(243,202,107,0.4)',
                      background: 'rgba(5,10,18,0.55)', backdropFilter: 'blur(8px)',
                      color: '#F3CA6B', fontSize: '0.85rem', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'background 0.2s',
                    }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(140,106,31,0.6)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(5,10,18,0.55)')}
                  >›</button>

                  {/* Bottom info card */}
                  <div style={{
                    position: 'absolute', bottom: '16px', left: '16px', right: '16px',
                    padding: '14px 16px',
                    background: 'rgba(5,10,18,0.78)', backdropFilter: 'blur(16px)',
                    borderRadius: '16px', border: '1px solid rgba(140,106,31,0.35)',
                    zIndex: 5,
                  }}>
                    <div style={{
                      fontFamily: "'Cinzel', Georgia, serif",
                      fontSize: '1rem', fontWeight: 700, color: '#F3CA6B', marginBottom: '2px',
                    }}>
                      Madhav Rasik (@Madhav_Rasik)
                    </div>
                    {/* Current photo caption */}
                    <div style={{
                      fontSize: '0.75rem', color: 'rgba(243,202,107,0.75)',
                      marginBottom: '8px', fontStyle: 'italic',
                      transition: 'opacity 0.4s ease',
                      opacity: isTransitioning ? 0 : 1,
                    }}>
                      📍 {stagePhotos[photoIdx].caption}
                    </div>
                    <div style={{ fontSize: '0.76rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.5, marginBottom: '10px' }}>
                      {currentLang === 'HI'
                        ? 'भक्ति गायक • कनाडा एवं विश्वभर में संकीर्तन सेवा'
                        : 'Devotional Vocalist & Kirtan Artist • Canada & Worldwide'}
                    </div>

                    {/* Stats row */}
                    <div style={{
                      display: 'flex', gap: '12px',
                      paddingTop: '10px', borderTop: '1px solid rgba(140,106,31,0.25)',
                      alignItems: 'center',
                    }}>
                      {[
                        { val: statsLoading ? '…' : socialStats.youtube.label,   label: currentLang === 'HI' ? 'यूट्यूब' : 'YouTube' },
                        { val: statsLoading ? '…' : socialStats.facebook.label,  label: currentLang === 'HI' ? 'फेसबुक' : 'Facebook' },
                        { val: statsLoading ? '…' : socialStats.instagram.label, label: currentLang === 'HI' ? 'इंस्टाग्राम' : 'Instagram' },
                      ].map((s, i) => (
                        <div key={i} style={{ textAlign: 'center', flex: 1 }}>
                          <div style={{
                            fontSize: '0.9rem', fontWeight: 700, color: '#F3CA6B',
                            transition: 'opacity 0.4s ease',
                            opacity: statsLoading ? 0.4 : 1,
                          }}>{s.val}</div>
                          <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{s.label}</div>
                        </div>
                      ))}

                      {/* Dot indicators */}
                      <div style={{ display: 'flex', gap: '5px', alignItems: 'center', marginLeft: 'auto' }}>
                        {stagePhotos.map((_, i) => (
                          <button
                            key={i}
                            onClick={() => goToPhoto(i)}
                            aria-label={`Go to photo ${i + 1}`}
                            style={{
                              width: i === photoIdx ? '18px' : '6px',
                              height: '6px',
                              borderRadius: '999px',
                              border: 'none',
                              background: i === photoIdx ? '#F3CA6B' : 'rgba(243,202,107,0.35)',
                              cursor: 'pointer',
                              padding: 0,
                              transition: 'all 0.3s ease',
                            }}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

        <style>{`
          @keyframes fadeSlideInCard {
            from { opacity: 0; transform: translateY(-6px); }
            to   { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </section>
    </>
  );
};
