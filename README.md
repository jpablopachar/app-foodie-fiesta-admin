# Foodie Fiesta Admin

Panel administrativo de productos y pedidos, desarrollado con React y Vite.

## Configuración y ejecución

1. Instala las dependencias con `npm install`.
2. Configura `VITE_BACKEND_URL=http://localhost:3000` en el `.env` local del administrador. Debe ser la URL base del servidor, sin `/api`.
3. En el `.env` del administrador, configura `ADMIN_PORT=5174`. Esta variable solo determina el puerto de Vite; `PORT` sigue determinando el puerto del servidor. Si no está definida, se utiliza 5174.
4. Inicia el servidor por separado y ejecuta `npm run dev` en este proyecto. El administrador estará en `http://localhost:5174`. Si el puerto está ocupado, Vite mostrará un error.

Los archivos `.env` son locales y no deben incluirse en Git. La configuración de depuración de VS Code incluye `Administrador` y `Servidor, cliente y administrador`.

## Idiomas y validación

El selector permite usar español o inglés y comparte la preferencia con el cliente. Los textos se encuentran en `src/i18n/locales/`; los valores enviados a la API permanecen sin traducir.

Ejecuta `npm run lint` y `npm run build` para validar el proyecto.
