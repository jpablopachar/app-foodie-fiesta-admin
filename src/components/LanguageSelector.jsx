import { useTranslation } from 'react-i18next'
import { TRANSLATION_KEYS } from '../constants/translationKeys'

/** Permite cambiar y guardar el idioma desde cualquier pantalla. */
export default function LanguageSelector() {
  const { t, i18n } = useTranslation()
  return (
    <label className="fixed top-2 right-2 z-[60] flex items-center gap-2 text-sm bg-light rounded-sm p-2">
      {t(TRANSLATION_KEYS.language)}
      <select value={i18n.resolvedLanguage || 'es'} onChange={(event) => i18n.changeLanguage(event.target.value)}>
        <option value="es">Español</option>
        <option value="en">English</option>
      </select>
    </label>
  )
}
