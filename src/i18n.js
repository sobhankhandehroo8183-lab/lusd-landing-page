import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

import translationFA from './locales/fa/translation.json'
import translationEN from './locales/en/translation.json'
import translationAR from './locales/ar/translation.json'
import translationZH from './locales/zh/translation.json'

const resources = {
  en: { translation: translationEN },
  fa: { translation: translationFA },
  ar: { translation: translationAR },
  zh: { translation: translationZH },
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
    },
  })

export default i18n