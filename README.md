# GOLD MASTERY · Landing page

Página de venta de **GOLD MASTERY**, la mentoría privada de trading en oro (XAU/USD) de Juan Felipe (Limitless Gold). El acceso se vende con un pago único de $1,477 USD a través de Whop.

## Qué hay en este repositorio

| Archivo | Qué es |
| --- | --- |
| `index.html` | La página completa: HTML, estilos (Tailwind) y JavaScript en un solo archivo. |
| `acceso-gratis/index.html` | Página de registro del lanzamiento para el grupo (ver abajo). |
| `placas/index.html` | Muro 3D con las placas de los inscritos, solo primeros nombres, para grabar pantalla. No aparece en Google. |
| `scripts/registro-lanzamiento.gs` | Código que se pega en Google Apps Script para guardar los registros en una hoja. |
| `data/reviews.json` | Reseñas reales de Whop que muestra la página. Se actualiza solo cada día. |
| `scripts/fetch-reviews.mjs` | Script que descarga las reseñas de Whop. |
| `.github/workflows/reviews.yml` | Tarea diaria de GitHub que ejecuta el script y guarda los cambios. |
| `README.md` | Este documento. |

No hace falta instalar nada: basta con abrir `index.html` en el navegador para verla.

## Tecnología

- **HTML** en un único archivo, en español.
- **Tailwind CSS** compilado en `assets/styles.css` (ya no se carga desde el CDN, que algunos navegadores o extensiones bloquean). La paleta (crema, bronce y espresso) está en variables CSS al principio del `<style>` de `index.html`: `:root` para las secciones claras y `.theme-dark` para las oscuras. `tailwind.config.js` las conecta con las clases `onyx`, `gold` e `ivory`. Los estilos propios (botón dorado, marcos con borde dorado, animaciones) están en el bloque `<style>` de `index.html`.
- **Si cambias clases de Tailwind** en `index.html` o la paleta, regenera el CSS: `npm install` (una vez) y luego `npm run build:css`. Sube también `assets/styles.css` y sube el número de `styles.css?v=` en `index.html` para que los navegadores no usen la versión vieja.
- **Tipografías** de Google Fonts: Cinzel y Montserrat para el nombre de la marca (como en el logo), Cormorant Garamond para los títulos y Plus Jakarta Sans para el texto.
- **Logo y iconos** en `assets/`: `logo-emblema.png` (para fondos oscuros), `logo-emblema-claro.png` (para fondos claros), `favicon.png`, `apple-touch-icon.png` y `og-image.jpg` (vista previa al compartir el enlace).
- **JavaScript** propio para el carrusel de reseñas, las preguntas frecuentes desplegables y el vídeo principal (YouTube, Vimeo o MP4).

## Dónde se cambian los enlaces, el vídeo y la foto

Todo está en el bloque `MENTORIA_CONFIG`, cerca del principio del `<body>` en `index.html`:

```js
const MENTORIA_CONFIG = {
  whopCheckoutUrl: "https://whop.com/",   // Enlace de pago en Whop
  whopReviewsUrl: "https://whop.com/",    // Enlace a las reseñas en Whop
  instagramUrl: "https://instagram.com/", // Instagram
  heroVideoUrl: "https://youtu.be/M63oepb3Xs0", // YouTube, Vimeo o archivo .mp4
  mentorPhotoUrl: "assets/juan-felipe.jpg" // Foto de Juan Felipe (vertical, 4:5)
};
```

Mientras `heroVideoUrl` o `mentorPhotoUrl` estén vacíos, la página muestra un marcador elegante en su lugar; al rellenarlos aparece el vídeo o la foto.

Al cargar la página, estos valores se aplican solos a todos los botones y enlaces marcados con `data-whop-link`, `data-whop-reviews-link` y `data-ig-link`.

## Reseñas de Whop

Las reseñas, la nota media y el número de reseñas salen de las reseñas reales de la comunidad Limitless Gold en Whop ([producto](https://whop.com/limitlessgold/products/cghlimitless/)). Se presentan como reseñas de miembros de Limitless Gold, no de la mentoría.

- Cada día a las 6:00 (hora de Colombia), la tarea **Actualizar reseñas de Whop** descarga las reseñas y, si cambiaron, actualiza `data/reviews.json`.
- Se puede lanzar a mano en GitHub: pestaña **Actions** → *Actualizar reseñas de Whop* → **Run workflow**.
- Si Whop pide clave, se crea una API key en Whop y se guarda en GitHub como secreto `WHOP_API_KEY` (Settings → Secrets and variables → Actions). La clave nunca llega al navegador.
- Si el archivo no se puede cargar (por ejemplo, al abrir `index.html` sin servidor), la página muestra unas reseñas de respaldo que están en `index.html`.

## Página de registro del lanzamiento

`acceso-gratis/index.html` se publica en **limitlessgoldmastery.com/acceso-gratis/**. `lanzamiento/index.html` solo lleva a esa dirección a quien tenga el enlace anterior. Es de la comunidad **Limitless Gold**, independiente de la página de venta de Gold Mastery, y no aparece en Google. Cada persona escribe su nombre y lo ve grabado en un lingote en 3D; después deja WhatsApp, correo y autorización, y responde cinco preguntas cortas.

- `lingote.min.js` dibuja el lingote en 3D. Se genera con `npm run build:lingote` a partir de `src/lingote.js` y trae solo la parte necesaria de three.js 0.170.0 (licencia MIT).
- `lingote.webp` es la foto que se ve mientras llega el 3D, o siempre si el celular no puede con él, y `vista.jpg` la imagen al compartir el enlace.
- `logo-cabecera.webp` y `logo-grabado.webp` son copias livianas del logo de Limitless Gold, para la cabecera y para el grabado. El original es `src/logo-lanzamiento.webp`. `icono.png` es el de la pestaña.
- `historial/` tiene las páginas del PDF «Historial de trading» como imágenes, porque los celulares no muestran un PDF incrustado. Se ven al final de la pantalla del video, debajo de los testimonios; el botón flotante «Ver historial» baja hasta ahí. Para actualizarlo hay que exportar de nuevo las páginas y revisar las cifras del texto.
- `resenas/mini/` (560 px de ancho) e `historial/mini/` (800 px) tienen copias livianas con el mismo nombre: son las que se ven en la página, y la grande se abre al tocarlas. Si falta la liviana, se usa la grande.
- La tipografía es Geist (licencia SIL OFL 1.1), guardada en `geist.woff2` y `geist-ext.woff2`.
- La página no deja seleccionar ni copiar textos, ni guardar imágenes con el menú; los campos del formulario sí funcionan normal. Eso frena la copia común, no las capturas de pantalla, y las imágenes siguen siendo públicas en este repositorio.

En `LANZAMIENTO_CONFIG`, dentro del archivo:

- `registroUrl`: dirección de Google Apps Script donde se guardan los registros. Los pasos están al principio de `scripts/registro-lanzamiento.gs`. Mientras esté vacía, la página muestra un aviso de vista previa y **no guarda nada**.
- `videoUrl`: video de Juanfe, alojado en Panda Video. Se ve en la pantalla final, después de las preguntas, y solo se carga al llegar ahí. Para cambiarlo, pega el enlace de inserción del nuevo.
- `testimonios`: videos (`url`, `portada`, `nombre`, `vertical`) y capturas (`[archivo, ancho, alto]`, en `resenas/`) separadas en `mensajes` y `resultados`, que se ven al bajar en la pantalla del video. Mientras las listas estén vacías, la sección no aparece. El repositorio es público: antes de subir una captura, tapa teléfonos, apellidos, fotos de perfil y números de cuenta, y publica solo lo que la persona autorizó.

Los registros viven solo en la hoja privada de Google. Este repositorio es público: **nunca subas aquí datos de personas**.

## Secciones de la página

1. Hero con el vídeo de ejemplo
2. El otro lado de tu operativa
3. Una mentoría, cuatro pilares (`#contenido`)
4. Haz los números (comparativa de precio)
5. El mentor (`#mentor`)
6. Reseñas de Whop (`#resenas`)
7. ¿Es para ti?
8. Oferta y botón de pago (`#inscripcion`)
9. Preguntas frecuentes (`#faq`)
10. Cierre y aviso legal

## Pendiente

- [x] Poner el enlace de pago de Whop.
- [x] Poner la foto de Juan Felipe.
- [x] Poner el vídeo del hero.
- [ ] Poner Instagram.
- [x] Sustituir las reseñas de ejemplo por reseñas reales de Whop.
- [x] Unificar lo que incluye la oferta en todas las secciones.
- [ ] Preparar para producción: favicon, vista previa para redes, analítica y páginas legales.
- [x] Publicar en GitHub Pages con el dominio definitivo: **limitlessgoldmastery.com** (archivo `CNAME`; DNS en Namecheap con 4 registros A a GitHub y `www` como CNAME a `goldmastery.github.io`).
