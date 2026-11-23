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
| Editor | Páginas y entradas implementadas, medios y menús; proyectos y formularios cuando se activen en fases posteriores |
| Autor | Solo sus entradas |
| Colaborador | Borradores propios |

- No compartas la cuenta de administrador.
- Cada persona debe tener su propio usuario.

## Páginas con plantilla propia

Las páginas públicas (`inicio`, `nosotros`, `servicios`, `contacto`, `blog`, `proyectos`, `presupuesto` y legales) se crean con plantillas del tema. El contenido vive en `template-parts/`, no en el textarea de Gutenberg; para cambiar textos, imágenes o estilos, solicita el cambio a desarrollo.

Hoy están implementadas la portada (`front-page.php`), `Nosotros` (`page-nosotros.php`) y `Servicios` (`page-servicios.php`), con `Página genérica` como reserva. Las plantillas `Proyectos`, `Contacto`, `Presupuesto`, `Blog` y legales llegan en fases posteriores; no las selecciones todavía.

Para publicar o actualizar una página: elige la plantilla disponible en **Atributos de página → Plantilla**, revisa **Vista previa** en escritorio y móvil y publica. No escribas contenido en el editor: se ignorará.

La portada no usa el selector de plantillas: la controla `front-page.php`. El título sobre el vídeo, su logo, las ocho tarjetas de servicios y los cuatro pasos del proceso de la portada están en plantillas del tema. La sección de servicios de la home y la página `/servicios/` comparten la lista de servicios de `inc/servicios.php`; cambiar un título, texto o entregable allí actualiza ambas. La portada no muestra actualmente un bloque de proyectos destacados ni enlaces al blog.

## Entradas con Gutenberg

Gutenberg se usa para las entradas del blog. Estas son las pautas de contenido.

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

- Internos: usa la URL relativa (`/servicios/`, `/contacto/` y, cuando exista, `/proyectos/`).
- Externos: abre en la misma pestaña salvo que sea un recurso externo claro.
- No enlaces a fichas de cliente antiguas; cuando la página esté disponible, usa `/proyectos/`.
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
4. **Categoría**: elige una de las 15 existentes. No crees etiquetas.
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

### Entradas migradas

- No cambies el slug: conserva `/YYYY/MM/DD/slug/`.
- No cambies la fecha salvo error documentado.
- No añadas etiquetas.
- No actives comentarios.
- Si actualizas una entrada, revisa que las imágenes sigan cargando y que no haya enlaces rotos.

## Proyectos (Fase 4, no disponible todavía)

El CPT `proyecto`, sus campos, la rejilla y el modal están planificados en Fase 4. Hoy no hay elementos *Proyectos* en el panel ni plantilla pública en `/proyectos/`. No intentes dar de alta proyectos ni tratar esa ruta como funcional hasta que desarrollo active la fase.

Cuando esté disponible, se documentarán aquí los campos y el flujo de publicación. Las reglas permanentes serán: no inventar métricas ni testimonios, no publicar URLs privadas de clientes y no crear páginas públicas por ficha.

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

## Formularios (Fases 5 y posteriores, no disponibles todavía)

- Las plantillas de contacto y presupuesto están previstas, pero hoy no hay formularios operativos en el tema.
- Los destinatarios se configurarán en el tema o en ajustes; no los cambies sin aprobación.
- No instales Contact Form 7 ni formularios de plugins.
- Cuando estén activos, prueba el envío después de cualquier cambio en el correo o el SMTP.
- No guardes datos de usuarios en la base de datos.

## Comentarios, etiquetas y autor

- Los comentarios están desactivados.
- Las etiquetas están desactivadas.
- El archivo de autor está desactivado.
- No reactives estas funciones sin aprobación.

## Legal

- Aviso legal, privacidad y cookies deben tener contenido real y actualizado.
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
| El formulario no envía | Revisa SMTP y el destinatario; prueba con un correo real |
| El modal no abre | Revisa que el JS del tema esté cargado; prueba sin JS |
| El menú móvil no cierra | Revisa el JS y el atributo `aria-expanded` |
| Cambié el slug y da 404 | Restaura el slug o crea una redirección 301 |
| Yoast muestra mal el título | Revisa el título SEO y el título de la página |
| Aparece un shortcode | No uses plugins de page builder; limpia el contenido |

## Contacto técnico

- Para cambios de código, plantillas, campos o formularios: desarrollo.
- Para hosting, correo o dominio: cdmon.
- Para SEO y GSC: responsable de marketing.
