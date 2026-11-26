import { useEffect, useState } from 'react'

/** Mantiene el token administrativo sincronizado con el almacenamiento local. */
export function useSession() {
  const [token, setToken] = useState(() => localStorage.getItem('token') || '')
  useEffect(() => {
    if (token) localStorage.setItem('token', token)
    else localStorage.removeItem('token')
  }, [token])
  return [token, setToken]
}
