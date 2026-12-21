# Guía del editor — cómo actualizar sjproline.com

## Antes de empezar

- Entra en `https://www.sjproline.com/wp-admin` con tu usuario.
- No instales plugins ni temas sin aprobación.
- No uses Elementor, Divi ni WPBakery: no están instalados y no se van a instalar.
- No edites archivos PHP, CSS ni JS desde el panel. Si algo necesita código, se pide a desarrollo.
- Haz backup antes de cambios grandes (borrar contenido, cambiar menús, actualizar plugins).
- Trabaja en staging si el cambio afecta a la home, a los formularios o al SEO.

## Roles

| Rol | Puede |
|---|---|
| Administrador | Todo, incluidos usuarios, plugins y ajustes |
| Editor | Páginas y entradas implementadas, medios, menús y proyectos (CPT interno); formularios cuando se activen en fases posteriores |
| Autor | Solo sus entradas |
| Colaborador | Borradores propios |

- No compartas la cuenta de administrador.
- Cada persona debe tener su propio usuario.

## Páginas con plantilla propia

Las páginas públicas usan plantillas del tema. Salvo las páginas legales, su contenido lo mantiene desarrollo; para cambiar textos, imágenes o estilos de estas páginas, solicita el cambio a desarrollo.

Están implementadas la portada, Nosotros, Servicios, Contacto, Presupuesto y Proyectos. El blog usa actualmente un listado neutro. «Página genérica» es una plantilla de reserva y «Páginas legales» es la plantilla común para aviso legal, privacidad y cookies.

Para publicar o actualizar una página: elige la plantilla disponible en los ajustes de **Página → Plantilla** (o **Atributos de página → Plantilla**, según el editor), revisa **Vista previa** en escritorio y móvil y publica. En las páginas legales sí se usa el contenido del editor; en las demás plantillas específicas no se edita ahí.

La portada no usa el selector de plantillas: la controla `front-page.php`. El título sobre el vídeo, su logo, las ocho tarjetas de servicios y los cuatro pasos del proceso de la portada están en plantillas del tema. La sección de servicios de la home y la página `/servicios/` comparten la lista de servicios de `inc/servicios.php`; cambiar un título, texto o entregable allí actualiza ambas. La portada no muestra actualmente un bloque de proyectos destacados ni enlaces al blog.

## Entradas y páginas legales con Gutenberg

Gutenberg se usa para las entradas del blog y los textos legales. Estas son las pautas de contenido.

### Bloques permitidos

- Párrafo.
- Título (H2, H3, H4; no uses H1 dentro del contenido).
- Imagen.
- Lista.
- Cita.
- Columnas.
- Botón.
- Separador.
- Grupo.
- HTML personalizado solo si eres editor de confianza y sabes lo que haces.

### Bloques que no se usan

- Page builders.
- Carruseles automáticos.
- Sliders de plugins.
- Acordeones de plugins.
- Formularios de plugins.
- Widgets de redes sociales.
- Bloques que cargan scripts externos.

## Jerarquía y accesibilidad

- Un solo `h1` por página: normalmente es el título de la página; en la home lo genera la plantilla de la intro.
- Usa H2 para secciones y H3 para subsecciones. No saltes niveles.
- Los enlaces deben describir el destino; evita «haz clic aquí».
- Las imágenes necesitan texto alternativo descriptivo.
- No uses tablas para maquetar.
- No uses texto dentro de imágenes para información importante.
- Comprueba el contraste si cambias colores; no cambies colores del tema sin aprobación.

## Imágenes

1. **Medios → Añadir nuevo**.
2. Sube la imagen en WebP o AVIF; si no, JPG/PNG optimizado.
3. Rellena el **texto alternativo** con una descripción real.
4. Usa el tamaño adecuado: no subas una imagen de 4000 px para una tarjeta.
5. En el bloque Imagen, elige el tamaño y revisa que no se deforme.
6. No uses imágenes de stock genéricas.
7. No subas imágenes con texto incrustado salvo piezas de marca aprobadas.

### Tamaños recomendados

| Uso | Ancho |
|---|---|
| Hero | 1920 px |
| Cabecera de página | 1600 px |
| Imagen de entrada | 1200 px |
| Tarjeta de proyecto | 800 px |
| Miniatura | 400 px |
| Logo | SVG o PNG de 2x |

## Enlaces

- Internos: usa la URL relativa (`/servicios/`, `/contacto/` y `/proyectos/`).
- Externos: abre en la misma pestaña salvo que sea un recurso externo claro.
- No enlaces a fichas de cliente antiguas; usa `/proyectos/`.
- No publiques URLs privadas de clientes.
- Revisa los enlaces antes de publicar.

## SEO con Yoast

1. Baja al bloque **Yoast SEO** en el editor.
2. Escribe la **frase clave**.
3. Revisa el **título SEO** (máximo ~60 caracteres).
4. Escribe la **meta description** (máximo ~155 caracteres).
5. Revisa la **URL** (slug) antes de publicar.
6. Comprueba la **vista previa** de Google y de redes sociales.
7. No cambies el slug de una entrada ya publicada sin hablar con desarrollo: rompe la URL.

### Títulos y descripciones

- Título: concreto, con la palabra clave y la marca.
- Descripción: qué se ofrece y por qué entrar; sin relleno.
- No dupliques títulos ni descripciones entre páginas.
- No uses mayúsculas sostenidas.

## Entradas del blog

1. **Entradas → Añadir nueva**.
2. Título.
3. Contenido con bloques.
4. **Categoría**: elige una categoría existente o crea la que haga falta. No crees etiquetas.
5. **Imagen destacada**: obligatoria.
6. **Extracto**: 1–2 frases.
7. Revisa Yoast.
8. Publica.

### Portada `/blog/`

- La página **Blog** es la página de entradas: no la borres ni cambies su slug.
- En Yoast, mantén el título `Blog — SJProline`, la descripción `Ideas,
  criterio y oficio sobre marketing digital, diseño y tecnología.` y la frase
  clave `blog de marketing digital`.
- No marques la página como `noindex`; el canonical debe ser `/blog/`.
- El listado de entradas se genera solo; no pegues entradas manualmente en la
  página ni en la home.
- El enlace del footer ya apunta a `/blog/`; avisa a desarrollo si desaparece.

### Filtro de categorías del blog

- El filtro que aparece bajo el titular se genera solo; no se configura en menús ni en la plantilla.
- Filtra por **categorías nativas de WordPress** (`Entradas → Categorías`), no por etiquetas. Las etiquetas están desactivadas y no se deben usar.
- «Todas» lleva al listado completo (`/blog/`). Cada píldora lleva al archivo de esa categoría (`/category/{slug}/`) y la categoría activa queda marcada.
- **Solo aparecen categorías con al menos 1 entrada publicada** (`hide_empty`). Las categorías vacías no se muestran.
- **Si añades una categoría nueva y la asignas a una entrada publicada, aparecerá automáticamente** en el filtro (en `/blog/` y en las páginas de categoría), ordenada alfabéticamente.
- Para quitarla del filtro, deja esa categoría sin entradas publicadas (o reasigna/elimina sus entradas). No se oculta a mano.
- Para renombrar o crear categorías: `Entradas → Categorías` o desde la propia entrada, en el bloque «Categoría».
- El titular/eyebrow del blog (`index.php` / `category.php`) lo mantiene desarrollo.

### Entradas nuevas

- El blog se crea desde 0; no se recuperan las entradas antiguas.
- El slug se genera desde el título y conserva el formato `/YYYY/MM/DD/slug/`.
- No cambies la fecha salvo error documentado.
- No añadas etiquetas.
- No actives comentarios.
- La imagen destacada aparece encima del contenido y los relacionados se generan por categoría; si no hay relacionados, se muestra un estado vacío.
- Si actualizas una entrada, revisa que las imágenes sigan cargando y que no haya enlaces rotos.

## Proyectos

Los trabajos reales se gestionan en **Proyectos** del panel de WordPress mediante el CPT interno `proyecto`. No se crean páginas públicas por cliente: todo aparece en `/proyectos/`. La guía completa está en `wp-content/themes/sj-theme/GUIA-USUARIO.md`.

Para crear o actualizar un proyecto:

1. En **Proyectos → Añadir proyecto**, escribe el título del proyecto.
2. Asigna la **imagen destacada**: es la miniatura de la lista y la portada de su ficha.
3. En el metabox **Datos del proyecto**, rellena el texto y la imagen del **punto de partida** y los del **resultado**. Usa los botones **Elegir imagen** / **Quitar imagen**.
4. En **Orden**, pon un número: menor primero; si hay empate, se ordena por título.
5. Publica o actualiza.

La web muestra 6 proyectos por página con paginador. Cada ficha abre un modal con tres diapositivas: portada, punto de partida y resultado. Si falta una imagen se usa `proyecto-placeholder.png`. Sin JS, el contenido de las tres diapositivas sigue visible.

Reglas permanentes: no inventar métricas ni testimonios, no publicar URLs privadas de clientes, no crear páginas públicas por ficha y no usar datos de maqueta. El usuario confirmó el 20/12/2026 que los proyectos reales están subidos a producción.

## Menús

1. **Apariencia → Menús**.
2. Menú principal: HOME · NOSOTROS · SERVICIOS · CONTACTO · PROYECTOS.
3. Menú del footer: Blog, Servicios, legales, contacto y redes si existen.
4. Guarda y revisa en la web.

- No añadas el blog al menú principal; va en el footer.
- No añadas Presupuesto al menú principal: el botón de cabecera da acceso al formulario.
- No añadas enlaces a fichas de cliente.

## Logo y favicon

1. **Apariencia → Personalizar → Identidad del sitio**.
2. Favicon: `favicon-sjproline.png`.
3. La cabecera usa dos logos fijos del tema y alterna entre ellos según el fondo. El logo personalizado de esta pantalla no cambia la cabecera ni el logo de la intro.
4. No deformes ni recolorees el logo.

## Formularios (Fase 5)

- `/contacto/` y `/presupuesto/` están operativos en local con las plantillas del tema; funcionan con y sin JavaScript.
- Los destinatarios se configuran en **Apariencia → Ajustes SJProline**: `Correos de contacto` y `Correos de presupuesto`. No los cambies sin aprobación; los tres correos reciben cada mensaje.
- No instales Contact Form 7 ni formularios de plugins.
- Prueba el envío después de cualquier cambio en los correos o en el SMTP. En local se usa MailHog; en producción, WP Mail SMTP o equivalente. Estado actual: el SMTP real de SJ está pendiente porque falta la contraseña del buzón cdmon; todavía no se ha hecho la prueba de envío sin SMTP en producción. Esa prueba se hará en el futuro y no se dará por cerrada hasta verificar entrega, `From`, SPF y DKIM.
- No guardes datos de usuarios en la base de datos.
- El modal global de presupuesto está pendiente; mientras tanto, el CTA de cabecera y los CTAs enlazan con `/presupuesto/`.

## Comentarios, etiquetas y autor

- Los comentarios están desactivados.
- Las etiquetas están desactivadas.
- El archivo de autor está desactivado.
- No reactives estas funciones sin aprobación.

## Legal

- En **Páginas → Todas las páginas**, abre «Aviso legal», «Política de privacidad» o «Política de cookies»; si aún no existe, crea la página con la URL correspondiente.
- En los ajustes de la página selecciona **Plantilla → Páginas legales**. La estructura es compartida, pero cada página tiene su propio título y contenido.
- Edita el título de la página y el texto en el editor de bloques. El título ya genera el H1; no escribas otro H1 dentro del contenido.
- Escribe cada sección con **H2**. La plantilla «Páginas legales» detecta automáticamente los encabezados: cada H2 se convierte en una fila del acordeón, y los párrafos, listas, enlaces y H3 que sigan quedan dentro de esa fila. Si escribieras un H1 en el contenido, la plantilla lo baja a H2 para mantener un solo `h1` por página.
- No hace falta pegar HTML ni usar bloques especiales: usa los bloques habituales de Gutenberg y elige el nivel de encabezado en cada bloque.
- Revisa los cambios con **Vista previa** en escritorio y móvil y pulsa **Actualizar** o **Publicar**. Comprueba después la URL y los enlaces del footer y de los formularios.
- Si no aparece «Páginas legales» en el selector, comprueba que `sj-theme` está activo y actualizado; si el problema continúa, consulta a desarrollo.
- Aviso legal, privacidad y cookies deben tener contenido real y actualizado.
- Estado en producción (27/11/2026): las tres páginas están publicadas con los títulos corregidos, la plantilla «Páginas legales» asignada, contenido real y acordeón H2; los enlaces del footer y de los formularios están comprobados.
- No copies textos legales de terceros sin revisión.
- Si se añade una cookie o un servicio externo, actualiza la política de cookies.
- Enlaza las legales desde el footer y desde los formularios.

## Publicar: checklist

- [ ] Título y `h1` correctos.
- [ ] Jerarquía de encabezados.
- [ ] Imágenes con `alt` y tamaño adecuado.
- [ ] Enlaces revisados.
- [ ] Sin faltas ni texto de relleno.
- [ ] Sin promesas ni cifras inventadas.
- [ ] Yoast: frase clave, título, descripción y slug.
- [ ] Vista previa en móvil.
- [ ] Categoría e imagen destacada (entradas).
- [ ] Campos completos (proyectos).
- [ ] Sin comentarios/etiquetas/autor.
- [ ] Publicado y revisado en la web.

## Problemas frecuentes

| Problema | Solución |
|---|---|
| La página no se actualiza | Purga la caché del hosting y del navegador |
| La imagen no aparece | Revisa la biblioteca y el bloque; regenera miniaturas |
| El formulario no envía | Revisa MailHog en local o SMTP en producción, los tres destinatarios en Ajustes SJProline y prueba con un correo real |
| El modal no abre | Revisa que el JS del tema esté cargado, purga la caché y prueba sin JS |
| El menú móvil no cierra | Revisa el JS y el atributo `aria-expanded` |
| Cambié el slug y da 404 | Restaura el slug o crea una redirección 301 |
| Yoast muestra mal el título | Revisa el título SEO y el título de la página |
| Aparece un shortcode | No uses plugins de page builder; limpia el contenido |

## Contacto técnico

- Para cambios de código, plantillas, campos o formularios: desarrollo.
- Para hosting, correo o dominio: cdmon.
- Para SEO y GSC: responsable de marketing.
