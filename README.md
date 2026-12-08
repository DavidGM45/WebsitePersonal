# WebsitePersonal — v0.4.1 (Release Candidate)
Website personal de David García Mares. HTML, CSS y JavaScript, sin framework ni backend.

## Desarrollo local
Desde la raíz: `python -m http.server 8000` y abrir http://localhost:8000.
El reproductor de YouTube requiere HTTP/HTTPS y puede estar sujeto a permisos de inserción o restricciones del navegador. El enlace externo permanece disponible. No abrir directamente con file:// para probar reproducción.

## Publicación (GitHub Pages)
1. Integrar PR #1 en master.
2. Settings → Pages → Build and deployment → Source → GitHub Actions.
3. Actions → Validate and publish website → Run workflow → master.
El workflow valida el sitio y publica únicamente dist/ tras pasar las pruebas. Los siguientes pushes a master despliegan automáticamente. No seleccionar Deploy from a branch si se desea la tarjeta social generada y analíticas opcionales.
URL prevista: https://davidgm45.github.io/WebsitePersonal/
Enlaces: https://davidgm45.github.io/WebsitePersonal/links.html

## Build y pruebas
`python -m pip install "Pillow>=11,<13" "playwright>=1.50,<2"`
`python -m playwright install chromium`
`python scripts/build_site.py`
`python scripts/verify_site.py`
El build usa fuentes DejaVu Sans en /usr/share/fonts/truetype/dejavu (preinstaladas o instaladas en CI de Ubuntu). La web publicada no requiere Python.
La tarjeta social JPEG (1200 × 630) se genera desde el retrato del repo y se aplica a Open Graph y Twitter Cards en dist/. El HTML fuente usa el retrato como fallback.
Las pruebas comprueban rutas, anclas, imágenes, datos estructurados, menú móvil, tabs, tema, galerías y enlaces. No prueban reproducción de YouTube ni acceso público a LinkedIn; los servicios externos se bloquean durante las pruebas.
## SEO
Canonical, descripción, JSON-LD, sitemap, metadatos sociales. En Search Console crear una propiedad de prefijo de URL para https://davidgm45.github.io/WebsitePersonal/ y enviar sitemap.xml. El robots.txt de este proyecto no controla el dominio github.io completo (solo el propietario del sitio raíz puede publicar robots.txt en la raíz del host).
## Analíticas opcionales
No se activa tracking por defecto. Crear una cuenta/sitio en https://www.goatcounter.com/ y agregar la variable de repositorio GOATCOUNTER_CODE (Settings → Secrets and variables → Actions → Variables). Debe contener solo el subdominio asignado. Volver a ejecutar el workflow en master. El build incorpora medición de visitas y clics en redes y actualiza el aviso de privacidad. No se requieren claves en el frontend.
## Antes de anunciar
Verificar despliegue exitoso, reproducción del video, perfil público LinkedIn, visual móvil en dispositivos reales, vista previa de compartir y fotos autorizadas. La política de privacidad es informativa y debe revisarse antes de habilitar analíticas.
