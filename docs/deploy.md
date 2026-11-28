# Despliegue — local, staging y producción

## Entornos

| Entorno | URL | Uso |
|---|---|---|
| Local | `http://localhost:8080` | Desarrollo y pruebas |
| Staging | `https://staging.sjproline.com` (o subdominio equivalente) | Migración y QA |
| Producción | `https://www.sjproline.com` | Web pública |

- El agente no tiene acceso al hosting cdmon; entrega código e instrucciones.
- El usuario sube el tema por ZIP o FTP/FileZilla.
- No se despliega sin backup y sin QA de la fase.

## Local con Docker

### Servicios

- `wordpress`: WordPress estable.
- `db`: MariaDB 10.11.
- `wpcli`: WP-CLI para comandos.
- `mailhog`: captura de correo local; el tema incluye `wp-content/mu-plugins/sj-mailhog.php` para enviar a `mailhog:1025` solo en entorno local.

### `docker-compose.yml` previsto

```yaml
services:
  db:
    image: mariadb:10.11
    restart: unless-stopped
    environment:
      MARIADB_DATABASE: sj
      MARIADB_USER: sj
      MARIADB_PASSWORD: sj
      MARIADB_ROOT_PASSWORD: root
    volumes:
      - db_data:/var/lib/mysql

  wordpress:
    image: wordpress:php8.2-apache
    restart: unless-stopped
    depends_on:
      - db
    ports:
      - "8080:80"
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_NAME: sj
      WORDPRESS_DB_USER: sj
      WORDPRESS_DB_PASSWORD: sj
      WORDPRESS_DEBUG: 1
    volumes:
      - ./wp-content:/var/www/html/wp-content

  wpcli:
    image: wordpress:cli
    depends_on:
      - db
    environment:
      WORDPRESS_DB_HOST: db
      WORDPRESS_DB_NAME: sj
      WORDPRESS_DB_USER: sj
      WORDPRESS_DB_PASSWORD: sj
    volumes:
      - ./wp-content:/var/www/html/wp-content

  mailhog:
    image: mailhog/mailhog
    ports:
      - "8025:8025"
      - "1025:1025"

volumes:
  db_data:
```

### Comandos

```powershell
docker compose up -d
docker compose run --rm wpcli wp core install --url=http://localhost:8080 --title="SJProline" --admin_user=<usuario> --admin_password=<password> --admin_email=<email>
docker compose run --rm wpcli wp theme activate sj-theme
docker compose run --rm wpcli wp plugin install wordpress-seo wp-mail-smtp --activate
docker compose down
```

- MailHog UI: `http://localhost:8025`; API: `http://localhost:8025/api/v2/messages?limit=20`.
- `wordpress-seo` es el slug de Yoast SEO, validado con `wp plugin list`.
- En local no hace falta configurar WP Mail SMTP: el mu-plugin del tema fija SMTP a `mailhog:1025`, sin autenticación, y `From: info@sjproline.com / SJProline`. WP Mail SMTP se configura en staging y producción.
- `WP_DEBUG` y `WP_DEBUG_LOG` activos en local; nunca en producción.
- Si hay problemas de permisos en Windows, ajustar el volumen o el usuario del contenedor.

## Staging en cdmon

1. Crear un subdominio `staging.sjproline.com` o `nuevo.sjproline.com`.
2. Instalar WordPress limpio.
3. Subir `sj-theme` por ZIP o FTP.
4. No importar el clon del blog: el blog se crea desde 0 (`docs/migracion-blog.md` queda como referencia histórica).
5. Activar el tema y configurar páginas, menús, Yoast, SMTP y redirecciones.
6. Proteger con basic auth o contraseña.
7. Añadir `noindex` (Yoast o `robots.txt`) para no competir con producción.
8. Ejecutar QA de la fase.
9. No indexar staging en GSC.

## Producción en cdmon

### Antes de subir

- [ ] Backup completo de archivos y base de datos.
- [ ] QA de la fase cerrado.
- [ ] Linters y tests en verde.
- [ ] Aviso de `noindex` revisado con el usuario antes de publicar.
- [ ] Lighthouse móvil en objetivos.
- [ ] Formularios probados con SMTP real.
- [ ] Redirecciones revisadas.
- [ ] `robots.txt` y sitemap preparados.
- [ ] Usuario de GSC invitado.
- [ ] Plan de rollback.

### Exportar la base de datos de local para producción

1. Si se necesita copia previa, exportarla antes de cambiar URLs (misma técnica de salida cruda que se indica abajo). Si la BD ya tiene URLs de producción y se quiere recuperar el backup local, invertir primero `https://www.sjproline.com` → `http://localhost:8080`, exportar y volver a aplicar el `search-replace` de producción.
2. Sustituir URLs en la BD local; este comando sí funciona con WP-CLI:

```powershell
docker compose run --rm -T wpcli wp search-replace 'http://localhost:8080' 'https://www.sjproline.com' --all-tables
```

3. Exportar desde el contenedor `db` con `mariadb-dump` y redirección **cruda** de `cmd`, no con `>` de PowerShell 5.1:

```powershell
cmd /c 'docker compose exec -T db sh -c "MYSQL_PWD=sj mariadb-dump -usj --add-drop-table --default-character-set=utf8mb4 sj" > "C:\Users\isaca\Desktop\CLIENTES_SJPROLINE\ENTREGA-SJ-20261126\sj-produccion.sql"'
```

4. Verificar que el archivo pesa unos 95 KB, empieza por `/*M!999999\` y termina con `-- Dump completed`. No debe aparecer `http://localhost:8080`.

> En Windows PowerShell 5.1, `>` escribía el SQL en UTF-16 (casi el doble de tamaño) y `wp db export --stdout` dejó archivos de 0 bytes. Por eso se usa `cmd /c` para conservar los bytes exactos de `mariadb-dump`.

### Subida del tema

**Opción A — ZIP**

1. Comprimir `sj-theme` en un ZIP.
2. En WordPress: **Apariencia → Temas → Añadir nuevo → Subir tema**.
3. Subir y activar.
4. Si el ZIP supera el límite, usar FTP.

**Opción B — FTP/FileZilla (elegida, sin plugins de migración)**

1. Conectar por FTP a cdmon.
2. Subir la carpeta `sj-theme` **completa** a `wp-content/themes/`: PHP, `assets/`, `inc/`, `template-parts/` y `languages/`.
3. Subir también `wp-content/uploads/` completo desde la web actual para conservar los IDs de medios.
4. Importar la base de datos con phpMyAdmin; `wp-config.php` lo gestiona WordPress con las credenciales de cdmon, sin constantes añadidas para los medios.
5. Verificar permisos de archivos y carpetas.
6. Activar el tema en **Apariencia → Temas**.

### Configuración posterior

1. **Ajustes → Enlaces permanentes:** `/%year%/%monthnum%/%day%/%postname%/`.
2. **Apariencia → Menús:** crear el menú principal con los 5 ítems (Home, Nosotros, Servicios, Contacto y Proyectos) y el menú del footer; Presupuesto queda en el botón de cabecera.
3. **Apariencia → Personalizar:** solo favicon (`site_icon`), título y descripción; la cabecera usa los logos fijos del tema y no cambia con el logo personalizado.
4. **Páginas:** crear `inicio`, `nosotros`, `servicios`, `proyectos`, `blog`, `contacto`, `presupuesto` y legales. En aviso legal, privacidad y cookies, seleccionar la plantilla «Páginas legales» en cada página y publicar el contenido propio revisado en el editor; comprobar las tres URLs y sus enlaces. Estado 27/11/2026: las tres legales ya están creadas, publicadas, con la plantilla asignada, títulos corregidos, contenido real y acordeón verificado; los enlaces desde home, contacto y presupuesto están comprobados.
5. **Lectura:** asignar la página de posts a `blog`.
6. **Lectura → Visibilidad en motores de búsqueda:** desmarcar «Disuadir a los motores de búsqueda». Si la base viene de local, comprobar que `blog_public=1`; si no, todo el sitio quedará fuera de Google.
7. **Entorno:** confirmar `WP_ENVIRONMENT_TYPE=production` (o ausencia de la constante) para que `inc/seo/robots.php` no aplique `noindex`. El agente lanzará un aviso antes del lanzamiento para revisar este punto.
8. **Yoast:** títulos, descripciones, canonical, OG, schema y sitemap. Para `/blog/`, usar título `Blog — SJProline`, descripción `Ideas, criterio y oficio sobre marketing digital, diseño y tecnología.` y frase clave `blog de marketing digital`; dejar el canonical automático y confirmar que no aparece `noindex`.
9. **WP Mail SMTP:** configurar el correo en staging/producción y probar. En **Apariencia → Ajustes SJProline** confirmar que `Correos de contacto` y `Correos de presupuesto` contienen `sergio.naranjo@sjproline.com, julio.cacela@sjproline.com, info@sjproline.com`; todos reciben cada mensaje. Estado actual: SMTP real de SJ pendiente porque aún no se dispone de la contraseña del buzón cdmon; todavía no se ha realizado la prueba de envío sin SMTP en producción. Esa prueba se hará en el futuro y no debe darse por cerrada hasta comprobar entrega, `From`, SPF y DKIM.
10. **Redirecciones:** activar las 19 + `/inicio/` + tags/autor.
11. **robots.txt:** permitir público, bloquear admin, incluir sitemap.
12. **GSC:** verificar propiedad y enviar `sitemap_index.xml`.
13. **Caché:** purgar la caché del hosting y del navegador.
14. **Cabecera compacta:** comprobar en portada que, al terminar la intro de dos viewports (cortinilla y vídeo), el menú se pliega en hamburguesa y el CTA azul con el texto «Pide presupuesto» aparece a su lado sin saltar de posición, con la barra aún transparente; al volver arriba debe recuperarse la navegación completa. En móvil, logo, hamburguesa y CTA deben compartir una sola fila hasta 305 px. En Servicios el cambio debe ocurrir al desaparecer la franja tinta de 64 px del nav, justo cuando empieza el bloque azul, no al cumplir un viewport. No hace falta crear un segundo menú: la hamburguesa muestra el mismo menú `primary`.
15. **Backup:** crear uno posterior al lanzamiento.

### `wp-config.php` en producción

```php
define('WP_DEBUG', false);
define('WP_DEBUG_LOG', false);
define('WP_DEBUG_DISPLAY', false);
define('DISALLOW_FILE_EDIT', true);
define('DISALLOW_FILE_MODS', false); // permite actualizaciones desde el panel
```

- No commitear `wp-config.php` con credenciales.
- No dejar `WP_DEBUG` activo.
- Desactivar XML-RPC si no se usa.

## Pruebas post-subida

- [ ] Home, nosotros, servicios, proyectos, blog, contacto, presupuesto y legales cargan.
  - [x] Legales: `/aviso-legal/`, `/politica-de-privacidad/` y `/politica-de-cookies/` cargan con acordeón y enlaces correctos (27/11/2026).
- [ ] El menú y el footer funcionan.
- [x] El CTA de presupuesto enlaza con `/presupuesto/`.
- [ ] El modal global de presupuesto se prueba cuando se implemente en Fase 5.
- [ ] Los formularios envían correo real a los tres destinatarios, con `Reply-To` y asunto `[Web]`.
- [ ] La rejilla de proyectos y los modales funcionan.
- [ ] 93 posts conservan su URL.
- [ ] 19 redirecciones 301 funcionan.
- [ ] `robots.txt` y sitemap correctos.
- [ ] No hay errores 404 no intencionados.
- [ ] No hay contenido mixto.
- [ ] Lighthouse móvil en objetivos.
- [ ] axe sin críticos ni serios.
- [ ] Backup posterior creado.

## Rollback

- Guardar el backup previo, el SQL exportado y la copia de `wp-content/`.
- Si el tema falla: activar el tema anterior por FTP o restaurar el backup.
- Si la base de datos falla: restaurar el backup.
- Si una redirección rompe una URL: desactivar la regla y corregir el CSV.
- Documentar la causa y la solución en `docs/qa/fase-7.md`.

## Seguridad y mantenimiento

- Cambiar la contraseña del admin después de la migración.
- Eliminar usuarios que no se usen.
- Instalar un plugin de límite de intentos de login si el hosting no lo ofrece.
- Actualizar WordPress, tema y plugins; backup antes.
- Revisar logs de errores.
- Revisar formularios y correo una vez al mes.
- Revisar GSC y sitemap una vez al mes.
- Renovar backups y probar la restauración.

## Checklist de despliegue

- [ ] Backup.
- [ ] Tema subido y activo.
- [ ] Permalinks.
- [ ] Menús.
- [ ] Logo y favicon.
- [ ] Páginas creadas.
- [ ] Blog asignado.
- [ ] Yoast configurado.
- [ ] Visibilidad en motores de búsqueda activada (`blog_public=1`).
- [ ] SMTP probado y tres destinatarios confirmados en ambos formularios.
- [ ] Redirecciones activas.
- [ ] `robots.txt` sin `Disallow: /`.
- [ ] Sin `noindex` en el HTML de producción.
- [ ] Sitemap.
- [ ] GSC.
- [ ] Caché purgada.
- [ ] Pruebas post-subida.
- [ ] Backup posterior.
- [ ] Rollback documentado.
