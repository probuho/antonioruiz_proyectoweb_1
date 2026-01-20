# FAQ extendido — Logística y dudas frecuentes

## ¿Cómo ejecuto el proyecto localmente?

Opciones rápidas:
- `npx http-server` desde la raíz del proyecto (sirve el frontend en `http://localhost:8080` por defecto).
- `python -m http.server 8000` si usas Python.

Para el backend (Dialogflow proxy):
- Entra en `node_backend/` y crea `config.json` a partir de `config_example.json`.
- Asegúrate de que `google_application_credentials` apunte al JSON de la cuenta de servicio (fuera del repo).
- Ejecuta `pnpm install` y `pnpm start` (o `npm install` y `npm start` si no usas pnpm).

## ¿Dónde coloco el JSON de credenciales?

Colócalo en la raíz del proyecto (no en el frontend) y actualiza `node_backend/config.json` con la ruta relativa. Nunca subas el JSON al repositorio (está en `.gitignore`).

## ¿Cómo entrego mi proyecto?

Crea un ZIP que contenga: `index.html`, la carpeta `styles/`, la carpeta `scripts/` y `README.md` con la descripción y enlace al sitio desplegado.
