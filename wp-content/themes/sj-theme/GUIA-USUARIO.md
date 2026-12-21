# Guía de usuario — Gestionar Proyectos en SJProline

Esta guía explica cómo crear y mantener los trabajos que aparecen en `https://www.sjproline.com/proyectos/`. No necesitas tocar código.

## Dónde están los proyectos

En el panel de WordPress, entra en **Proyectos** (menú lateral). Ahí verás el listado de todos los proyectos ya publicados.

- No existe una entrada pública separada por proyecto: todo se muestra dentro de `/proyectos/`.
- No se crean páginas nuevas ni se usan constructores visuales.
- No se publican URLs privadas de clientes.

## Crear un proyecto

1. En **Proyectos**, pulsa **Añadir proyecto**.
2. Escribe el **título**: es el nombre del proyecto y aparece en la portada de su ficha.
3. Asigna la **imagen de portada** (imagen destacada): es la miniatura de la lista y la imagen de la primera diapositiva. Usa WebP o AVIF, con texto alternativo descriptivo.
4. En el metabox **Datos del proyecto**, rellena:
   - **Texto del punto de partida** y su **imagen**: contenido de la segunda diapositiva.
   - **Texto del resultado** y su **imagen**: contenido de la tercera diapositiva.
   - Para elegir cada imagen, pulsa **Elegir imagen**, selecciónala en la biblioteca y confirma. Para quitarla, pulsa **Quitar imagen**.
5. En el campo **Orden**, escribe un número. Los proyectos se muestran de menor a mayor orden; si dos tienen el mismo orden, se ordenan por título.
6. Revisa la vista previa y pulsa **Publicar**.

Si dejas una imagen vacía, se usa la imagen de sustitución del tema (`proyecto-placeholder.png`); es mejor subir siempre las imágenes reales.

## Editar un proyecto

1. En **Proyectos**, abre el proyecto que quieras cambiar.
2. Modifica el título, la imagen destacada, los textos o las imágenes de las diapositivas.
3. Ajusta el **Orden** si quieres cambiar su posición en la lista.
4. Pulsa **Actualizar**.

## Cómo se ve en la web

- `/proyectos/` muestra 6 proyectos por página. Si hay más, aparece un paginador al final de la lista.
- Al abrir una ficha se muestran tres diapositivas:
  1. **Portada** — imagen de portada y título.
  2. **Punto de partida** — texto e imagen que pusiste en el metabox.
  3. **El resultado** — texto e imagen que pusiste en el metabox.
- Se puede navegar con las flechas del modal, con el teclado o con la rueda del ratón. Con movimiento reducido, las transiciones se desactivan.
- Sin JavaScript, el contenido de las tres diapositivas sigue siendo visible.

## Buenas prácticas

- Usa nombres reales de clientes/proyectos; no inventes métricas ni testimonios.
- No subas capturas con datos privados ni enlaces a URLs de cliente que no sean públicas.
- Textos claros y breves: el punto de partida explica el problema; el resultado explica qué se entregó.
- Imágenes ligeras, con texto alternativo y sin texto incrustado salvo piezas de marca aprobadas.
- Revisa el orden después de publicar: es lo que decide la posición exacta en la lista.

## Problemas frecuentes

| Síntoma | Solución |
|---|---|
| El proyecto no aparece en `/proyectos/` | Comprueba que está **Publicado** y no en borradores/papelera. |
| Aparece una imagen genérica | Sube la imagen que falta en la diapositiva correspondiente. |
| El proyecto está en la página equivocada | Revisa el campo **Orden** y cuántos proyectos hay publicados (6 por página). |
| El modal no abre | Comprueba que el JS del tema esté cargado y que no haya caché antigua; sin JS el contenido sigue visible. |
| El título no se ve | Asegúrate de haber guardado el título del proyecto. |

Para cualquier cambio en los campos, el diseño del modal o la paginación, avisa a desarrollo: se hace en el tema, no desde el panel.
