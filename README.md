# PARES — Sitio web

Sitio web estático en HTML, CSS y JavaScript, listo para publicar en **GitHub Pages** (no requiere compilación ni Node.js).

## Contenido

- `index.html` — Página principal (Inicio)
- `servicios.html` — Servicios (Fortalecimiento de capacidades, Comunicación visual, Experiencias creativas)
- `portafolio.html` — Portafolio organizado por servicio
- `proceso.html` — Nuestro proceso
- `styles.css` — Estilos y paleta cromática
- `script.js` — Menú móvil, filtros, lightbox, carrusel de logos y animaciones
- `assets/` — Fuentes tipográficas e imágenes del sitio
- `.nojekyll` — Evita que GitHub Pages ignore archivos o carpetas con guion bajo

## Cómo subirlo a GitHub y publicarlo (sin instalar nada)

1. Entra en [github.com](https://github.com) e inicia sesión.
2. Crea un repositorio nuevo: botón **New** (o **New repository**). Ponle un nombre, por ejemplo `pares-web`. Déjalo en **Public**.
3. En la página del repositorio, haz clic en **uploading an existing file** (o **Add file → Upload files**).
4. Abre la carpeta `PAGINA WEB FINAL`, selecciona **todos los archivos y carpetas de su interior** (`index.html`, las demás páginas, `styles.css`, `script.js` y la carpeta `assets`) y arrástralos a la ventana de GitHub.
   - Importante: arrastra el **contenido** de la carpeta, no la carpeta `PAGINA WEB FINAL` por fuera, para que `index.html` quede en la raíz del repositorio.
5. Haz clic en **Commit changes**.
6. Activa GitHub Pages:
   - Ve a **Settings → Pages**.
   - En **Branch**, selecciona `main` y carpeta `/ (root)`.
   - Haz clic en **Save**.
7. En 1–3 minutos tu web estará publicada en una dirección como:
   `https://TU-USUARIO.github.io/pares-web/`

## Seguridad y entornos

Este sitio es **100% estático** (no tiene servidor ni base de datos), así que todas las medidas de seguridad se aplican del lado del navegador y de GitHub:

- **Entornos (`config.js`):** detecta automáticamente `development` (localhost / 127.0.0.1 / archivo local) o `production` (GitHub Pages) y aplica los datos públicos de contacto (correo y WhatsApp) según el entorno. No contiene secretos.
- **`.env.example` + `.gitignore`:** el `.gitignore` bloquea `.env`, `.env.*`, llaves privadas, `node_modules/`, `.DS_Store`, etc. (solo permite `.env.example` como plantilla). En un sitio estático los `.env` **no** se usan en el navegador: nunca pongas contraseñas, tokens ni claves privadas en archivos del sitio, porque todo lo publicado es visible públicamente.
- **Content Security Policy (CSP):** cada página incluye una política que solo permite recursos del propio sitio (`'self'`): scripts, estilos, fuentes e imágenes propios, bloqueando scripts externos o inyectados.
- **Enlaces externos:** todos los enlaces con `target="_blank"` llevan `rel="noopener noreferrer"` y `Referrer-Policy: strict-origin-when-cross-origin`.
- **HTTPS:** GitHub Pages sirve el sitio por HTTPS; en **Settings → Pages** deja activado **Enforce HTTPS**.
- **Formularios:** el sitio no tiene formularios ni backend, por lo que no hay envíos de datos a servidores propios; los contactos se hacen por `mailto:` y WhatsApp.

Ninguna página web es "inhackeable", pero al no existir servidor, base de datos ni secretos en el código, la superficie de ataque es mínima; estas capas (CSP, HTTPS, sin secretos, `.gitignore`) son las protecciones adecuadas para un sitio estático.

## Notas antes de publicar

- **Correo de contacto:** los botones de correo usan `ec.pares@gmail.com`. Si deseas otro correo, búscalo en los archivos `.html` y reemplázalo.
- **WhatsApp:** configurado en `+593 99 432 9876` (`https://wa.me/593994329876`).
- **Redes sociales:** los íconos apuntan a las páginas principales de Facebook, Instagram, LinkedIn y YouTube. Reemplaza sus `href` por las URLs oficiales de PARES cuando las tengas.
