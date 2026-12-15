import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.json';
import ar from './locales/ar.json';

let language = 'en';
try {
    const saved = localStorage.getItem('portfolio-language');
    if (saved === 'ar' || saved === 'en') language = saved;
} catch { /* Keep English when storage is unavailable. */ }

const englishTitle = document.title;
const description = document.querySelector('meta[name="description"]');
const englishDescription = description.content;

const applyLanguage = (selected) => {
    const current = selected.startsWith('ar') ? 'ar' : 'en';
    document.documentElement.lang = current;
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
    document.title = current === 'ar' ? 'محمود عودة | مهندس تطوير الويب والأتمتة بالذكاء الاصطناعي' : englishTitle;
    description.content = current === 'ar'
        ? 'استكشف أعمال محمود عودة في تطوير المواقع والمتاجر والمنصات، وأتمتة الأعمال وبناء مساعدين للمحادثات والمكالمات بالذكاء الاصطناعي.'
        : englishDescription;
    try { localStorage.setItem('portfolio-language', current); } catch { /* Optional persistence. */ }
};

i18n.use(initReactI18next).init({
    resources: { en: { translation: en }, ar: { translation: ar } },
    lng: language,
    fallbackLng: 'en',
    supportedLngs: ['en', 'ar'],
    keySeparator: false,
    nsSeparator: false,
    interpolation: { escapeValue: false },
    react: { useSuspense: false },
});

applyLanguage(language);
i18n.on('languageChanged', applyLanguage);

export default i18n;
