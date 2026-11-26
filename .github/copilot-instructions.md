# Instructions for Foodie Fiesta Admin

- React application built with Vite, Tailwind CSS, and React Router; the server and client are independent projects.
- `src/App.jsx` composes the routes and session; pages are in `src/pages/` and components are in `src/components/`.
- Keep HTTP calls in `src/services/`, API routes and values in `src/constants/`, reusable state in `src/hooks/`, and shared utilities in `src/utils/`.
- Use `notifyError` to display network and business errors; do not hide messages returned by the API.
- Category and status values sent to the API must not be translated. Translate their labels and all other visible text using `react-i18next`.
- Define all translation keys in `src/constants/translationKeys.js` and use that constant in components, hooks, utilities, and i18n configuration; do not construct keys dynamically.
- Update both resources, `src/i18n/locales/es.json` and `src/i18n/locales/en.json`, when changing text. The default language is Spanish, and the preference is shared with the client through `foodie-fiesta-language-preference`.
- Document added or modified components, files, functions, and constants in English using JSDoc.
- `VITE_BACKEND_URL` configures the server's public base URL in the administrator's local `.env` file. Do not add credentials or `.env` files to the repository.
- The development port is read from `ADMIN_PORT` in the administrator's `.env` file and defaults to 5174. Vite rejects occupied ports instead of choosing another.
- Run `npm run lint` and `npm run build` in this project to validate changes.