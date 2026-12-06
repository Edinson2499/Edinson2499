# Currículum web

Sitio estático y adaptable construido en `index.html`, con estilos y JavaScript incluidos en el archivo. No requiere base de datos ni servicios externos. El botón de descarga entrega el PDF original desde `public/CV-Edinson-Caceres.pdf`.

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

El workflow `.github/workflows/pages.yml` compila el sitio y lo despliega directamente a GitHub Pages desde `portfolio/dist` al actualizar `main`. GitHub Pages debe estar configurado con la fuente **GitHub Actions**. El sitio se publica en `https://edinson2499.github.io/Edinson2499/`.
