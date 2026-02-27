// src/i18n.js
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// فایل‌های ترجمه
import translationFA from './locales/fa/translation.json';
import translationEN from './locales/en/translation.json';
import translationAR from './locales/ar/translation.json';
import translationZH from './locales/zh/translation.json';

const resources = {
  en: { 
    translation: translationEN
  },
  fa: { 
    translation: translationFA
  },
  ar: { 
    translation: translationAR
  },
  zh: { 
    translation: translationZH
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'fa',
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },
    react: {
      useSuspense: false
    }
  });

// تغییر جهت صفحه با تغییر زبان
i18n.on('languageChanged', (lng) => {
  const dir = (lng === 'fa' || lng === 'ar') ? 'rtl' : 'ltr';
  document.documentElement.dir = dir;
  document.documentElement.lang = lng;
  document.body.className = lng;
  
  // ذخیره در localStorage
  localStorage.setItem('i18nextLng', lng);
  localStorage.setItem('dir', dir);
  
  // ریفرش کامپوننت‌ها برای اعمال تغییرات
  window.dispatchEvent(new Event('languageChanged'));
});

export default i18n;