# Portfolio — backlog del audit

Audit de producción: 2026-11-15. Actualizado: 2026-11-26.
Trabajar de a poco, priorizando cambios pequeños y verificables. Preservar el Hero aprobado, la foto en ambos temas y la mención de Spärck. No inventar aportes ni métricas.

## Quick wins

- [x] **Tipografía de Experience** (`impeccable typeset`): descripciones y puestos a 16 px; fechas y tecnologías a 12 px. Aprobada por Lautaro el 2026-11-26.
- [x] **Optimizar imágenes sin pérdida visual apreciable** (`impeccable optimize`): originales conservados; retratos con variantes de 440 y 660 px para ambos temas. A 1×, móvil descarga aproximadamente 201 KB del PNG o 20 KB del JPEG; desktop, 415 KB o 38 KB. Inspección visual de detalle y bordes en desktop claro y móvil oscuro; las pantallas de alta densidad pueden seleccionar el original.
- [x] **Carga por tema y viewport**: ambos retratos usan `srcset`/`sizes`, `loading="lazy"` y `fetchpriority="high"`. La carga diferida evita descargar el retrato con `display: none`; el visible conserva prioridad alta al entrar en el umbral nativo de carga. Dimensiones explícitas conservadas. Experience ya usa `loading="lazy"`. Verificado en Chromium: cargas nuevas en ambos temas a 320, 390, 768, 1024 y 1440 px (1×), cambio de tema, resize móvil→desktop y densidad 2×; sin fotos ausentes ni overflow. Pendiente observar rendimiento real en producción, sin afirmar una mejora de Core Web Vitals.
- [x] **Aclarar imágenes ilustrativas** (`impeccable clarify`): retiradas de Experience el 2026-11-26; no explicaban aportes propios. Se conserva un enlace por empresa, en su nombre, y los archivos originales en `static/jobs/`.

## Siguientes pasadas

- [ ] **Jerarquía y síntesis de Experience** (`impeccable layout` / `clarify`): destacado del rol actual descartado por Lautaro; todos los roles conservan el mismo peso visual. Se mantienen columnas en desktop y apilado en móvil, cuerpo de 16 px, descripciones simplificadas compartidas con el CV y eliminación del subtítulo decorativo. Imágenes ilustrativas retiradas; revisar cómo recuperar interés visual en una iteración posterior.
- [ ] **Spärck como evidencia**: definir con Lautaro problema, aportes, decisiones y artefactos públicos antes de escribir una sección entre Hero y Experience.
- [ ] **Explorar recorte móvil más corto del retrato**: opcional, comparar sin alterar desktop. Experience empieza a unos 1217 px a 390 px de ancho y 1282 px a 320 px.
- [ ] **Polish final** (`impeccable polish`) y repetir audit.

## Evidencia y límites

- Score orientativo: 16/20; no es certificación WCAG ni medición de Core Web Vitals.
- Playwright: ambos temas; anchos 320, 390, 768, 1024 y 1440 px, sin overflow horizontal observado.
- Ancla Experience deja el título visible; no requiere corrección por ahora.
- Colores de empresas en tema claro superan 3:1 para títulos grandes; no reportados como fallo.
- Detector automático sin hallazgos. Pendiente verificación táctil en dispositivo real.
- Verificación del cierre de tipografía/imágenes (2026-11-26): `npm run build`, `npm run check:cv` y detector de Impeccable sobre `Hero.svelte`, todos correctos. Para repetir la comprobación de red, abrir una sesión nueva por tema, filtrar por «portrait» y verificar una sola descarga inicial, la otra al cambiar de tema y una variante mayor al ampliar viewport/densidad.
- Verificación de estructura de Experience (2026-11-26): build, CV y detector correctos; Chromium en ambos temas a 320, 390, 768, 1024 y 1440 px, incluyendo movimiento reducido y emulación táctil móvil. Cinco roles, cinco enlaces corporativos, cero imágenes en la sección, cuerpo de 16 px y sin overflow. El destacado del rol actual se retiró después por decisión de Lautaro. Para repetir: `npm run dev`, abrir `/#experience` y revisar esos estados.
- No modificar ni publicar sin el alcance acordado; no commit/push salvo pedido explícito.
