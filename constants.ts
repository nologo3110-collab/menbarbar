
import { TranslationSet, Service, Barber } from './types';

export const TRANSLATIONS: TranslationSet = {
  nav_services: { en: 'Services', ar: 'الخدمات' },
  nav_barbers: { en: 'Barbers', ar: 'الحلاقين' },
  nav_gallery: { en: 'Gallery', ar: 'المعرض' },
  nav_pricing: { en: 'Pricing', ar: 'الأسعار' },
  nav_book: { en: 'Book Now', ar: 'احجز الآن' },
  hero_current_wait: { en: 'Current Wait: 15 Mins', ar: 'الانتظار الحالي: ١٥ دقيقة' },
  hero_title_1: { en: 'REDEFINE YOUR', ar: 'أعد تعريف' },
  hero_title_2: { en: 'STYLE', ar: 'أناقتك' },
  hero_sub: { en: 'Premium Grooming for the Modern Man', ar: 'حلاقة فاخرة للرجل العصري' },
  hero_btn_book: { en: 'Book Appointment', ar: 'احجز موعدك' },
  hero_btn_services: { en: 'View Services', ar: 'عرض الخدمات' },
  marquee_discount: { en: '20% Student Discount Every Sunday & Monday 🎓', ar: 'خصم ٢٠٪ للطلاب كل يوم أحد واثنين 🎓' },
  stats_years: { en: 'Years Experience', ar: 'سنوات الخبرة' },
  stats_clients: { en: 'Happy Clients', ar: 'عميل سعيد' },
  stats_barbers: { en: 'Master Barbers', ar: 'حلاقين محترفين' },
  stats_rating: { en: 'Star Rating', ar: 'تقييم النجوم' },
  booking_title: { en: 'Book Your Seat', ar: 'احجز مقعدك' },
  booking_desc: { en: "Select your preferred date, time and master barber. We'll confirm your appointment via WhatsApp instantly.", ar: 'اختر التاريخ والوقت والحلاق المفضل لديك. سنقوم بتأكيد موعدك عبر الواتساب فوراً.' },
  booking_no_pay: { en: 'No payment required upfront', ar: 'لا يتطلب الدفع مسبقاً' },
  booking_resched: { en: 'Free rescheduling up to 2 hours before', ar: 'إعادة جدولة مجانية حتى ساعتين قبل' },
  form_name: { en: 'Name', ar: 'الاسم' },
  form_phone: { en: 'Phone', ar: 'رقم الهاتف' },
  form_select_barber: { en: 'Select Barber', ar: 'اختر الحلاق' },
  form_preferred_time: { en: 'Preferred Time', ar: 'الوقت المفضل' },
  form_confirm: { en: 'Confirm via WhatsApp', ar: 'تأكيد عبر واتساب' },
  ai_chat_title: { en: 'Ask our AI Style Assistant', ar: 'اسأل مساعد الأناقة الذكي' },
  ai_chat_placeholder: { en: 'Ask for grooming advice...', ar: 'اسأل عن نصيحة للحلاقة...' }
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: { en: 'Classic Haircut', ar: 'قصة شعر كلاسيكية' },
    desc: { en: 'Precision cut tailored to your face shape and hair type.', ar: 'قصة دقيقة مصممة لتناسب شكل وجهك ونوع شعرك.' },
    price: '8 - 12 KD',
    icon: 'scissors'
  },
  {
    id: 's2',
    title: { en: 'Beard Sculpting', ar: 'تحديد ونحت اللحية' },
    desc: { en: 'Sharp lines and smooth fading for the perfect beard.', ar: 'خطوط حادة وتلاشي ناعم للحصول على لحية مثالية.' },
    price: '5 - 8 KD',
    icon: 'user'
  },
  {
    id: 's3',
    title: { en: 'Hot Towel Shave', ar: 'حلاقة بالمنشفة الساخنة' },
    desc: { en: 'Traditional straight razor shave with premium oils.', ar: 'حلاقة تقليدية بالموس مع زيوت فاخرة.' },
    price: '7 KD',
    icon: 'waves'
  },
  {
    id: 's4',
    title: { en: 'The Royal Package', ar: 'الباقة الملكية' },
    desc: { en: 'Haircut, beard, facial, and mani-pedi session.', ar: 'قص شعر، لحية، فيشال، وجلسة مانيكير وباديكير.' },
    price: '25 KD',
    icon: 'gem'
  }
];

export const BARBERS: Barber[] = [
  {
    id: 'b1',
    name: 'Marco',
    title: 'The Blade',
    desc: { en: 'Expert in Skin Fades & Shaving', ar: 'خبير في التدرج والحلاقة' },
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'b2',
    name: 'Omar',
    title: 'The Architect',
    desc: { en: 'Beard Grooming Specialist', ar: 'أخصائي تجميل اللحية' },
    image: 'https://images.unsplash.com/photo-1618077360395-f3068be8e001?auto=format&fit=crop&w=600&q=80'
  }
];
