import axios from 'axios'

/** Cliente HTTP del administrador; requiere la URL pública del servidor. */
const httpClient = axios.create({ baseURL: import.meta.env.VITE_BACKEND_URL })

/**
 * Comprueba el resultado de la API sin ocultar errores de negocio.
 * @param {Promise} request Solicitud de Axios.
 * @returns {Promise<object>} Datos de la respuesta exitosa.
 */
export async function requestData(request) {
  const { data } = await request

  if (!data.success) throw new Error(data.message || 'API request failed')

  return data
}

export default httpClient
