# Clase 1 de Inglés: Desde Cero

Pequeña presentación web (carrusel) pensada para un aula A0–A1. Todo el contenido está en español con ejemplos en inglés. Interactiva: ejercicios con comprobación básica.

Estructura:

- `index.html` — presentación y contenido de las diapositivas
- `styles.css` — estilos modernos y minimalistas
- `script.js` — navegación y validación simple de ejercicios

Cómo usar localmente:

1. Abre `index.html` en un navegador (doble clic) — funciona como página estática.

Opcional: servir localmente con Python (útil para evitar restricciones del navegador):

```bash
# desde la carpeta del proyecto
python -m http.server 8000
# abrir http://localhost:8000
```

Subir a GitHub y desplegar en Vercel:

1. Inicializa repo y sube a GitHub:

```bash
git init
git add .
git commit -m "Clase 1 de Inglés: presentación interactiva"
# crear repo en GitHub y push (usa tu repo remoto)
git remote add origin https://github.com/USUARIO/REPO.git
git branch -M main
git push -u origin main
```

2. Desplegar en Vercel:

- Regístrate e inicia sesión en https://vercel.com
- Importa tu repositorio GitHub desde la opción "Import Project"
- En la configuración, elige Framework: "Other" y la ruta raíz (la carpeta conteniendo `index.html`).
- Vercel detectará y hará deploy; el sitio será público.

Personalizaciones sugeridas:

- Añadir iconos SVG o imágenes en `assets/`.
- Mejorar validaciones con más casos y feedback de audio.
- Añadir traducciones o fichas descargables.

Si quieres, puedo:

- Añadir un `package.json` y script para servir localmente con `http-server`.
- Preparar un pequeño CI (GitHub Actions) que publique automáticamente.
