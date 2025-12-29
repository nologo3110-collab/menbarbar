
export type Language = 'en' | 'ar';

export interface TranslationSet {
  [key: string]: {
    en: string;
    ar: string;
  };
}

export interface Service {
  id: string;
  title: { en: string; ar: string };
  desc: { en: string; ar: string };
  price: string;
  icon: string;
}

export interface Barber {
  id: string;
  name: string;
  title: string;
  desc: { en: string; ar: string };
  image: string;
}
