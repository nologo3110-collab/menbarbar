
import React, { useState, useEffect } from 'react';
import { Scissors, User, Waves, Gem, Coffee, Wifi, Tv, Car, Package, Instagram, MessageCircle, Phone, Calendar, Menu, X, CheckCircle, Sparkles } from 'lucide-react';
import { Language } from './types';
import { TRANSLATIONS, SERVICES, BARBERS } from './constants';
import ComparisonSlider from './components/ComparisonSlider';
import { getStyleAdvice } from './services/gemini';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('en');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isConsulting, setIsConsulting] = useState(false);
  const [consultInput, setConsultInput] = useState('');
  const [consultResponse, setConsultResponse] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const t = (key: string) => TRANSLATIONS[key]?.[lang] || key;

  const toggleLanguage = () => setLang(prev => prev === 'en' ? 'ar' : 'en');

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMenuOpen(false);
    }
  };

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consultInput.trim()) return;
    setIsConsulting(true);
    setConsultResponse('');
    const res = await getStyleAdvice(consultInput, lang);
    setConsultResponse(res);
    setIsConsulting(false);
  };

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingSuccess(true);
    setTimeout(() => setBookingSuccess(false), 5000);
  };

  return (
    <div className={`min-h-screen transition-all duration-500`}>
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'py-3 bg-black/90 backdrop-blur-lg border-b border-[#D4AF37]/20 shadow-2xl' : 'py-6 bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <span className="text-3xl font-bebas text-white tracking-tighter">
              CAESAR <span className="text-[#D4AF37]">SALON</span>
            </span>
          </div>

          <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest items-center">
            <button onClick={() => scrollTo('services')} className="hover:text-[#D4AF37] transition-colors">{t('nav_services')}</button>
            <button onClick={() => scrollTo('team')} className="hover:text-[#D4AF37] transition-colors">{t('nav_barbers')}</button>
            <button onClick={() => scrollTo('gallery')} className="hover:text-[#D4AF37] transition-colors">{t('nav_gallery')}</button>
            <button onClick={() => scrollTo('pricing')} className="hover:text-[#D4AF37] transition-colors">{t('nav_pricing')}</button>
            <button onClick={() => scrollTo('booking')} className="bg-[#D4AF37] text-black px-6 py-2 rounded-sm hover:bg-white transition-all font-bebas text-lg">
              {t('nav_book')}
            </button>
            <button onClick={toggleLanguage} className="border border-[#D4AF37] text-[#D4AF37] px-3 py-1 text-xs hover:bg-[#D4AF37] hover:text-black transition-all">
              {lang === 'en' ? 'عربي' : 'EN'}
            </button>
          </div>

          <button className="md:hidden text-[#D4AF37]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-t border-white/10 p-8 space-y-6 flex flex-col text-center">
            <button onClick={() => scrollTo('services')} className="text-2xl font-bebas tracking-widest">{t('nav_services')}</button>
            <button onClick={() => scrollTo('team')} className="text-2xl font-bebas tracking-widest">{t('nav_barbers')}</button>
            <button onClick={() => scrollTo('gallery')} className="text-2xl font-bebas tracking-widest">{t('nav_gallery')}</button>
            <button onClick={() => scrollTo('pricing')} className="text-2xl font-bebas tracking-widest">{t('nav_pricing')}</button>
            <button onClick={() => scrollTo('booking')} className="bg-[#D4AF37] text-black py-4 font-bebas text-2xl uppercase">{t('nav_book')}</button>
            <button onClick={toggleLanguage} className="text-[#D4AF37] text-lg font-bold">{lang === 'en' ? 'عربي' : 'ENGLISH'}</button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
        <video autoPlay muted loop className="absolute w-full h-full object-cover">
          <source src="https://assets.mixkit.co/videos/preview/mixkit-man-getting-his-beard-trimmed-with-a-machine-42472-large.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black"></div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <div className="mb-6 inline-flex items-center gap-2 bg-green-500/10 border border-green-500 px-4 py-1.5 rounded-full text-[10px] md:text-xs uppercase font-bold animate-pulse text-green-500">
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            <span>{t('hero_current_wait')}</span>
          </div>
          <h1 className="text-6xl md:text-9xl font-bebas mb-2 leading-none flex flex-col items-center">
            <span>{t('hero_title_1')}</span>
            <span className="text-[#D4AF37]">{t('hero_title_2')}</span>
          </h1>
          <p className="text-xl md:text-2xl font-light mb-12 tracking-widest text-gray-300">
            {t('hero_sub')}
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <button onClick={() => scrollTo('booking')} className="bg-[#D4AF37] border-2 border-[#D4AF37] hover:bg-transparent hover:text-white px-12 py-4 font-bebas text-2xl w-full md:w-auto uppercase tracking-widest transition-all">
              {t('hero_btn_book')}
            </button>
            <button onClick={() => scrollTo('services')} className="border-2 border-white/30 px-12 py-4 font-bebas text-2xl w-full md:w-auto uppercase tracking-widest hover:bg-white hover:text-black transition-all">
              {t('hero_btn_services')}
            </button>
          </div>
        </div>

        {/* Marquee Banner */}
        <div className="absolute bottom-0 w-full bg-[#D4AF37] text-black py-2.5 overflow-hidden whitespace-nowrap z-20">
          <div className="animate-marquee">
            {[...Array(10)].map((_, i) => (
              <span key={i} className="mx-8 font-bold uppercase text-sm tracking-tighter">
                {t('marquee_discount')} • 
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-32 px-6 md:px-12 bg-[#0c0c0c]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bebas mb-4">Exceptional Services</h2>
            <div className="w-32 h-1.5 bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((s) => (
              <div key={s.id} className="group p-10 bg-zinc-900/50 border border-white/5 hover:border-[#D4AF37] transition-all duration-500 rounded-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-30 transition-opacity">
                  <Scissors size={64} className="text-[#D4AF37]" />
                </div>
                <h3 className="text-3xl font-bebas mb-3 text-white group-hover:text-[#D4AF37] transition-colors">{s.title[lang]}</h3>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed h-12">{s.desc[lang]}</p>
                <div className="text-[#D4AF37] font-bebas text-3xl border-t border-white/10 pt-6 flex justify-between items-center">
                   <span>{s.price}</span>
                   <button onClick={() => scrollTo('booking')} className="text-xs font-bold uppercase tracking-widest bg-white/5 px-4 py-2 hover:bg-[#D4AF37] hover:text-black transition-all">Select</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Consulting Section */}
      <section className="py-24 bg-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37] blur-[150px] rounded-full"></div>
        </div>
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="bg-zinc-900/80 backdrop-blur-md p-8 md:p-12 border border-[#D4AF37]/30 rounded-3xl shadow-3xl">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center text-black">
                <Sparkles />
              </div>
              <h2 className="text-3xl md:text-4xl font-bebas">{t('ai_chat_title')}</h2>
            </div>
            
            <form onSubmit={handleConsult} className="space-y-6">
              <div className="relative">
                <input 
                  type="text" 
                  value={consultInput}
                  onChange={(e) => setConsultInput(e.target.value)}
                  placeholder={t('ai_chat_placeholder')}
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-5 text-lg focus:ring-2 focus:ring-[#D4AF37] outline-none transition-all pr-16"
                />
                <button 
                  type="submit" 
                  disabled={isConsulting}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-[#D4AF37] text-black rounded-lg hover:scale-105 transition-transform disabled:opacity-50"
                >
                  <MessageCircle size={24} />
                </button>
              </div>
            </form>

            {consultResponse && (
              <div className="mt-8 p-6 bg-black/40 border-l-4 border-[#D4AF37] rounded-r-xl">
                <p className="text-gray-200 text-lg leading-relaxed whitespace-pre-line">{consultResponse}</p>
              </div>
            )}
            {isConsulting && (
              <div className="mt-8 flex justify-center">
                <div className="animate-bounce text-[#D4AF37] font-bebas text-xl tracking-widest">Consulting Master Barber AI...</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="py-32 px-6 md:px-12 bg-[#0c0c0c]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bebas mb-4">{t('nav_barbers')}</h2>
            <div className="w-32 h-1.5 bg-[#D4AF37] mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {BARBERS.map(b => (
              <div key={b.id} className="group relative h-[500px] overflow-hidden rounded-2xl border border-white/5">
                <img src={b.image} alt={b.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex flex-col justify-end p-10">
                  <span className="text-[#D4AF37] font-bebas text-2xl tracking-widest mb-1">{b.title}</span>
                  <h3 className="text-5xl font-bebas text-white mb-4">{b.name}</h3>
                  <p className="text-gray-300 text-lg mb-6">{b.desc[lang]}</p>
                  <button onClick={() => scrollTo('booking')} className="w-fit bg-white text-black px-8 py-3 font-bebas text-xl uppercase tracking-widest hover:bg-[#D4AF37] transition-all">Book {b.name}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformations Gallery */}
      <section id="gallery" className="py-32 px-6 md:px-12 bg-black">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-20 items-center">
          <div className="md:w-1/2">
            <h2 className="text-5xl md:text-7xl font-bebas mb-8">Masterful Transformations</h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed">
              Our master barbers specialize in modern fades, traditional shaves, and complete style overhauls. 
              Drag the slider to see the precision in every detail.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="p-8 border border-white/5 rounded-xl bg-zinc-900/30">
                <div className="text-5xl font-bebas text-[#D4AF37] mb-2">98%</div>
                <div className="text-xs uppercase tracking-[0.3em] font-bold text-gray-500">{t('stats_clients')}</div>
              </div>
              <div className="p-8 border border-white/5 rounded-xl bg-zinc-900/30">
                <div className="text-5xl font-bebas text-[#D4AF37] mb-2">500+</div>
                <div className="text-xs uppercase tracking-[0.3em] font-bold text-gray-500">Weekly Cuts</div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 w-full">
            <ComparisonSlider />
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-32 px-6 md:px-12 bg-[#0c0c0c]">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-bebas mb-4">{t('nav_pricing')}</h2>
            <div className="w-32 h-1.5 bg-[#D4AF37] mx-auto"></div>
          </div>
          <div className="space-y-4">
            {SERVICES.map(s => (
              <div key={s.id} className="flex justify-between items-center border-b border-white/5 py-6 hover:bg-white/5 transition-all px-4 rounded-lg">
                <span className="text-2xl font-bebas tracking-wide">{s.title[lang]}</span>
                <span className="text-[#D4AF37] font-bebas text-3xl">{s.price}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Booking UI */}
      <section id="booking" className="py-32 px-6 bg-black">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-6xl font-bebas mb-8">{t('booking_title')}</h2>
            <p className="text-xl text-gray-400 mb-12 leading-relaxed max-w-lg">
              {t('booking_desc')}
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-4 text-xl text-gray-300">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="text-green-500" size={20} />
                </div>
                <span>{t('booking_no_pay')}</span>
              </div>
              <div className="flex items-center gap-4 text-xl text-gray-300">
                <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
                  <CheckCircle className="text-green-500" size={20} />
                </div>
                <span>{t('booking_resched')}</span>
              </div>
            </div>
          </div>
          <div className="relative">
            {bookingSuccess ? (
              <div className="bg-[#D4AF37] text-black p-12 rounded-3xl text-center h-full flex flex-col justify-center items-center gap-6">
                <CheckCircle size={80} />
                <h3 className="text-5xl font-bebas uppercase leading-none">Booking Confirmed!</h3>
                <p className="text-xl font-bold">Check your WhatsApp for confirmation details.</p>
                <button onClick={() => setBookingSuccess(false)} className="bg-black text-white px-8 py-3 rounded-lg font-bold uppercase tracking-widest text-sm">Close</button>
              </div>
            ) : (
              <form onSubmit={handleBooking} className="bg-zinc-900 p-10 md:p-14 rounded-3xl border border-white/5 shadow-2xl space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">{t('form_name')}</label>
                    <input required type="text" className="w-full bg-black border-none p-4 text-white focus:ring-2 focus:ring-[#D4AF37] rounded-xl" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">{t('form_phone')}</label>
                    <input required type="tel" placeholder="+965" className="w-full bg-black border-none p-4 text-white focus:ring-2 focus:ring-[#D4AF37] rounded-xl" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">{t('form_select_barber')}</label>
                  <select className="w-full bg-black border-none p-4 text-white focus:ring-2 focus:ring-[#D4AF37] rounded-xl appearance-none cursor-pointer">
                    {BARBERS.map(b => <option key={b.id}>{b.name}</option>)}
                    <option>Any Available</option>
                  </select>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-500">{t('form_preferred_time')}</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['10:00 AM', '11:30 AM', '01:00 PM', '02:30 PM', '04:00 PM', '05:30 PM'].map(time => (
                      <button 
                        key={time}
                        type="button" 
                        onClick={(e) => {
                          const btns = e.currentTarget.parentElement?.querySelectorAll('button');
                          btns?.forEach(b => b.classList.remove('bg-[#D4AF37]', 'text-black'));
                          btns?.forEach(b => b.classList.add('bg-black', 'text-white'));
                          e.currentTarget.classList.add('bg-[#D4AF37]', 'text-black');
                        }}
                        className="py-3 bg-black border border-white/5 text-white hover:bg-[#D4AF37] hover:text-black transition-all text-xs font-bold rounded-xl"
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                <button type="submit" className="w-full bg-[#D4AF37] text-black py-5 font-bebas text-3xl uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)] rounded-xl">
                  {t('form_confirm')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#080808] pt-32 pb-12 px-6 md:px-12 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-2">
            <span className="text-5xl font-bebas text-white mb-8 block">CAESAR <span className="text-[#D4AF37]">SALON</span></span>
            <p className="text-gray-500 text-lg mb-10 max-w-md leading-relaxed">
              Kuwait's premier grooming destination for the modern gentleman. 
              Excellence in every cut, tradition in every shave. Experience luxury redefined.
            </p>
            <div className="flex gap-4">
              {[Instagram, MessageCircle, Phone].map((Icon, idx) => (
                <button key={idx} className="w-14 h-14 border border-white/10 rounded-full flex items-center justify-center hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all">
                  <Icon size={24} />
                </button>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-bebas text-2xl mb-8 text-[#D4AF37]">Location</h4>
            <p className="text-gray-400 text-lg leading-loose">
              Al Hamra Tower District<br />
              Sharq, Kuwait City<br />
              P.O Box 12345<br />
              Phone: +965 2222 4444
            </p>
          </div>

          <div>
            <h4 className="font-bebas text-2xl mb-8 text-[#D4AF37]">Hours</h4>
            <p className="text-gray-400 text-lg leading-loose">
              Mon - Sat: 10:00 AM - 10:00 PM<br />
              Sun: 12:00 PM - 09:00 PM<br />
              <span className="text-[#D4AF37] text-sm font-bold uppercase tracking-widest mt-4 block">Walk-ins Welcome</span>
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-600 uppercase tracking-widest gap-6">
          <p>&copy; 2024 CAESAR SALON FOR MEN. PRODUCED BY LUXE DIGITAL.</p>
          <div className="flex gap-8">
            <button className="hover:text-white transition-colors">Privacy Policy</button>
            <button className="hover:text-white transition-colors">Terms of Service</button>
          </div>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col items-end gap-4">
         {/* WhatsApp Button */}
         <a 
          href="https://wa.me/96512345678" 
          target="_blank" 
          rel="noreferrer"
          className="group relative flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_0_30px_rgba(37,211,102,0.4)] hover:scale-110 transition-transform"
         >
           <MessageCircle size={32} />
           <span className="absolute right-full mr-4 bg-zinc-900 border border-white/10 px-4 py-2 rounded-xl text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
             Contact Support
           </span>
         </a>
      </div>

      {/* Mobile Bar */}
      <div className="md:hidden fixed bottom-0 w-full bg-black/90 backdrop-blur-2xl border-t border-white/10 z-[60] flex p-3 gap-3">
        <a href="tel:+96522224444" className="flex-1 bg-white text-black text-center py-4 font-bebas text-xl flex items-center justify-center gap-2 rounded-xl">
          <Phone size={20} /> CALL
        </a>
        <button onClick={() => scrollTo('booking')} className="flex-1 bg-[#D4AF37] text-black text-center py-4 font-bebas text-xl flex items-center justify-center gap-2 rounded-xl">
          <Calendar size={20} /> BOOK
        </button>
      </div>
    </div>
  );
};

export default App;
