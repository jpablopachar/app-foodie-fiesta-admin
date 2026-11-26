import { API_ENDPOINTS } from '../constants/app'
import httpClient, { requestData } from './httpClient'

/**
 * Autentica al administrador.
 * @param {string} email Correo del administrador.
 * @param {string} password Contraseña del administrador.
 * @returns {Promise<object>} Resultado de la autenticación.
 */
export const login = (email, password) =>
  requestData(httpClient.post(API_ENDPOINTS.LOGIN, { email, password }))

/** Obtiene los productos disponibles. @returns {Promise<object>} Catálogo. */
export const getProducts = () => requestData(httpClient.get(API_ENDPOINTS.PRODUCT_LIST))

/**
 * Crea un producto.
 * @param {FormData} formData Datos e imagen del producto.
 * @param {string} token Token administrativo.
 * @returns {Promise<object>} Resultado de la creación.
 */
export const addProduct = (formData, token) =>
  requestData(httpClient.post(API_ENDPOINTS.PRODUCT_ADD, formData, { headers: { token } }))

/**
 * Elimina un producto.
 * @param {string} id Identificador del producto.
 * @param {string} token Token administrativo.
 * @returns {Promise<object>} Resultado de la eliminación.
 */
export const removeProduct = (id, token) =>
  requestData(httpClient.post(API_ENDPOINTS.PRODUCT_REMOVE, { id }, { headers: { token } }))

/**
 * Obtiene los pedidos.
 * @param {string} token Token administrativo.
 * @returns {Promise<object>} Lista de pedidos.
 */
export const getOrders = (token) =>
  requestData(httpClient.post(API_ENDPOINTS.ORDER_LIST, {}, { headers: { token } }))

/**
 * Actualiza el estado de un pedido.
 * @param {string} orderId Identificador del pedido.
 * @param {string} status Estado esperado por la API.
 * @param {string} token Token administrativo.
 * @returns {Promise<object>} Resultado de la actualización.
 */
export const updateOrderStatus = (orderId, status, token) =>
  requestData(httpClient.post(API_ENDPOINTS.ORDER_STATUS, { orderId, status }, { headers: { token } }))
