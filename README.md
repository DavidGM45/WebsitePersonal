# WebsitePersonal — v0.3
Sitio estático HTML, CSS y JS. Abre index.html o links.html. Para servidor local: python -m http.server 8000.
## Identidad
Hero editorial con retrato, proyectos destacados en cuadrícula (Environment y Oblivraeth), galerías desplegables, AppCoffee próximamente, experiencia con pestañas horizontales, laboratorio de ingeniería, video de YouTube y archivo personal.
## Recursos visuales
Los 14 archivos WebP ya están versionados en assets/images/. Se cargan directamente mediante src en HTML, con carga diferida nativa para imágenes fuera de la vista y marcadores de respaldo si falla un archivo. El retrato principal y el avatar usan carga inmediata. No es necesario volver a extraer el ZIP. El video usa la miniatura de YouTube y enlaza al video original. No requiere descargar el video.
No publicar la captura original de finanzas porque contiene saldos y compromisos personales. No publicar el CV original. Las fotografías se optimizaron y se seleccionaron para evitar duplicados.
## Enlaces
GitHub, LinkedIn, Instagram, TikTok y YouTube. Los últimos tres corresponden a las URLs proporcionadas por David. Confirmar LinkedIn antes de publicar.
## Despliegue
Después de revisar el sitio con las imágenes, integrar el PR #1 a master y configurar GitHub Pages (master / root).

## v0.3.2 — Video, iconografía y movimiento
El video utiliza un iframe oficial de YouTube (modo de privacidad mejorada) y un enlace alternativo. Para probar la reproducción, usar Live Server o python -m http.server 8000 y abrir http://localhost:8000; file:// puede impedir que YouTube reciba la referencia de origen. YouTube controla la disponibilidad del video y los permisos de inserción.
Iconos SVG monocromáticos incluidos directamente en HTML; animaciones CSS e IntersectionObserver con prefers-reduced-motion. El nuevo retrato debe reemplazar assets/images/profile.webp con el archivo proporcionado de 1536 × 2048, sin reescalar. No cambiar el nombre.

## v0.3.3 — Motion & VFX
Revelado lateral por sección, scrollbar nativo menta (apariencia según navegador), brillo sutil en acentos y tarjetas, sin cambios al encabezado. Se sustituye el segundo setup por Inters: colocar el archivo optimizado inters.webp en assets/images/ y subirlo a la rama. El enlace de la tarjeta lleva a la sección del vlog de ITESO existente. No se añadió otro video sin archivo o URL específicos.

## v0.3.4 — Interaction polish
Scroll reveal waits until elements reach 88% of viewport height (scroll/resize rAF, no IntersectionObserver race); left/right translation is independent from card hover. One-shot typing for David García. Grey-blue raised card surfaces replace image zoom and colored hover borders. Expanded contact copy. All LinkedIn anchors use the exact profile path from the supplied CV; unauthenticated public access is controlled by LinkedIn and was not independently confirmed. CSS and JS references cache-busted to v034.

## v0.3.5 — Fine motion
Portrait cropped to a square via CSS, centered footer, 300 ms lift transitions, text-only link hover and one-shot CSS typing (individual characters, independent of JS). Reduced-motion preference still disables motion. Cache keys updated to v035.