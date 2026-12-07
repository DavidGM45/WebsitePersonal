# David García — Website personal v0.1

Sitio estático en español. Sin frameworks, dependencias, backend ni servicios externos para funcionar.

## Ejecutar

Abre `index.html` en el navegador. Opcionalmente, desde esta carpeta usa `python -m http.server 8000` y visita `http://localhost:8000`.

## Personalizar

- `index.html`: textos, secciones, proyectos y enlaces. Busca los comentarios para agregar una foto propia y los enlaces reales de redes sociales. El monograma es intencionalmente provisional; para agregar la foto sustituye el elemento `.monogram` por la etiqueta `img` indicada en el comentario y elimina `aria-hidden` del contenedor.
- `css/styles.css`: colores, tipografía, layout y responsive. Las variables al inicio controlan los dos temas.
- `js/main.js`: menú móvil, tema persistente y año del footer.
- `assets/`: favicon y futuras fotografías o capturas de proyectos.

El perfil de GitHub se incluyó según el nombre de usuario conocido; verifica el destino y los textos antes de publicar. No se incluyeron redes no confirmadas, correo personal ni datos confidenciales.

## Publicar en GitHub Pages

Después de integrar el pull request, abre Settings > Pages y configura Deploy from a branch, `master` / `(root)`. El sitio estará disponible en https://davidgm45.github.io/WebsitePersonal/ cuando termine el despliegue. Revisa que el sitio cargue y que los enlaces sean correctos. No se ha publicado todavía.
