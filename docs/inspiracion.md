# Inspiración y dirección visual

## Punto de partida

La web no se diseña como una plantilla de agencia más. Se diseña como una pieza editorial y técnica: una línea azul que conecta servicios, personas, proyectos y resultados. El manual de marca es la fuente principal; este documento traduce esa idea a decisiones de interfaz.

## Principios

1. **Una idea, una línea.** La línea azul es el hilo visual. No se repite hasta saturar: aparece en el hero, en los separadores y en los detalles de interacción.
2. **Escenario oscuro, contenido claro.** El fondo tinta da profundidad; el texto hueso y el azul construyen jerarquía. El claro se reserva para piezas concretas.
3. **Tipografía con oficio.** Clash Display para titulares, Satoshi para lectura, JetBrains Mono para etiquetas y datos. La Instrument Serif Italic es un acento, no un párrafo.
4. **Retícula visible en el ritmo, no en las cajas.** Márgenes generosos, composiciones asimétricas medidas, aire entre bloques.
5. **Datos, no adornos.** Los proyectos muestran necesidad, media y resultados. Si no hay dato verificable, no se inventa.
6. **Movimiento con propósito.** Transiciones cortas, foco claro, sin parallax decorativo ni autoplay con sonido; el relevo hero-lista de Proyectos es una excepción funcional.
7. **Accesibilidad como parte del diseño.** Contraste, foco, teclado y reduced motion desde el primer componente.

## Referencias de criterio

No se copian piezas; se toman principios.

| Referencia | Qué se toma | Qué no se toma |
|---|---|---|
| Diseño editorial suizo | Retícula, jerarquía, tipografía grande, espacio en blanco | Rigidez excesiva o frialdad |
| Catálogos técnicos e industriales | Etiquetas mono, fichas de datos, precisión | Estética de manual aburrido |
| Señalética y wayfinding | Líneas que conectan, orientación clara | Exceso de iconos |
| Visualización de datos | Gráficos simples y legibles en las fichas | Dashboards recargados |
| Cine y títulos de crédito | Ritmo, tensión, contraste | Efectos gratuitos |
| Fotografía documental | Luz natural, encuadres limpios, personas reales | Stock genérico |
| Awwwards · [Paxafe timeline](https://www.awwwards.com/inspiration/timeline-scroll-animation-paxafe) | Recorrido temporal ligado al desplazamiento | Parallax decorativo ni scroll secuestrado |
| Awwwards · [Niki Lauda](https://www.awwwards.com/sites/niki-lauda) | Tipografía cinética accionada por scroll y rollover | Efectos que ilegibilicen el texto |
| Awwwards · [Editorial New](https://www.awwwards.com/sites/editorial-new) | Navegación tipográfica y microinteracciones | Menús que no se pueden cerrar con ESC |
| Awwwards · [Minimal Wim](https://www.awwwards.com/sites/minimal-wim) | Construcción de letras desde retícula | Copiar la identidad ajena |
| Awwwards · [Lifeworld](https://www.awwwards.com/sites/lifeworld-by-olafur-eliasson) | Storytelling con tipografía y transiciones sobrias | Recursos pesados sin propósito |
| [Zoco — Dican de Zoco](https://proyecto-zoco-iota.vercel.app/) | Keywords que convergen mientras el resto del texto se desvanece en una sección fijada | Copiar el bloque, los colores o el ritmo exactos |
| Awwwards · [Stats Section — Floating Metrics Grid Transition](https://www.awwwards.com/inspiration/stats-section-floating-metrics-grid-transition-tib-digital) | Cifras unidas por un recorrido gráfico y aparición escalonada | Rejilla de tarjetas ni cifras presentadas como reales |
| Awwwards · [Interactive Studio Statement](https://www.awwwards.com/inspiration/interactive-studio-statement-onform) | Trazos y nodos que acompañan una declaración editorial | Animaciones que compitan con el texto |
| Referencias de estudio 30/11/2026 (WEFLASH, Markus Agency, Upvent, Noomo, Ciuslabs, Noxediem, Tequila, Obys, Disrupt) | Tipografía cinética, declaraciones de estudio y movimiento SOLO con CSS/JS vanilla | WebGL, GSAP, carruseles y efectos que oculten el contenido |

## Dirección de layout

- **Home:** hero a pantalla completa con claim, línea y CTA; después servicios en bloques amplios, proceso, prueba social y CTA final. La home no incluye actualmente proyectos destacados ni posts; Blog solo se enlaza desde el footer.
- **Proceso de la home:** referencia conceptual de recorrido temporal ligado al desplazamiento en [Timeline scroll animation, Awwwards / Paxafe](https://www.awwwards.com/inspiration/timeline-scroll-animation-paxafe); implementación propia, adaptada a los cuatro pasos y al movimiento reducido.
- **Servicios:** una página con 8 bloques y anclas; cada bloque con título, descripción, entregables y CTA. La dirección visual del bloque se inspira en la zona baja de [Limón Publicidad](https://limonpublicidad.com/) bajo «nos dejamos la piel»: cuadros absolutos repartidos a lo ancho y alto, solapados en capas distintas, que se elevan al hover o foco y revelan «Saber más». La versión SJProline usa modal accesible con descripción y CTA a `/presupuesto/`, sin copiar marcas ni textos de la referencia; la órbita inicial fue rechazada por el usuario el 23/11/2026.
- **Proyectos:** hero tipográfico fijado y lista que asciende sobre él con un relevo sticky; cada ficha es una imagen con botón; el detalle vive en un modal.
- **Nosotros:** hero de tipografía contenido con una línea de 3 px y halo de iluminación que se dibuja en 2,6 s desde arriba, sin caja visible, y acento que pasa a contorno azul al hover; lead fijado sobre fondo hueso donde las keywords se apilan centradas en Y, justificadas a la izquierda, con una pausa antes del siguiente bloque y cierre con el monograma cuadrado ampliado, centrado con el bloque final de keywords, desplazado a la izquierda y enmarcado por dos líneas de 2 px con nodo circular que aparecen con él; misión centrada con el eyebrow a la izquierda, párrafo de criterio visible encima del texto animado con un gap de 24–40 px, pista discreta de hover, efecto líquido latiendo en bucle, revelación a 1 s y recorrido de línea con cifras de ejemplo que empieza al entrar en el bloque, sin divisor ni nota visible; rail con «Inicio» como primer enlace, nodo de inicio explícito y activo y cinco marcadores a intervalos iguales sobre una línea más larga a los que el progreso llega exactamente; servicios como panel azul de contraste con tres trazos SVG sin esferas, título en hueso, lede destacada en tarjeta blanca y CTA blanco que invierte sus colores al interactuar; proceso con título fijo a la izquierda, «Una dirección.» resaltada y paso activo blanco; CTA azul con botones centrados que invierten el contraste al hover. Sin bloque de equipo, índices numéricos ni cifras presentadas como reales.
- **Blog:** plantilla neutra, legible, con categoría, fecha, título y extracto.
- **Contacto y presupuesto:** formularios propios y limpios, sin label visible y con estados accesibles. El placeholder en mayúsculas es el indicador de cada campo; el label solo existe para lectores de pantalla y el panel no repite el título del formulario. Contacto mantiene el escenario tinta, sin listado lateral ni fase, con el formulario subido, panel transparente, líneas y placeholders blancos y texto escrito en blanco con peso `400`; la señal azul queda fuera del formulario. Presupuesto comparte el escenario tinta, el panel transparente y el texto blanco con peso `400` de contacto, y mantiene el subtítulo lateral con la lista a 8 px. Ambos títulos se forman con letras grandes que caen desde arriba en desorden, sin `opacity`, y los campos van sobre fondo transparente con una línea inferior. Contacto resalta «línea de conexión» y presupuesto «conexión» con fondo azul, texto tinta y subrayado de 2 px dibujado de izquierda a derecha. Ninguno usa fases ni raíl. El movimiento aparece solo al cargar; con `prefers-reduced-motion` el subrayado queda visible desde el inicio.

## Dirección de tipografía

- Titulares: Clash Display 600/700, tracking negativo, `clamp()` para fluidez, máximo 2–3 líneas.
- Texto: Satoshi 400/500, 17–20 px, línea 1.6, ancho de medida 60–72 caracteres.
- Etiquetas: JetBrains Mono 400/500, 10–12 px, mayúsculas, tracking amplio.
- Citas: Instrument Serif Italic, tamaño grande, uso puntual.
- Sin fuentes del sistema como sustituto visual; solo fallback técnico.

## Dirección de color

- Fondo base `#0B0F1A`; superficies `#101625` y `#151B2A`.
- Texto principal `#F7F7F7`; secundario `#9AA3B2`.
- Azul `#3772FF` para rellenos, líneas y acentos grandes.
- Azul texto `#5B8CFF` para texto pequeño sobre oscuro.
- Coral `#FF5A36` en un solo acento; máximo 5% de la superficie.
- Sin degradados genéricos, blobs, sombras de color ni cristal.
- El hueso y el blanco se usan como inversión puntual: el enfoque de Nosotros sobre hueso y su CTA de servicios sobre blanco.

## Dirección de imágenes

- Fotos reales de proyectos, equipo y proceso.
- Luz natural, encuadres limpios, alto contraste.
- Sin collages, marcos, filtros de color ni stock genérico.
- Formatos WebP/AVIF, `srcset`, dimensiones y `alt` descriptivo.
- Placeholders solo en prototipos y estados de carga.

## Dirección de movimiento

- 160–240 ms para interacciones; 400 ms para entradas.
- Easing `cubic-bezier(.2,.7,.2,1)`.
- Sin parallax decorativo, sin carruseles automáticos, sin autoplay con sonido. El relevo hero-lista de Proyectos es un parallax de contenido con propósito y alternativa estática.
- `prefers-reduced-motion`: sin transformaciones ni animaciones no esenciales.
- En Nosotros, el movimiento se concentra en la línea del hero (2,6 s, sin caja visible ni respuesta al hover), el apilado de keywords con pausa, la pista de hover de la misión que se desvanece al interactuar, el bucle líquido (2,8 s), el dibujo de la línea de cifras, los trazos del panel de servicios y la flecha diagonal del CTA; la revelación de «realidades» en minúsculas llega 1 s después del inicio del agua.
- En Proyectos, el hero es un manifiesto tipográfico: «Pensar.», «Crear.» y «Conectar.» se revelan con `clip-path` y responden al puntero con `--sj-pointer-x`, sin recorridos ni nodos. Al hacer scroll, el hero queda fijado, la lista asciende sobre él y el manifiesto se desvanece y desplaza con `--sj-proyectos-exit`; con movimiento reducido las tres palabras quedan completas y quietas, y el hero permanece estático.

## Voz y copy

- Directa, concreta, humana.
- Verbos de acción; frases cortas; sin superlativos.
- Sin «sinergias» ni «líderes del sector»; «soluciones innovadoras» queda limitado al lead de Nosotros por aprobación explícita del 20/11/2026.
- Sin signos de exclamación.
- Sin testimonios, cifras o clientes inventados.

## Anti-referencias

- Landing de SaaS con degradado morado y blobs.
- Carrusel automático de testimonios.
- Rejilla de tarjetas idénticas sin jerarquía.
- Hero con vídeo de fondo y texto ilegible.
- Iconos de colores aleatorios.
- Stock de personas sonriendo con portátil.
- Menú móvil que no se puede cerrar con ESC.
- Modal que no devuelve el foco.
- Texto azul pequeño sobre tinta.

## Cómo se aplica en el tema

- Tokens en `style.css` y `theme.json`.
- Componentes en `assets/css/` y plantillas en `template-parts/`.
- La línea se implementa con CSS (borde, pseudo-elemento o SVG), no con imágenes pesadas.
- Los gráficos de proyecto se generan con HTML/CSS; sin librerías.
- Las fichas de proyecto usan la misma lista de campos que el admin.

## Checklist de dirección visual

- [ ] La línea aparece con intención, no como decoración repetida.
- [ ] El coral no domina ninguna sección.
- [ ] Los titulares caben en 2–3 líneas en 390 px.
- [ ] El texto tiene medida legible.
- [ ] Las imágenes son reales y tienen `alt`.
- [ ] No hay stock genérico.
- [ ] El movimiento se detiene con reduced motion.
- [ ] El foco es visible en todos los interactivos.
- [ ] No hay overflow en 320 px.
- [ ] La pieza se reconoce como SJProline sin ver el logo.
