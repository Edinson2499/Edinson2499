# Currículum interactivo

Sitio estático construido con React, JavaScript, HTML5 y CSS. Los datos del currículum y los proyectos se encuentran en `src/main.jsx`; no requiere base de datos ni servicios de backend.

## Desarrollo

Requiere Node.js 20.19+ o 22.12+ y npm.

```bash
cd portfolio
npm ci
npm run dev
```

## GitHub Codespaces

1. Abre [el repositorio en Codespaces](https://codespaces.new/Edinson2499/Edinson2499). Al crear el entorno, se instalarán las dependencias automáticamente.
2. En la terminal ejecuta:

   ```bash
   cd portfolio
   npm run dev -- --host 0.0.0.0 --port 5173 --strictPort
   ```

3. Abre la pestaña **Ports** y el enlace del puerto 5173. Para compartirlo, cambia la visibilidad del puerto a **Public**, si tu cuenta u organización lo permite, y copia la dirección reenviada. El enlace solo funciona mientras el Codespace esté activo; no es una publicación permanente.

## Compilación y vista previa

```bash
npm run build
python3 serve.py
```

Abre `http://127.0.0.1:8000`. Puedes elegir otro puerto con `python3 serve.py --port 8080`. Python solo sirve los archivos compilados localmente; no es necesario en GitHub Pages.

## Publicación

Para un enlace permanente, un administrador debe activar GitHub Pages en **Settings → Pages → Build and deployment → Source: GitHub Actions**. Después, ejecuta **Actions → Deploy portfolio → Run workflow** en `main`, o actualiza los archivos del portafolio en `main`. El sitio estará disponible en [edinson2499.github.io/Edinson2499/](https://edinson2499.github.io/Edinson2499/) cuando el despliegue termine correctamente.
