# GOLD MASTERY · Landing page

Página de venta de **GOLD MASTERY**, la mentoría privada de trading en oro (XAU/USD) de Juanfe (Limitless Gold). El acceso se vende con un pago único de $1,477 USD a través de Whop.

## Qué hay en este repositorio

| Archivo | Qué es |
| --- | --- |
| `index.html` | La página completa: HTML, estilos (Tailwind) y JavaScript en un solo archivo. |
| `README.md` | Este documento. |

No hace falta instalar nada: basta con abrir `index.html` en el navegador para verla.

## Tecnología

- **HTML** en un único archivo, en español.
- **Tailwind CSS** cargado desde CDN (`cdn.tailwindcss.com`), con la paleta de colores definida en `tailwind.config` dentro del `<head>`.
- **Tipografías** de Google Fonts: Cormorant Garamond (títulos) y Plus Jakarta Sans (texto).
- **JavaScript** propio para el carrusel de reseñas, las preguntas frecuentes desplegables y el vídeo principal (YouTube, Vimeo o MP4).

## Dónde se cambian los enlaces, el vídeo y la foto

Todo está en el bloque `MENTORIA_CONFIG`, cerca del principio del `<body>` en `index.html`:

```js
const MENTORIA_CONFIG = {
  whopCheckoutUrl: "https://whop.com/",   // Enlace de pago en Whop
  whopReviewsUrl: "https://whop.com/",    // Enlace a las reseñas en Whop
  instagramUrl: "https://instagram.com/", // Instagram
  heroVideoUrl: "",                       // YouTube, Vimeo o archivo .mp4
  mentorPhotoUrl: "https://placehold.co/..." // Foto de Juanfe
};
```

Al cargar la página, estos valores se aplican solos a todos los botones y enlaces marcados con `data-whop-link`, `data-whop-reviews-link` y `data-ig-link`.

Las reseñas del carrusel están en la lista `whopReviews`, al final de `index.html`.

## Secciones de la página

1. Hero con el vídeo de ejemplo
2. El otro lado de tu operativa
3. Una mentoría, cinco pilares (`#contenido`)
4. Haz los números (comparativa de precio)
5. El mentor (`#mentor`)
6. Reseñas de Whop (`#resenas`)
7. ¿Es para ti?
8. Oferta y botón de pago (`#inscripcion`)
9. Preguntas frecuentes (`#faq`)
10. Cierre y aviso legal

## Pendiente

- [ ] Poner los enlaces reales de Whop e Instagram, el vídeo y la foto de Juanfe.
- [ ] Sustituir las reseñas de ejemplo por reseñas reales.
- [ ] Unificar lo que incluye la oferta en todas las secciones.
- [ ] Preparar para producción: Tailwind compilado, favicon, vista previa para redes, analítica y páginas legales.
- [ ] Publicar en GitHub Pages con el dominio definitivo.
