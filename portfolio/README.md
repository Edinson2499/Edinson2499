# Currículum interactivo

Sitio estático construido con React, JavaScript, HTML5 y CSS. Los datos del currículum y los proyectos se encuentran en `src/main.jsx`; no requiere base de datos ni servicios de backend.

## Desarrollo

Requiere Node.js 20.19+ o 22.12+ y npm.

```bash
cd portfolio
npm ci
npm run dev
```

## Compilación y vista previa

```bash
npm run build
python3 serve.py
```

Abre `http://127.0.0.1:8000`. Puedes elegir otro puerto con `python3 serve.py --port 8080`. Python solo sirve los archivos compilados localmente; no es necesario en GitHub Pages.

## Publicación

El workflow `.github/workflows/pages.yml` compila y publica el sitio en GitHub Pages al actualizar `main`. En **Settings → Pages**, selecciona **GitHub Actions** como fuente. El sitio tendrá la dirección `https://edinson2499.github.io/Edinson2499/` cuando el despliegue termine correctamente.
