# QA — Fase 2: Nosotros

**Estado:** cierre local completado; pendiente Yoast y Lighthouse en producción
**Objetivo:** explicar quién es SJProline y por qué confiar, con contenido real.
**Criterio de cierre:** contenido aprobado, responsive y accesible.

## Contenido

- [x] Hero con mensaje claro: tipografía reducida, línea de fondo de 3 px con halo de iluminación animada desde arriba en 2,6 s y acento «ideas, marca y tecnología.» que pasa a contorno azul con interior transparente al hover sin alterar la línea.
- [x] Misión tomada de la web actual y adaptada a la voz de marca, con el bloque centrado, eyebrow a la izquierda, párrafo de criterio visible encima del texto animado, efecto líquido en bucle de 2,8 s, revelación de «realidades» en minúsculas 1 s después y cuatro cifras de ejemplo unidas por un recorrido SVG que empieza al entrar en el bloque, sin divisor ni nota visible y con etiqueta accesible de datos pendientes de validar.
- [x] Lead con «soluciones innovadoras», «estrategia» y «creatividad» como keywords fijas y aprobadas el 20/11/2026, del mismo color, apiladas y centradas en Y, con pausa antes del siguiente bloque y `monogram-sj.png` final bajo «innovadoras», cuadrado, más grande, centrado con el bloque final de keywords, desplazado solo a la izquierda, sin iconos SVG y enmarcado por dos líneas horizontales de 2 px en azul profundo con nodo circular de 8 px que aparecen creciendo con él por encima y por debajo de las keywords.
- [x] Cabecera con el logo negro de contraste sobre `#enfoque` y `#disciplinas`, muestreando a 120 px para evitar el rail lateral.
- [x] Rail lateral con «Inicio» como primer enlace hacia `#inicio`, seguido de Enfoque, Misión, Disciplinas y Proceso; enlace activo con `aria-current="location"` según la sección visible y cinco marcadores sobre la línea a intervalos iguales, sin puntos junto a los títulos. En el hero quedan activos el enlace y el nodo «Inicio», al volver arriba se reactivan y el enlace «Inicio» devuelve el scroll al hero; a ≤760 px el rail se oculta por completo.
- [x] Servicios rediseñados como panel azul de contraste sobre blanco con tres trazos SVG animados y sin nodos ni esferas, «Estrategia, forma y técnica.» en hueso, lede destacada sobre tarjeta blanca con borde azul profundo, texto tinta y peso 600, y CTA blanco «Ver servicios» con flecha diagonal que invierte a fondo tinta, texto hueso y kicker azul al interactuar; se retiran el numeral `08`, la flecha circular, el listado de ocho disciplinas y el enlace a proyectos.
- [x] Sin bloque de equipo: queda fuera del alcance aprobado.
- [x] Proceso de cuatro pasos titulado «Cuatro pasos. Una dirección.», con «Una dirección.» resaltada en azul y tinta, título fijo a la izquierda, paso activo en fondo blanco y sin numeraciones. Las etiquetas de misión, servicios y proceso tampoco llevan índices.
- [x] CTA de presupuesto con los botones centrados en Y.
- [x] Sin testimonios ni clientes inventados. Las cifras de la misión son ejemplos documentados y con etiqueta accesible, sin nota visible en la interfaz; los porcentajes del sitio actual siguen fuera hasta verificar su origen.
- [x] Copy en español y con la voz de marca.

## Responsive

- [x] 390 px sin overflow (proyecto móvil de Playwright).
- [x] 768 px correcto.
- [x] 1440 px correcto.
- [x] 320 px sin overflow horizontal.
- [x] Rail vertical oculto en móvil, sin compensación de ancho ni altura en `.sj-nosotros__shell`.
- [x] Sin assets de imagen nuevos: el cierre del lead reutiliza `monogram-sj.png`, decorativo, con `alt=""`, `aria-hidden="true"`, `filter: brightness(0)` y dimensiones reales (`623 × 623`); las dos líneas del marco son CSS y la cabecera mantiene `logo-contraste-oscuro.png`.

## Accesibilidad

- [x] Un solo `h1`.
- [x] Jerarquía de encabezados.
- [x] Landmarks.
- [x] Foco visible.
- [x] Teclado.
- [x] `prefers-reduced-motion`.
- [x] El monograma del lead es decorativo, con `alt=""` y `aria-hidden="true"`; no hay imágenes informativas nuevas.
- [x] axe sin críticos ni serios en escritorio y móvil.

## SEO

- [ ] Título y meta description en Yoast de producción.
- [ ] Canonical y Open Graph en Yoast de producción.
- [x] Enlaces internos.
- [x] Sin contenido duplicado con la home.

## Rendimiento

- [ ] Lighthouse móvil en objetivos.
- [x] Monograma PNG existente reutilizado con dimensiones y carga diferida; sin assets nuevos que optimizar.
- [x] CSS y JS propios, cargados solo en `/nosotros/`.

## Documentación

- [x] `docs/qa/fase-2.md` actualizado.
- [x] `docs/tasks.md` con F2-01, F2-02, F2-03, F2-05, F2-06, F2-07, F2-08, F2-09, F2-10, F2-11, F2-12, F2-13, F2-14, F2-15, F2-16, F2-17, F2-18, F2-19, F2-20, F2-21, F2-22, F2-23, F2-24, F2-25 y F2-26 completadas; F2-04 queda para producción.
- [x] Contenido aprobado por el usuario el 19/11/2026 sin equipo ni porcentajes, ampliado el 20/11/2026 con la keyword «soluciones innovadoras» en el lead, trece rondas de correcciones visuales de hero, enfoque, cabecera, misión, servicios, proceso y servicios de la home, y cifras de ejemplo pendientes de datos reales.

## Rail con Inicio — 24/11/2026

- [x] El rail añade «Inicio» con `href="#inicio"`; el hero declara ese id y conserva `scroll-margin-top: 96px`.
- [x] El primer nodo usa `data-rail-node="#inicio"` y gana `.is-active` blanco en el hero y al volver arriba, igual que los demás.
- [x] El enlace «Inicio» del rail devuelve el scroll al hero desde cualquier bloque.
- [x] `npx playwright test tests/e2e/page-servicios.spec.js tests/e2e/nosotros.spec.js --workers=2`: 60 pruebas, 45 superadas y 15 omitidas; suite completa con 198 pruebas, 151 superadas y 47 omitidas.

## Corrección del menú del rail — 24/11/2026

- [x] `.sj-nosotros__rail-nav` baja a `--sj-space-3` (12 px) desde el borde inferior; a 1280 × 720 queda 35 px por debajo del final de la línea y dentro del viewport.
- [x] La geometría del rail con «Inicio» y el retorno al hero siguen pasando sin solape.
- [x] `npx playwright test tests/e2e/page-servicios.spec.js tests/e2e/nosotros.spec.js --workers=2`: 64 pruebas, 48 superadas y 16 omitidas; suite completa con 202 pruebas, 154 superadas y 48 omitidas; `npm run lint:css`, `npm run lint:js`, `npm run test:unit`, PHP y `git diff --check` en verde.

## Evidencias

- Capturas generadas en `%TEMP%\opencode\nosotros-desktop.png` y `%TEMP%\opencode\nosotros-mobile.png`; las correcciones visuales del 20/11/2026 se validan ahora con geometría y estilos computados en E2E.
- `npx playwright test tests/e2e/nosotros.spec.js`: 30 pruebas, 22 superadas y 8 omitidas.
- `npm run test:e2e`: 166 pruebas, 126 superadas y 40 omitidas, sin fallos.
- `npm run test:unit`: sin pruebas unitarias aún, según el contrato de herramientas.
- `npm run lint:css`, `npm run lint:js`, `php -l` de los PHP tocados y `git diff --check` superados el 20/11/2026.
- Salida de axe sin violaciones críticas ni serias en escritorio y móvil; se corrigió el `aria-label` del CTA de servicios para incluir el texto visible y la lede del panel azul pasó a `--sj-color-ink` para alcanzar 4,5:1.
- JSON de Lighthouse pendiente.

## Firma

- [x] Revisado por desarrollo.
- [x] Revisado por el usuario: aprueba el copy actual sin equipo ni porcentajes y la estética de Nosotros el 20/11/2026.
- [ ] Cierre total: queda pendiente solo F2-04, configuración de Yoast y Lighthouse en producción.
