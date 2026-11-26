import { useCallback, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { useTranslation } from 'react-i18next'
import { TRANSLATION_KEYS } from '../constants/translationKeys'
import { getProducts, removeProduct } from '../services/adminService'
import { notifyError } from '../utils/notifications'

/**
 * Carga y elimina productos, mostrando los errores de la API.
 * @param {string} token Token administrativo.
 * @returns {object} Productos y acción de eliminación.
 */
export function useProducts(token) {
  const [products, setProducts] = useState([])
  const { t } = useTranslation()
  const refresh = useCallback(async () => {
    try {
      const data = await getProducts()
      setProducts(data.products)
    } catch (error) {
      notifyError(error)
    }
  }, [])
  useEffect(() => {
    let active = true
    getProducts().then((data) => {
      if (active) setProducts(data.products)
    }).catch((error) => { if (active) notifyError(error) })
    return () => { active = false }
  }, [])
  const remove = async (id) => {
    try {
      await removeProduct(id, token)
      toast.success(t(TRANSLATION_KEYS.messages.productRemoved))
      await refresh()
    } catch (error) {
      notifyError(error)
    }
  }
  return { products, remove }
}
