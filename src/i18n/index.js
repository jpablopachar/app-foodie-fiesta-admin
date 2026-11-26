import i18n from 'i18next'
import LanguageDetector from 'i18next-browser-languagedetector'
import { initReactI18next } from 'react-i18next'
import { TRANSLATION_KEYS } from '../constants/translationKeys'
import es from './locales/es.json'
import en from './locales/en.json'

/** Configuración compartida de idioma compatible con el cliente. */
i18n.use(LanguageDetector).use(initReactI18next).init({
  resources: { es: { translation: es }, en: { translation: en } },
  fallbackLng: 'es',
  supportedLngs: ['es', 'en'],
  load: 'languageOnly',
  detection: {
    order: ['localStorage'],
    caches: ['localStorage'],
    lookupLocalStorage: 'foodie-fiesta-language-preference',
  },
  interpolation: { escapeValue: false },
})

/** Sincroniza el idioma del documento con la traducción activa. */
const syncDocumentLanguage = () => {
  document.documentElement.lang = i18n.resolvedLanguage || 'es'
  document.title = `${i18n.t(TRANSLATION_KEYS.login.title)} Foodessa`
}
i18n.on('languageChanged', syncDocumentLanguage)
syncDocumentLanguage()

export default i18n
