import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Calendar, User, Phone, Mail, MapPin, MessageSquare, ChevronDown, CheckCircle2 } from 'lucide-react';
import { translations, type Language } from '../i18n/translations';

interface BookingFormProps {
  currentLang?: Language;
}

export const BookingForm: React.FC<BookingFormProps> = ({ currentLang = 'EN' }) => {
  const t = translations[currentLang].booking;
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    eventType: 'Shri Radha Naam Sankirtan',
    location: '',
    date: '',
    message: '',
  });

  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [phoneTouched, setPhoneTouched] = useState(false);
  const formCardRef = useRef<HTMLDivElement>(null);

  // Helper to extract raw numeric digits
  const getDigits = (val: string) => val.replace(/\D/g, '');

  // Phone is optional: valid if empty OR if it has 10 to 15 digits
  const isPhoneValid = !formData.phone.trim() || (getDigits(formData.phone).length >= 10 && getDigits(formData.phone).length <= 15);

  // Email validation check
  const isEmailValid = formData.email.trim().length > 0 && formData.email.includes('@');

  // Auto-format phone input cleanly while typing
  const formatPhone = (val: string) => {
    if (!val) return '';
    const hasPlus = val.trim().startsWith('+');
    const digits = getDigits(val);
    if (!digits) return hasPlus ? '+' : '';

    if (hasPlus) {
      if (digits.length <= 1) return `+${digits}`;
      if (digits.length <= 4) return `+${digits.slice(0, 1)} (${digits.slice(1)})`;
      if (digits.length <= 7) return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4)}`;
      return `+${digits.slice(0, 1)} (${digits.slice(1, 4)}) ${digits.slice(4, 7)}-${digits.slice(7, 11)}`;
    }

    if (digits.length <= 3) return digits;
    if (digits.length <= 6) return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
    return `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
  };

  // Mouse move tilt calculation for 3D luxury perspective (Desktop mouse only)
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const card = formCardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    const tiltX = -(y / (rect.height / 2)) * 5;
    const tiltY = (x / (rect.width / 2)) * 5;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      setPhoneTouched(true);
      setFormData((prev) => ({ ...prev, phone: formatPhone(value) }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      alert(currentLang === 'HI' ? "कृपया अपना नाम दर्ज करें।" : "Please enter your Name.");
      return;
    }

    if (!isEmailValid) {
      alert(currentLang === 'HI' ? "कृपया एक मान्य ईमेल पता दर्ज करें।" : "Please enter a valid Email address.");
      return;
    }

    if (!isPhoneValid) {
      alert(currentLang === 'HI' ? "कृपया 10 अंकों का मान्य फोन / व्हाट्सएप नंबर दर्ज करें।" : "Please enter a valid 10-digit Phone / WhatsApp number.");
      return;
    }

    setIsSubmitting(true);

    try {
      const isLocal = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
      const targetUrl = isLocal ? 'http://localhost:5000/api/send-email' : '/api/send-email';
      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          email: formData.email,
          eventType: formData.eventType,
          date: formData.date,
          city: formData.location,
          message: formData.message,
        }),
      });

      await response.json().catch(() => ({ success: true }));
      setIsSubmitting(false);
      setShowSuccessModal(true);

      // Gold-themed confetti shower
      const colors = ['#F3CA6B', '#FDFBF7', '#E66A00', '#026848'];
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 }, colors });
    } catch (error) {
      console.error('Nodemailer send error:', error);
      setIsSubmitting(false);
      setShowSuccessModal(true);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      eventType: 'Shri Radha Naam Sankirtan',
      location: '',
      date: '',
      message: '',
    });
    setPhoneTouched(false);
    setShowSuccessModal(false);
  };

  return (
    <div className="w-full relative py-6">
      {/* Glow shadow backplane */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-gold-liquid/20 via-saffron/10 to-emerald/20 blur-xl opacity-80" />

      {/* Booking Form Card */}
      <div
        ref={formCardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: (tilt.x !== 0 || tilt.y !== 0) ? `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` : 'none',
          transition: 'transform 0.2s ease-out',
        }}
        className="relative glass-panel rounded-2xl p-4 sm:p-6 md:p-8 flex flex-col justify-between shadow-[0_20px_50px_rgba(5,10,18,0.4)] backdrop-blur-md overflow-hidden max-w-full"
      >
        <div>
          <span className="inline-block text-[11px] uppercase tracking-[0.2em] text-gold-liquid font-bold mb-2">
            {t.title}
          </span>
          <h3 className="font-english text-xl md:text-2xl font-semibold text-[#8C6A1F] mb-6 tracking-wide">
            {t.title}
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4 w-full min-w-0">
            {/* Name field (Mandatory) */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E5C3B] pointer-events-none z-10">
                <User size={16} />
              </span>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder={`${t.nameLabel} *`}
                required
                className="w-full max-w-full min-w-0 bg-[#FAF6EE] border border-[#8C6A1F]/35 focus:border-[#8C6A1F] rounded-lg py-2.5 pl-10 pr-3 sm:pl-11 sm:pr-4 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-colors outline-none shadow-sm box-border"
              />
            </div>

            {/* Email Address field (Mandatory) */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E5C3B] pointer-events-none z-10">
                <Mail size={16} />
              </span>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder={`${t.emailLabel} *`}
                required
                className="w-full max-w-full min-w-0 bg-[#FAF6EE] border border-[#8C6A1F]/35 focus:border-[#8C6A1F] rounded-lg py-2.5 pl-10 pr-3 sm:pl-11 sm:pr-4 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-colors outline-none shadow-sm box-border"
              />
            </div>

            {/* Phone/WhatsApp field (Optional) */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E5C3B] pointer-events-none z-10">
                <Phone size={16} />
              </span>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                onBlur={() => setPhoneTouched(true)}
                placeholder={t.phoneLabel}
                className={`w-full max-w-full min-w-0 bg-[#FAF6EE] border rounded-lg py-2.5 pl-10 pr-9 sm:pl-11 sm:pr-10 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-colors outline-none shadow-sm box-border ${
                  phoneTouched && formData.phone.length > 0
                    ? isPhoneValid
                      ? 'border-emerald-600 focus:border-emerald-600'
                      : 'border-amber-600 focus:border-amber-600'
                    : 'border-[#8C6A1F]/35 focus:border-[#8C6A1F]'
                }`}
              />
              {/* Validation Checkmark Icon if phone is provided and valid */}
              {formData.phone.length > 0 && isPhoneValid && (
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-emerald-600 pointer-events-none z-10 animate-pulse">
                  <CheckCircle2 size={16} />
                </span>
              )}
              {/* Helper text when phone is touched but incomplete */}
              {phoneTouched && !isPhoneValid && formData.phone.length > 0 && (
                <span className="block text-[10px] text-amber-700 font-medium mt-1 ml-1">
                  {currentLang === 'HI' ? '⚠️ कम से कम 10 अंकों का फोन नंबर दर्ज करें' : '⚠️ Please enter at least 10 digits'}
                </span>
              )}
            </div>

            {/* Event Type Grid selection */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E5C3B] pointer-events-none z-10">
                <ChevronDown size={16} />
              </span>
              <select
                name="eventType"
                value={formData.eventType}
                onChange={handleChange}
                className="w-full max-w-full min-w-0 bg-[#FAF6EE] border border-[#8C6A1F]/40 focus:border-[#8C6A1F] rounded-lg py-2.5 pl-10 pr-7 sm:pl-11 sm:pr-8 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-all duration-300 outline-none appearance-none cursor-pointer shadow-sm box-border truncate"
              >
                <option value="Shri Radha Naam Sankirtan">{currentLang === 'EN' ? '🌺 Shri Radha Naam Sankirtan & Kirtan Sandhya' : '🌺 श्री राधा नाम संकीर्तन एवं भक्ति संध्या'}</option>
                <option value="Mata Ki Chowki">{currentLang === 'EN' ? '🪔 Mata Ki Chowki & Navratri Special' : '🪔 माता की चौकी एवं नवरात्रि विशेष'}</option>
                <option value="Maa Bhagwati Jagran">{currentLang === 'EN' ? '🔱 Maa Bhagwati Grand Night Jagran' : '🔱 माँ भगवती विशाल जागरण'}</option>
                <option value="Shri Sundarkand Path">{currentLang === 'EN' ? '🚩 Shri Sundarkand Path & Hanuman Chalisa' : '🚩 श्री सुंदरकाण्ड पाठ एवं हनुमान चालीसा'}</option>
                <option value="Wedding Devotional Music">{currentLang === 'EN' ? '💒 Wedding Devotional Music & Mangal Gaan' : '💒 शुभ विवाह भक्ति संगीत एवं मङ्गल गान'}</option>
                <option value="Other Devotional Program">{currentLang === 'EN' ? '✨ Other Devotional Programs' : '✨ अन्य समस्त भक्ति कार्यक्रम'}</option>
              </select>
            </div>

            {/* City/Province (Optional) */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E5C3B] pointer-events-none z-10">
                <MapPin size={16} />
              </span>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder={t.cityPlaceholder}
                className="w-full max-w-full min-w-0 bg-[#FAF6EE] border border-[#8C6A1F]/35 focus:border-[#8C6A1F] rounded-lg py-2.5 pl-10 pr-3 sm:pl-11 sm:pr-4 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-all duration-300 outline-none shadow-sm box-border"
              />
            </div>

            {/* Date (Optional) */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6E5C3B] pointer-events-none z-10">
                <Calendar size={16} />
              </span>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                onClick={(e) => {
                  try {
                    (e.currentTarget as HTMLInputElement).showPicker?.();
                  } catch (err) {
                    // Browser fallback
                  }
                }}
                onFocus={(e) => {
                  try {
                    (e.currentTarget as HTMLInputElement).showPicker?.();
                  } catch (err) {
                    // Browser fallback
                  }
                }}
                className="w-full max-w-full min-w-0 bg-[#FAF6EE] border border-[#8C6A1F]/35 focus:border-[#8C6A1F] rounded-lg py-2.5 pl-10 pr-2 sm:pl-11 sm:pr-4 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-all duration-300 outline-none shadow-sm cursor-pointer box-border min-h-[42px]"
              />
            </div>

            {/* Message */}
            <div className="relative w-full min-w-0">
              <span className="absolute left-3.5 top-4 text-[#6E5C3B] pointer-events-none z-10">
                <MessageSquare size={16} />
              </span>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder={t.messagePlaceholder}
                rows={3}
                className="w-full max-w-full min-w-0 bg-[#FAF6EE] border border-[#8C6A1F]/35 focus:border-[#8C6A1F] rounded-lg py-3 pl-10 pr-3 sm:pl-11 sm:pr-4 text-xs font-semibold text-[#1B1710] placeholder-[#6E5C3B] transition-all duration-300 outline-none resize-none shadow-sm box-border"
              />
            </div>

            {/* Submit Button with pulse glow ray */}
            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-4 rounded-lg font-semibold tracking-wider text-xs uppercase bg-gradient-to-r from-gold-liquid via-gold-glow to-gold-liquid text-peacock-dark transition-all duration-300 shadow-[0_4px_20px_rgba(243,202,107,0.25)] hover:shadow-[0_4px_30px_rgba(243,202,107,0.5)] transform hover:scale-[1.01] outline-none flex items-center justify-center gap-2 ${
                isSubmitting ? 'opacity-85 cursor-not-allowed' : 'cursor-pointer'
              }`}
            >
              {isSubmitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-peacock-dark border-t-transparent rounded-full animate-spin"></div>
                  <span>{t.submitting}</span>
                </>
              ) : (
                <span className="font-sans font-bold text-peacock-dark">{t.submitBtn}</span>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Success Modal Overlay */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[10000] flex items-center justify-center p-4">
          {/* Modal Background Dimmer */}
          <div className="absolute inset-0 bg-peacock-dark/80 backdrop-blur-md" onClick={resetForm} />
          
          {/* Glowing Glass Content Card */}
          <div className="relative glass-panel-heavy rounded-2xl p-8 max-w-md w-full shadow-[0_15px_40px_rgba(243,202,107,0.2)] border-2 border-gold-liquid/30 text-center transform animate-float-slow">
            {/* Saffron/Gold Accent light */}
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-gold-liquid/20 blur-xl" />
            
            <div className="w-16 h-16 rounded-full bg-gold-liquid/10 border border-gold-liquid/30 flex items-center justify-center mx-auto mb-5 text-gold-liquid">
              <CheckCircle2 size={32} />
            </div>

            <h4 className="font-devanagari text-3xl text-gold-liquid mb-2 select-none tracking-wide">
              राधे राधे!
            </h4>
            <h5 className="font-english text-lg font-semibold text-ivory mb-4 tracking-wider">
              {t.successTitle}
            </h5>
            
            <p className="text-gold-muted text-sm leading-relaxed mb-6">
              {t.successMsg}
            </p>

            <button
              onClick={resetForm}
              className="px-8 py-3 rounded-full bg-gold-liquid text-peacock-dark text-xs uppercase font-bold tracking-widest hover:bg-gold-glow hover:scale-105 transition-all duration-300 cursor-pointer shadow-md"
            >
              Pranam (Close)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
