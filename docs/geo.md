# GEO — Generative Engine Optimization (SJProline)

## Objetivo

Que motores y asistentes generativos (AI Overviews, ChatGPT, Perplexity, Copilot, etc.) entiendan y citen a SJProline como entidad: quién es, qué hace, para quién y cómo contactar. GEO complementa el SEO técnico; no lo sustituye.

## Base actual (ya ayuda)

- HTML semántico, contenido en servidor (no depende de JS para leerse).
- Yoast SEO: títulos, meta description, canonical, Open Graph, sitemap y schema base (Organization/WebSite/Article/BreadcrumbList).
- URLs limpias, HTTPS, 301 de legado, sin thin pages públicas de cliente.
- Accesibilidad y rendimiento como señal de calidad (WCAG 2.2 AA, CWV).

## Principios

- **No inventar**: nada de cifras, testimonios, premios, clientes o plazos no confirmados.
- **Citable > decorativo**: frases directas que respondan “qué es / para quién / qué incluye / cómo se trabaja”.
- **Una fuente de verdad**: la entidad se define en Home/Nosotros/Contacto; el resto enlaza y refuerza.
- **Sin duplicar schema**: Yoast es la fuente base; solo añadir JSON-LD propio cuando falte y no choque.
- **Sin humo**: no prometer visibilidad en IA; medir por rastreabilidad, claridad y citas cuando se puedan observar.

## Tareas

### G0 — Documentación y criterio
- [x] **G0-01** Definir GEO en el proyecto y crear checklist (este documento).
- [x] **G0-02** Añadir referencia GEO en `docs/seo.md` y en el plan.

### G1 — Entidad y confianza (contenido)
- [x] **G1-01** Home ajustada en local: propuesta de valor explícita (agencia de marketing digital en España) y contexto de prueba social. (copy aplicado en local, pendiente validación)
- [x] **G1-02** Nosotros ajustado en local: entidad/alcance ES, público (marcas y pymes) y stats no validadas sustituidas por capacidades verificables. (pendiente validación)
- [x] **G1-03** Contacto ajustado en local: definición de servicio + mail público visible; sin prometer plazos. (pendiente validar NAP definitivo)
- [x] **G1-04** Footer ajustado en local: tagline de marca/servicio/ES añadido (pendiente validar NAP definitivo).

### G2 — Contenido citable por servicio
- [ ] **G2-01** Definir plantilla de copy por servicio: qué es, para quién, problema que resuelve, entregables (3), resultado esperado sin cifras inventadas.
- [ ] **G2-02** Aplicar plantilla a los 8 servicios en `inc/servicios.php`/página Servicios (copy aprobado por usuario).
- [ ] **G2-03** Añadir FAQ real (3–5 preguntas) en Servicios o por servicio; solo preguntas que SJ pueda responder con verdad.
- [ ] **G2-04** Marcar FAQ con `FAQPage` JSON-LD solo si el contenido FAQ es visible y aprobado.

### G3 — Prueba y E-E-A-T
- [ ] **G3-01** Revisar fichas de `/proyectos/`: contexto problema → solución → resultado, sin métricas inventadas.
- [ ] **G3-02** Mantener autor/fecha/categoría en blog; contenidos útiles y firmados por la marca.
- [ ] **G3-03** Verificar que legales, contacto y datos de empresa sean consistentes.

### G4 — Técnico / schema
- [ ] **G4-01** Validar en producción el schema de Yoast (Organization, WebSite, WebPage/Article/BreadcrumbList) sin duplicados.
- [ ] **G4-02** Añadir JSON-LD propio mínimo y condicional (`inc/seo/schema.php`): `ProfessionalService`/`Organization` enriquecido solo si faltan campos clave; `Service` por servicio; `ContactPage` en contacto; `AboutPage` en nosotros. No duplicar tipos ya emitidos por Yoast.
- [ ] **G4-03** Asegurar que el contenido clave (servicios, FAQs, contacto) está en HTML inicial.
- [ ] **G4-04** Confirmar en prod: `robots.txt` permite rastreo público, sitemap accesible, sin `noindex` accidental, canonical correcto.
- [ ] **G4-05** Valorar `llms.txt` estático en raíz como experimento (opcional, no estándar).

### G5 — Off-site (fuera del repo)
- [ ] **G5-01** Coherencia NAP/marca en perfiles reales (Google Business Profile, redes, directorios).
- [ ] **G5-02** Menciones/enlaces externos reales y coherentes (no granjas).
- [ ] **G5-03** Registrar preguntas reales de clientes y convertirlas en FAQ/contenido.

## Criterio de aceptación

- Una IA/lector puede extraer en una pasada: nombre, tipo de negocio, servicios, zona/idioma, contacto y propuesta de valor.
- Cada servicio tiene definición, entregables y público objetivo visibles en HTML.
- El schema valida sin errores ni duplicados evidentes.
- Ninguna afirmación nueva es inventada.
- `docs/seo.md` y `docs/tasks.md` reflejan el estado.

## Notas

- GEO cambia rápido; priorizar claridad semántica y hechos verificables sobre trucos.
- Los cambios de copy que afecten a marca o promesas comerciales se validan con el usuario antes de publicar.