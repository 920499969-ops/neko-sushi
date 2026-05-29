import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import zh from './locales/zh.json';
import en from './locales/en.json';
import ja from './locales/ja.json';
import ko from './locales/ko.json';

const savedLang = localStorage.getItem('neko-sushi-lang');

i18n.use(initReactI18next).init({
  resources: { zh, en, ja, ko },
  lng: savedLang || 'zh',
  fallbackLng: 'zh',
  interpolation: { escapeValue: false },
  detection: {
    order: ['localStorage', 'navigator'],
    caches: ['localStorage'],
  },
});

i18n.on('languageChanged', (lng) => {
  localStorage.setItem('neko-sushi-lang', lng);
  document.documentElement.lang = lng;
});

export default i18n;
