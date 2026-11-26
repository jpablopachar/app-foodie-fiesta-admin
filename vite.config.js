import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'

/** Configura el puerto desde el entorno del administrador. */
export default defineConfig(({ mode }) => {
  const { ADMIN_PORT = '5174' } = loadEnv(
    mode,
    fileURLToPath(new URL('.', import.meta.url)),
    'ADMIN_PORT',
  )
  const port = Number(ADMIN_PORT)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('ADMIN_PORT debe ser un puerto válido entre 1 y 65535')
  }
  return {
    plugins: [react(), tailwindcss()],
    server: { port, strictPort: true },
  }
})
