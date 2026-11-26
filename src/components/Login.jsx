import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import loginImg from '../assets/login.png'
import { TRANSLATION_KEYS } from '../constants/translationKeys'
import { login } from '../services/adminService'
import { notifyError } from '../utils/notifications'

/**
 * Muestra el acceso y autentica al administrador.
 * @param {object} props Propiedades del componente.
 * @param {function(string): void} props.setToken Actualiza la sesión.
 * @returns {import('react').ReactElement} Formulario de acceso.
 */
export default function Login({ setToken }) {
  const { t } = useTranslation()
  const keys = TRANSLATION_KEYS.login
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  /** Envía las credenciales e inicia la sesión si son válidas. */
  const onSubmit = async (event) => {
    event.preventDefault()
    try {
      const data = await login(email, password)
      setToken(data.token)
    } catch (error) {
      notifyError(error)
    }
  }
  return (
    <div className="absolute top-0 left-0 h-full w-full z-50 bg-white">
      <div className="flex h-full w-full">
        <div className="w-1/2 hidden sm:block">
          <img src={loginImg} alt="" className="object-cover h-full w-full" />
        </div>
        <div className="flexCenter w-full sm:w-1/2">
          <form onSubmit={onSubmit} className="flex flex-col items-center w-[90%] sm:max-w-md m-auto gap-y-5 text-gray-800">
            <div className="w-full mb-4"><h3 className="bold-32">{t(keys.title)}</h3></div>
            <div className="w-full">
              <label htmlFor="email" className="medium-15">{t(keys.email)}</label>
              <input id="email" onChange={(e) => setEmail(e.target.value)} value={email} type="email"
                placeholder={t(keys.email)} className="w-full px-3 py-1 ring-1 ring-slate-900/10 rounded-sm bg-primary mt-1" />
            </div>
            <div className="w-full">
              <label htmlFor="password" className="medium-15">{t(keys.password)}</label>
              <input id="password" onChange={(e) => setPassword(e.target.value)} value={password} type="password"
                placeholder={t(keys.password)} className="w-full px-3 py-1 ring-1 ring-slate-900/10 rounded-sm bg-primary mt-1" />
            </div>
            <button type="submit" className="btn-dark w-full mt-5 py-175! rounded-sm!">{t(keys.submit)}</button>
          </form>
        </div>
      </div>
    </div>
  )
}
