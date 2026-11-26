/** Símbolo monetario utilizado por el catálogo y los pedidos. */
export const CURRENCY = '$'

/** Categorías de productos: los valores se conservan para la API. */
export const CATEGORIES = ['Curry', 'Pizza', 'Rice', 'Deserts', 'Drinks', 'Fruits']

/** Estados de pedidos aceptados por la API. */
export const ORDER_STATUSES = [
  'Order Placed', 'Packing', 'Shipped', 'Out for Delivery', 'Delivered',
]

/** Rutas de la interfaz administrativa. */
export const ROUTES = { ADD: '/', LIST: '/list', ORDERS: '/orders' }

/** Rutas de la API administrativa. */
export const API_ENDPOINTS = {
  LOGIN: '/api/user/admin',
  PRODUCT_ADD: '/api/product/add',
  PRODUCT_LIST: '/api/product/list',
  PRODUCT_REMOVE: '/api/product/remove',
  ORDER_LIST: '/api/order/list',
  ORDER_STATUS: '/api/order/status',
}
