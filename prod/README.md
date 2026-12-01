# Capa de producción

El sitio (`index.html`, `es/`, `en/`, `assets/`, `app/layout.js`, `app/not-found.js`, `next.config.mjs`,
`package.json`, `scripts/`) se sincroniza desde el artefacto «Website Boss» y se sobrescribe en cada sincronización.
Todo lo necesario para producción vive fuera de esos archivos y se aplica al compilar:

| Archivo | Qué hace |
| --- | --- |
| `prod/build.mjs` | Se ejecuta después de `scripts/copy-site.mjs` y prepara `public/`: SEO (canonical, `hreflang`, Open Graph/Twitter con imagen, JSON-LD), `sitemap.xml`, `robots.txt`, quita «Web: » del título de la portada, corrige rutas relativas rotas y retira páginas internas (guía de estilo). Carga `prod.css` y `prod.js` en todas las páginas. |
| `prod/static/prod.js` | Aviso de cookies + Google Analytics 4 (Consent Mode v2: GA solo se carga si la persona acepta) y envío real de los formularios a `/api/contact`. |
| `prod/static/prod.css` | Estilos del aviso de cookies y de los formularios, y las correcciones de diseño y móvil. |
| `prod/static/og-*.jpg` | Imágenes para compartir en redes (1200×630). |
| `app/api/contact/route.js` | Envía los formularios por Resend: aviso al equipo y confirmación a la persona en su idioma. |
| `vercel.json` | Comando de compilación con la capa de producción, cabeceras de seguridad y redirecciones. |
| `prod/overrides/` | Archivos que sustituyen al del artefacto en la misma ruta de `public/` al compilar (p. ej. `assets/brand/case-pinchjobs.jpg`, la foto nueva de Pinch Jobs). Cuando el artefacto tenga la versión nueva, se puede borrar de aquí. |
| `proxy.js` | URLs limpias: sirve `/es/compania` desde `compania.html`, `/en` desde `en/index.html`, y redirige (308) cualquier `*.html` a su URL limpia. |

`vercel.json` es lo que garantiza que la capa se aplique en Vercel: aunque una sincronización sobrescriba
`package.json`, el comando de compilación de `vercel.json` sigue ejecutando `prod/build.mjs`.

## Artículos del blog

Cada archivo `prod/posts/*.mjs` es un artículo (uno por idioma: `retorno-inversion-ia.es.mjs` y
`ai-investment-return.en.mjs`). Al compilar, `prod/build.mjs` monta la página sobre un post existente del
artefacto (`template`), así que el header, el footer y los estilos son los del artefacto, y sustituye título,
metadatos, portada, índice, cuerpo, relacionados y llamada final. Si el artefacto cambia la estructura de sus
posts y alguna pieza no se encuentra, la compilación se detiene con un mensaje en vez de publicar algo roto.
También añade la tarjeta del artículo la primera en el blog y en el carrusel de la portada.

Para publicar otro: copia un `.mjs`, cambia el contenido y la ruta (`file`, `alt`), y pon sus imágenes en
`prod/overrides/assets/blog/` (portada 1600×760, miniatura 1600×1000 y, opcional, imagen para compartir
1200×630). `prod/posts/cover-roi.html` es la fuente de las imágenes de este artículo.

## URLs limpias

Las páginas se publican sin `.html` (`/es/compania`, `/en/casos/caso-4`, `/en`). `prod/build.mjs` reescribe a esas URLs
todos los enlaces internos (incluidos los del menú móvil que el artefacto guarda en `window.BOSS`), el canonical, el
`hreflang` y el sitemap, y `proxy.js` las sirve. Las direcciones antiguas con `.html` redirigen con 308, así que los
enlaces ya compartidos siguen funcionando.

`next.config.mjs` (del artefacto) redirige `/en` a `/en/index.html`. Como las redirecciones de `next.config` se
ejecutan antes que `proxy.js`, esa regla haría un bucle con las URLs limpias: `prod/build.mjs` la retira en cada
compilación (la sincronización la vuelve a traer). Lo ideal es quitarla también en el artefacto.

## Variables de entorno (Vercel → Project → Settings → Environment Variables)

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `RESEND_API_KEY` | sí | Clave de API de Resend con permiso de envío para `boss.technology`. |
| `CONTACT_FROM` | no | Remitente en el dominio verificado en Resend. Por defecto `Boss.Technology <web@boss.technology>`. |
| `CONTACT_TO` | no | Bandeja del equipo (varias separadas por coma). Por defecto `admin@boss.technology`. |
| `CONTACT_TO_CAREERS` | no | Bandeja para el formulario de reclutamiento. Por defecto, la de `CONTACT_TO`. |
| `GA_MEASUREMENT_ID` | no | ID de medición de GA4 (`G-XXXXXXX`). Sin ella no hay analítica ni aviso de cookies. Se lee al compilar: tras cambiarla hay que volver a desplegar. |
| `SITE_URL` | no | Dominio público. Por defecto `https://boss.technology`. |

## Local

```bash
npm install
npm run dev     # copia el sitio, aplica la capa de producción y arranca en http://localhost:3000
npm run build
```

Si una sincronización sobrescribe `package.json`, `npm run dev` deja de aplicar la capa en local. En ese caso, ejecuta
`node prod/build.mjs` después de `npm run copy-site`, o vuelve a añadirlo en los scripts `predev` y `prebuild`.

## Al cambiar el contenido en el artefacto

- Las correcciones de `prod.css` apuntan a clases concretas del sitio. Si el artefacto cambia esas partes, revisa
  que sigan aplicando (cada regla lleva un comentario con el motivo).
- Lo que debería corregirse en origen, para no depender de esta capa, está anotado como «corregir en el artefacto»
  en `prod.css` y en `politica-privacidad-propuesta.md`.
