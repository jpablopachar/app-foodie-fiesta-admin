import { useCallback, useEffect, useState } from 'react'
import { getOrders, updateOrderStatus } from '../services/adminService'
import { notifyError } from '../utils/notifications'

/**
 * Carga los pedidos y actualiza su estado usando la sesión actual.
 * @param {string} token Token administrativo.
 * @returns {object} Pedidos y acción de actualización.
 */
export function useOrders(token) {
  const [orders, setOrders] = useState([])
  const refresh = useCallback(async () => {
    try {
      const data = await getOrders(token)
      setOrders(data.orders)
    } catch (error) {
      notifyError(error)
    }
  }, [token])
  useEffect(() => {
    let active = true
    getOrders(token).then((data) => {
      if (active) setOrders(data.orders)
    }).catch((error) => { if (active) notifyError(error) })
    return () => { active = false }
  }, [token])
  const updateStatus = async (id, status) => {
    try {
      await updateOrderStatus(id, status, token)
      await refresh()
    } catch (error) {
      notifyError(error)
    }
  }
  return { orders, updateStatus }
}
