# Migración del blog — de la web actual a sjproline.com

> Decisión del usuario (27/11/2026): este plan queda como referencia histórica y no se ejecuta. El blog se crea desde 0, sin recuperar los 93 posts antiguos.

## Objetivo histórico

Conservar los 93 posts, sus imágenes, las 15 categorías, el autor y los metadatos SEO de Yoast. No se migran las 27 páginas ni las fichas de cliente. La web nueva se construye desde cero y solo hereda el blog.

> Decisión del usuario (23/11/2026): no se usa ningún plugin de migración. Producción se monta a mano: base de datos exportada/importada con phpMyAdmin y archivos subidos por FTP/FileZilla, incluyendo todo `wp-content/themes/sj-theme/` y `wp-content/uploads/`. Yoast y WP Mail SMTP siguen siendo plugins obligatorios.

## Qué se conserva

- 93 entradas con su URL `/YYYY/MM/DD/slug/`.
- Imágenes destacadas y medios usados en los posts.
- 15 categorías.
- 1 autor.
- Metadatos Yoast: título SEO, meta description, canonical, Open Graph y schema.
- Contenido HTML de los posts.

## Qué no se conserva

- 27 páginas (16 fichas de cliente, 3 portfolio, 5 principales y 3 legales).
- Tema Astra, Elementor Pro y addons.
- Plugins de la web antigua (CF7, Cookie Law Info, etc.).
- Menús, widgets y ajustes de tema antiguos.
- Comentarios, etiquetas y archivos de autor.
- Datos de clientes en páginas públicas.

## Método manual (aplicable)

1. Descarga un backup completo de la web actual: archivos y base de datos SQL.
2. Exporta la SQL desde phpMyAdmin, sin comprimir, y anota el prefijo de tablas.
3. Crea la base de datos y el usuario en cdmon e importa la SQL desde phpMyAdmin.
4. Sube por FTP `wp-content/uploads/` completo desde la web actual. Los IDs de medios del tema dependen de esos archivos y de la base importada.
5. Sube por FTP la carpeta **completa** `wp-content/themes/sj-theme/`: `assets/`, `inc/`, `template-parts/`, `languages/`, `style.css`, `functions.php`, `theme.json` y todas las plantillas PHP. No subas solo los archivos cambiados.
6. Configura `wp-config.php` en producción con los datos de la base de cdmon. Es un archivo de WordPress, no del tema; no hace falta añadir ninguna constante para los medios.
7. Activa `sj-theme`, ajusta enlaces permanentes, menús, páginas, lectura, Yoast, SMTP, redirecciones y `blog_public=1` según `docs/deploy.md`.
8. Comprueba que las ocho imágenes/vídeo fijos cargan desde `/wp-content/uploads/` y que, si algún ID falta, el tema cae al respaldo de `assets/`.

## Método histórico con All-in-One WP Migration (referencia, no aplicable)

Este método conserva la base de datos completa (posts, medios, categorías, autor y metadatos Yoast) y después se limpia lo que no se necesita. Queda documentado como referencia, pero el usuario decidió hacer la migración a mano.

### Requisitos

- Backup completo de la web actual (archivos + base de datos) antes de empezar.
- Acceso al panel de la web actual.
- WordPress limpio en local o en un subdominio de staging.
- El tema `sj-theme` subido al nuevo WordPress.
- Espacio suficiente para el archivo `.wpress`.
- El plugin All-in-One WP Migration instalado en ambos sitios.

### Paso 1 — Backup de la web actual

1. Entra en el panel de la web actual.
2. Haz un backup completo con el hosting o con un plugin de backup.
3. Descarga una copia del backup a tu equipo.
4. Anota la versión de WordPress, el tema y los plugins activos.
5. No continúes sin backup verificado.

### Paso 2 — Exportar la web actual

1. Instala y activa **All-in-One WP Migration** en la web actual.
2. Ve a **All-in-One WP Migration → Export**.
3. Elige **Export To → File**.
4. Espera a que termine y descarga el archivo `.wpress`.
5. Guarda el archivo en un lugar seguro.
6. Anota el tamaño del archivo.

> El archivo incluye base de datos, medios, temas y plugins. No incluye `wp-config.php`.

### Paso 3 — Preparar el WordPress nuevo

1. Crea un WordPress limpio en local con Docker o en un subdominio de staging.
2. Instala y activa **All-in-One WP Migration**.
3. Sube el tema `sj-theme` a `wp-content/themes/sj-theme/` (aún no lo actives).
4. Comprueba que el nuevo WordPress tiene espacio y permisos de escritura.
5. Anota la URL del nuevo sitio.

### Paso 4 — Importar el clon

1. En el WordPress nuevo, ve a **All-in-One WP Migration → Import**.
2. Elige **Import From → File**.
3. Selecciona el archivo `.wpress`.
4. Confirma la importación. El plugin reemplaza la base de datos y los medios.
5. Espera a que termine sin cerrar la pestaña.
6. Inicia sesión con las credenciales de la web antigua (el usuario administrador se conserva).
7. Si el plugin pide actualizar URLs, acepta el reemplazo del dominio.

> Si el archivo supera el límite de subida del hosting, sube el `.wpress` por FTP a `wp-content/ai1wm-backups/` y usa la pestaña **Backups** para importarlo. También puedes usar **Import From → URL** o ampliar `upload_max_filesize` y `post_max_size` en cdmon.

### Paso 5 — Verificar la importación

Antes de limpiar, comprueba:

- [ ] El sitio nuevo carga.
- [ ] Hay 93 entradas.
- [ ] Hay 15 categorías.
- [ ] Hay 1 autor.
- [ ] Las imágenes de los posts cargan.
- [ ] Una muestra de 5 posts tiene título SEO y meta description de Yoast.
- [ ] Las URLs de los posts conservan `/YYYY/MM/DD/slug/`.
- [ ] El login funciona.

Si algo falla, restaura el WordPress nuevo y repite la importación. No limpies nada hasta que la verificación esté completa.

### Paso 6 — Activar el tema nuevo

1. Ve a **Apariencia → Temas**.
2. Activa `sj-theme`.
3. Revisa que no haya errores PHP.
4. Configura el logo, el favicon y los menús.
5. Crea las páginas nuevas: `inicio`, `nosotros`, `servicios`, `proyectos`, `blog`, `contacto`, `presupuesto`, `aviso-legal`, `politica-de-privacidad`, `politica-de-cookies`.
6. Asigna la página de posts a `blog`.
7. Configura los permalinks `/%year%/%monthnum%/%day%/%postname%/`.

### Paso 7 — Limpiar páginas y contenido

1. Borra las 27 páginas antiguas (incluidas las 16 fichas de cliente y las 3 portfolio).
2. Borra los menús antiguos y crea los nuevos.
3. Borra los widgets y bloques de sidebar antiguos.
4. Borra los comentarios existentes.
5. Borra las etiquetas o desactiva su taxonomía; las URLs `/tag/*` redirigen a `/blog/`.
6. Desactiva el archivo de autor; `/author/*` redirige a `/blog/`.
7. No borres los posts, las categorías, el autor ni los medios usados en posts.

### Paso 8 — Limpiar plugins y tema antiguos

1. Desactiva y borra Elementor, Elementor Pro y sus addons.
2. Borra Astra y cualquier tema antiguo que no sea `sj-theme`.
3. Borra Contact Form 7 y sus formularios.
4. Borra Cookie Law Info si no se instalan cookies de terceros.
5. Conserva Yoast SEO.
6. Instala WP Mail SMTP (o equivalente) y configúralo.
7. No instales page builders, ACF ni plugins de campos.
8. Revisa que no queden shortcodes de Elementor en los posts.

### Paso 9 — Corregir medios y enlaces

1. Instala **Better Search Replace** (o usa WP-CLI si está disponible).
2. Reemplaza:
   - `http://www.sjproline.com` → `https://www.sjproline.com`
   - `http://sjproline.com` → `https://www.sjproline.com`
3. Revisa `srcset`, `href`, `content` y campos serializados.
4. Comprueba 10 posts al azar: imágenes, enlaces internos y enlaces externos.
5. Revisa que no queden enlaces a fichas de cliente; si los hay, deben ir a `/proyectos/` o al enlace externo del cliente.
6. Revisa que no haya contenido mixto (`http://`).

### Paso 10 — Limpiar medios no usados

1. Haz un backup antes de borrar medios.
2. Usa un plugin de medios no utilizados o revisa la biblioteca manualmente.
3. Conserva las imágenes de los 93 posts, los logos, el favicon y las imágenes de proyectos.
4. Borra las imágenes de las páginas de cliente y portfolio que no se usen en posts.
5. Regenera miniaturas.
6. Verifica que ningún post se queda sin imagen.

### Paso 11 — SEO y redirecciones

1. Configura Yoast: títulos, descripciones, canonical, OG y schema.
2. Activa las 19 redirecciones 301 a `/proyectos/` (`docs/redirects.csv`).
3. Activa `/inicio/` → `/`, `/tag/*` → `/blog/` y `/author/*` → `/blog/`.
4. Configura `robots.txt` correcto.
5. Genera y revisa `sitemap_index.xml`.
6. Comprueba que no hay URLs de la web antigua en el sitemap.
7. Envía el sitemap a GSC.

### Paso 12 — Pruebas finales

- [ ] 93 posts con URL correcta.
- [ ] 15 categorías con entradas.
- [ ] 1 autor.
- [ ] Imágenes y enlaces sin `http://`.
- [ ] Sin shortcodes de Elementor.
- [ ] Sin comentarios, etiquetas ni autor visibles.
- [ ] 19 redirecciones 301 funcionando.
- [ ] `robots.txt` y sitemap correctos.
- [ ] Formularios y SMTP funcionando.
- [ ] Menús y páginas nuevas correctos.
- [ ] Backup posterior a la migración.

## Método alternativo: exportar/importar solo posts

Úsalo solo si el clon completo no es viable.

1. En la web actual: **Herramientas → Exportar → Entradas**.
2. Descarga el XML.
3. En el WordPress nuevo: **Herramientas → Importar → WordPress**.
4. Instala el importador de WordPress si el entorno lo pide.
5. Sube el XML.
6. Asigna el autor.
7. Marca la opción de descargar e importar archivos adjuntos.
8. Importa.
9. Revisa posts, imágenes y categorías.
10. Revisa los metadatos Yoast: este método puede perderlos; vuelve a introducirlos manualmente.

Limitaciones:

- No conserva todos los metadatos de Yoast.
- Puede duplicar medios o perder imágenes destacadas.
- No conserva ajustes de tema ni menús.
- Requiere revisión manual post a post.

## Rollback

- Guarda el backup SQL original y una copia de `wp-content/`, además del backup de la web actual.
- Antes de limpiar, guarda un backup del WordPress nuevo ya importado.
- Si algo falla, restaura el backup del WordPress nuevo y repite desde el paso 4.
- No borres el backup antiguo hasta 30 días después del lanzamiento.

## Notas para cdmon

- El agente no tiene acceso al hosting; el usuario sube el tema y los archivos por FTP/FileZilla.
- Si el hosting limita la subida, usa FTP para los archivos y phpMyAdmin para el SQL.
- Verifica `upload_max_filesize`, `post_max_size`, `memory_limit` y `max_execution_time`.
- Después de importar, revisa permisos de `wp-content/uploads`.
- Si cdmon tiene caché de servidor, purga después de la migración.

## Checklist de migración

- [ ] Backup de la web actual.
- [ ] Exportación SQL y copia de `wp-content/`.
- [ ] WordPress nuevo limpio.
- [ ] Importación completada.
- [ ] 93 posts, 15 categorías, 1 autor.
- [ ] Metadatos Yoast verificados.
- [ ] Tema `sj-theme` activo.
- [ ] Páginas nuevas creadas.
- [ ] Permalinks configurados.
- [ ] Páginas y menús antiguos borrados.
- [ ] Plugins y tema antiguos borrados.
- [ ] Medios y enlaces corregidos.
- [ ] Medios no usados limpiados.
- [ ] Redirecciones 301 activas.
- [ ] `robots.txt` y sitemap.
- [ ] Formularios y SMTP.
- [ ] Backup posterior.
