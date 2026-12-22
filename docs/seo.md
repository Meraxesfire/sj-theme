# SEO — sjproline.com v1

## Principios

- SEO técnico limpio y contenido útil; sin trucos ni páginas puerta.
- Yoast SEO gestiona títulos, descripciones, canonical, Open Graph y schema.
- El tema no imprime metadatos duplicados.
- Las URLs de los 93 posts se conservan.
- Las páginas de cliente y portfolio desaparecen; su autoridad se concentra en `/proyectos/` con 301.

## GEO (Generative Engine Optimization)

- GEO complementa el SEO: busca que asistentes de IA entiendan y citen a SJProline con hechos verificables.
- Checklist y tareas en `docs/geo.md`.
- Reglas: no inventar datos; contenido citable en HTML; schema propio solo cuando falte y sin duplicar el de Yoast; copy comercial/marca se valida con el usuario.

## Local frente a producción

La estrategia es deliberadamente distinta en cada entorno:

| Entorno | `robots.txt` | Meta robots | Indexación |
|---|---|---|---|
| Local / staging | `Disallow: /` | `noindex, nofollow` | Bloqueada |
| Producción | Público permitido | Sin `noindex` | Permitida |

- `inc/seo/robots.php` detecta `WP_ENVIRONMENT_TYPE` y el host. Si no es
  producción, devuelve `Disallow: /` y añade `noindex, nofollow`.
- El SEO bajo de Lighthouse en local es esperado y no se corrige eliminando esa
  protección. `npm run lighthouse` lo deja como aviso;
  `npm run lighthouse:prod` exige ≥95 contra el dominio real.
- En producción, comprobar que `WP_ENVIRONMENT_TYPE=production` (o que la
  constante no existe) y que **Ajustes → Lectura → Visibilidad en motores de
  búsqueda** está desmarcado. Un volcado de la base local puede arrastrar
  `blog_public=0` y dejar todo el sitio fuera de Google.
- Revisar que `home` y `siteurl` apuntan a `https://www.sjproline.com`, sin
  `localhost` ni `http://`.
- Verificar `robots.txt`, `sitemap_index.xml` y el HTML publicado después de
  cada despliegue.

## Integración con Yoast

- Yoast es la única fuente de `<title>`, meta description, canonical, Open
  Graph, Twitter Card, schema y sitemap.
- El tema declara `title-tag` y no imprime metadatos SEO propios.
- No duplicar `Organization`/`WebSite`: usar el schema de Yoast. Si hace falta
  un schema adicional, ampliar el de Yoast, no añadir otro bloque.
- Configurar títulos y descripciones por página según la tabla de este
  documento; imagen OG global 1200 × 630.
- En local, Yoast puede estar activo, pero el filtro del tema mantiene el
  `noindex`. En producción, revisar que no se hereda el `noindex` local.
- Validar el HTML final: un `<title>`, un canonical absoluto, una meta
  description y un `robots` sin `noindex`.

### Página de entradas `/blog/`

- Es una página pública con slug `blog`, asignada como `page_for_posts`; no
  eliminarla ni cambiar su slug. En local es la página ID `16`.
- Título SEO: `Blog — SJProline`. Meta description: `Ideas, criterio y oficio
  sobre marketing digital, diseño y tecnología.` Frase clave: `blog de marketing
  digital`. Se configuran en Yoast, no en el tema.
- El canonical debe ser `/blog/`; Yoast lo genera automáticamente si no se
  fuerza un canonical manual.
- En local el tema añade `noindex,nofollow` (`inc/seo/robots.php:31`); en
  producción debe desaparecer. Confirmar `WP_ENVIRONMENT_TYPE=production` y
  `blog_public=1`.
- Yoast excluye la página asignada como `page_for_posts` del sitemap de páginas
  por diseño; las entradas y categorías sí se incluyen. `/blog/` se indexa por
  sus enlaces internos y su canonical. Si se decide incluirla explícitamente en
  el sitemap, hacerlo con desarrollo y validar que no genera duplicados.

## Mapa de palabras clave

| Página | Keyword principal | Secundarias |
|---|---|---|
| `/` | agencia de marketing digital | diseño web, branding, marketing digital |
| `/nosotros/` | agencia de marketing digital España | equipo, criterio, proceso |
| `/servicios/` | servicios de marketing digital | SEO, SEM, social media, diseño web, branding |
| `/proyectos/` | proyectos de marketing digital | casos de éxito, portfolio |
| `/blog/` | blog de marketing digital | marketing, diseño, tecnología |
| `/contacto/` | contacto agencia marketing digital | hablar con SJProline |
| `/presupuesto/` | presupuesto marketing digital | solicitar presupuesto |

## Títulos y descripciones propuestos

| Página | Título | Descripción |
|---|---|---|
| Home | SJProline — Agencia de marketing digital, branding y diseño web | Traza la línea. Estrategia, diseño y tecnología para marcas que quieren crecer con criterio. |
| Nosotros | Nosotros — SJProline | Quiénes somos, cómo trabajamos y por qué hacemos lo que hacemos. |
| Servicios | Servicios de marketing digital, branding y diseño web — SJProline | Marketing digital, branding, social media, creatividad, SEO, SEM, diseño web y consultoría. |
| Proyectos | Proyectos — SJProline | Casos reales de marcas que han trazado su línea con nosotros. |
| Blog | Blog — SJProline | Ideas, criterio y oficio sobre marketing digital, diseño y tecnología. |
| Contacto | Contacto — SJProline | Cuéntanos qué tienes en mente y te responderemos. |
| Presupuesto | Pide presupuesto — SJProline | Cuéntanos tu proyecto y te preparamos una propuesta a medida. |

- No inventar plazos de respuesta, cifras ni testimonios.
- Cada página tiene una sola `h1`.
- Las descripciones se ajustan a 140–160 caracteres.

## Estructura de URLs

- `/`
- `/nosotros/`
- `/servicios/`
- `/proyectos/`
- `/blog/`
- `/contacto/`
- `/presupuesto/`
- `/aviso-legal/`
- `/politica-de-privacidad/`
- `/politica-de-cookies/`
- `/YYYY/MM/DD/slug/` para entradas.
- `/category/{slug}/` para categorías.
- `/search/` para búsqueda.

- `/inicio/` → `/` (301).
- `/portfolio/`, `/portfolio-marketing-digital/`, `/portfolio-proyectos-web/` → `/proyectos/` (301).
- 16 fichas de cliente → `/proyectos/` (301).
- `/tag/*` y `/author/*` → `/blog/` (301).
- No se crean URLs públicas para `proyecto`.

## Redirecciones 301

Las 16 fichas de cliente:

1. `/bicicletas-aljarafe/`
2. `/bmfcompetition/`
3. `/boutiquemac/`
4. `/fraymeliton-2/`
5. `/grupo-lima-sorda/`
6. `/helvetia-chile/`
7. `/lawine/`
8. `/lunaria-solutions/`
9. `/maramesa/`
10. `/mercedes-henares/`
11. `/mobilex/`
12. `/origensf/`
13. `/pena-betica/`
14. `/preparojusticia/`
15. `/the-bob-cut-lady-2/`
16. `/vb-carnicas/`

Las 3 páginas portfolio:

17. `/portfolio/`
18. `/portfolio-marketing-digital/`
19. `/portfolio-proyectos-web/`

Las 19 rutas de cliente/portfolio → `/proyectos/` con 301. Las reglas adicionales de `tag` y `author` → `/blog/` se listan abajo. El CSV está en `docs/redirects.csv`.

Reglas adicionales:

- `/inicio/` → `/` 301.
- `/tag/*` → `/blog/` 301.
- `/author/*` → `/blog/` 301.
- `http://` → `https://` y `sjproline.com` → `www.sjproline.com` a nivel de servidor.

## Implementación de redirecciones

- Mapa en `inc/seo/redirects.php` con `template_redirect`.
- Comparar la ruta de `$_SERVER['REQUEST_URI']` sin query string, con barra final inicial y normalizada a `/blog/` para `tag` y `author`.
- Devolver `wp_safe_redirect( home_url( '/proyectos/' ), 301 )` para las 19 rutas de cliente/portfolio y `wp_safe_redirect( home_url( '/blog/' ), 301 )` para `tag` y `author`.
- No redirigir si el destino es la misma URL.
- No redirigir peticiones a `wp-admin`, `wp-json`, `wp-login.php` ni assets.
- Añadir pruebas unitarias del mapa.
- Si se usa un plugin de redirecciones, mantener el CSV como fuente de verdad.

## Robots.txt

Objetivo:

```
User-agent: *
Disallow: /wp-admin/
Allow: /wp-admin/admin-ajax.php
Disallow: /wp-login.php
Disallow: /search/
Disallow: /?s=
Allow: /wp-content/uploads/
Sitemap: https://www.sjproline.com/sitemap_index.xml
```

- Eliminar el `robots.txt` actual que bloquea todo salvo Googlebot, Bingbot y msnbot con `Crawl-delay: 300`.
- No bloquear CSS, JS ni imágenes.
- Si Yoast gestiona `robots.txt`, revisar que el archivo físico no lo sobrescriba.
- El tema solo fuerza `User-agent: * / Disallow: /` y `noindex,nofollow` en entorno local (`inc/seo/robots.php`); en producción debe aplicarse el bloque objetivo anterior vía WordPress/Yoast.
- Verificar en producción con `https://www.sjproline.com/robots.txt`.

## Sitemap

- `sitemap_index.xml` de Yoast.
- Incluye páginas, posts y categorías.
- Excluye medios y proyectos privados.
- Enviar a GSC después del lanzamiento.
- Revisar que no incluya URLs redirigidas ni 404.

## Canonical y Open Graph

- Canonical absoluto en todas las páginas.
- Open Graph con imagen 1200 × 630.
- Twitter Card `summary_large_image`.
- Título y descripción de OG alineados con el SEO.
- Sin duplicados del tema.

## Schema

- `Organization`: nombre, URL, logo, email, `sameAs` de perfiles reales.
- `WebSite`: nombre, URL y `SearchAction` si la búsqueda es pública.
- `BreadcrumbList` vía Yoast.
- `BlogPosting`/`Article` vía Yoast en entradas.
- Sin schema de `proyecto` porque no es público.
- No inventar direcciones, teléfonos ni valoraciones.

## Enlazado interno

- Home → servicios, proyectos, blog, contacto, presupuesto.
- Servicios → proyectos, contacto, presupuesto.
- Proyectos → servicios, presupuesto.
- Posts → servicios y proyectos relacionados; actualizar los enlaces antiguos a `/` y `/contacto/`.
- Footer → blog, servicios, contacto, legal.
- Evitar páginas huérfanas.
- Usar anchors descriptivos; no «click aquí».

## Contenido

- Blog desde 0 con entradas nuevas; no se migran los 93 posts antiguos ni sus 15 categorías.
- Sin etiquetas, autor ni comentarios.
- Plantilla de blog neutra hasta que el usuario decida el diseño editorial.
- Revisar títulos y descripciones de los posts más importantes.
- Corregir imágenes y enlaces `http://`.
- No crear contenido nuevo sin brief y aprobación.

## GSC y analítica

- El jefe del usuario tiene GSC; debe invitarlo como usuario (recomendado: Full user).
- Verificar propiedad de dominio o prefijo de URL.
- Enviar `sitemap_index.xml`.
- Revisar cobertura, mejoras y enlaces.
- GA4 no se instala en v1.
- Si se instala analítica más adelante, revisar cookies y consentimiento.

## Checklist de lanzamiento SEO

- [ ] Títulos y descripciones únicos.
- [ ] Una `h1` por página.
- [ ] Canonical correcto.
- [ ] `robots.txt` correcto.
- [ ] Sitemap enviado.
- [ ] 19 redirecciones 301 verificadas.
- [ ] Etiquetas y autor redirigidos.
- [ ] Sin enlaces rotos.
- [ ] Sin contenido mixto.
- [ ] Imágenes con `alt`.
- [ ] OG image correcta.
- [ ] Schema válido.
- [ ] GSC verificado.
- [ ] Backup y rollback documentados.
