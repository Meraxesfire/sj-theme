# Inspiración y dirección visual

## Punto de partida

La web no se diseña como una plantilla de agencia más. Se diseña como una pieza editorial y técnica: una línea azul que conecta servicios, personas, proyectos y resultados. El manual de marca es la fuente principal; este documento traduce esa idea a decisiones de interfaz.

## Principios

1. **Una idea, una línea.** La línea azul es el hilo visual. No se repite hasta saturar: aparece en el hero, en los separadores y en los detalles de interacción.
2. **Escenario oscuro, contenido claro.** El fondo tinta da profundidad; el texto hueso y el azul construyen jerarquía. El claro se reserva para piezas concretas.
3. **Tipografía con oficio.** Clash Display para titulares, Satoshi para lectura, JetBrains Mono para etiquetas y datos. La Instrument Serif Italic es un acento, no un párrafo.
4. **Retícula visible en el ritmo, no en las cajas.** Márgenes generosos, composiciones asimétricas medidas, aire entre bloques.
5. **Datos, no adornos.** Los proyectos muestran necesidad, media y resultados. Si no hay dato verificable, no se inventa.
6. **Movimiento con propósito.** Transiciones cortas, foco claro, sin parallax ni autoplay con sonido.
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

## Dirección de layout

- **Home:** hero a pantalla completa con claim, línea y CTA; después servicios en bloques amplios, proceso, prueba social y últimos posts. La home no incluye actualmente proyectos destacados.
- **Proceso de la home:** referencia conceptual de recorrido temporal ligado al desplazamiento en [Timeline scroll animation, Awwwards / Paxafe](https://www.awwwards.com/inspiration/timeline-scroll-animation-paxafe); implementación propia, adaptada a los cuatro pasos y al movimiento reducido.
- **Servicios:** una página con 8 bloques y anclas; cada bloque con título, descripción, entregables y CTA.
- **Proyectos:** rejilla de 3/2/1 columnas; cada ficha es una imagen con botón; el detalle vive en un modal.
- **Nosotros:** historia, valores, equipo y proceso; sin cifras inventadas.
- **Blog:** plantilla neutra, legible, con categoría, fecha, título y extracto.
- **Contacto y presupuesto:** formularios claros, con label visible y estados accesibles.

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

## Dirección de imágenes

- Fotos reales de proyectos, equipo y proceso.
- Luz natural, encuadres limpios, alto contraste.
- Sin collages, marcos, filtros de color ni stock genérico.
- Formatos WebP/AVIF, `srcset`, dimensiones y `alt` descriptivo.
- Placeholders solo en prototipos y estados de carga.

## Dirección de movimiento

- 160–240 ms para interacciones; 400 ms para entradas.
- Easing `cubic-bezier(.2,.7,.2,1)`.
- Sin parallax, sin carruseles automáticos, sin autoplay con sonido.
- `prefers-reduced-motion`: sin transformaciones ni animaciones no esenciales.

## Voz y copy

- Directa, concreta, humana.
- Verbos de acción; frases cortas; sin superlativos.
- Sin «soluciones innovadoras», «sinergias», «líderes del sector».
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
