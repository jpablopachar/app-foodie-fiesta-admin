import { toast } from 'react-toastify'
import i18n from '../i18n'
import { TRANSLATION_KEYS } from '../constants/translationKeys'

/** Traducciones de errores conocidos del servidor y del cliente HTTP. */
const ERROR_KEYS = {
  'Credenciales inválidas': TRANSLATION_KEYS.errors.credentials,
  'Not Authorized please login': TRANSLATION_KEYS.errors.unauthorized,
  'Network Error': TRANSLATION_KEYS.errors.network,
  'API request failed': TRANSLATION_KEYS.errors.request,
}

/**
 * Notifica los errores de red o de negocio, conservando el detalle del servidor.
 * @param {Error} error Error producido por la solicitud.
 */
export function notifyError(error) {
  console.error(error)

  const message = error.response?.data?.message || error.message

  toast.error(ERROR_KEYS[message] ? i18n.t(ERROR_KEYS[message]) : message)
}
