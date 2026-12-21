# Casos de prueba

Precondiciones comunes: instalación reproducible con Node 24.24.0, build estático y Chromium de Playwright disponibles; ejecutar desde la raíz del repositorio. Cada test inicia contexto limpio, salvo la persistencia verificada dentro del propio caso. Las pruebas no envían consultas a terceros.

| ID | Prioridad | Precondición particular | Pasos | Resultado esperado | Resultado obtenido / estado | Evidencia |
|---|---|---|---|---|---|---|
| QA-001 | Alta | Historial público accesible | Consultar runs anterior/corregido y diff 31360ee | Fallo previo y corrección verificables | Confirmado históricamente; no se reejecutó el commit anterior | ci-history.json |
| QA-002 | Alta | Revisiones oficiales disponibles | Inspeccionar los action.yml fijados en CI | Todas las acciones declaran node24 | Correcto local y remoto; runs push/PR exitosos, cero anotaciones | action-runtimes.json; ci-hardening-runs.json |
| QA-003 | Alta | Sin idioma guardado | Cargar seis secciones, cambiar a EN, recargar | Secciones presentes, html.lang=en y persistencia | Correcto | site.spec.ts: all six sections |
| QA-004 | Alta | Formulario vacío | Completar consulta y descargar brief | Resultado visible y nombre MarTwin-brief.txt | Correcto | site.spec.ts: brief preparation |
| QA-005 | Alta | 390×844 | Abrir menú y navegar a Servicios | Menú cerrado y sin desbordamiento | Correcto | site.spec.ts: mobile menu |
| QA-006 | Alta | 320×844 | Ver logo, símbolo, favicon y token Teal | Identidad v1.1 y ancho correcto | Correcto | site.spec.ts: brand v1.1 |
| QA-007 | Alta | Preferencia EN precargada | Hidratar/recargar; cambiar a ES y abrir otra pestaña del contexto | Traducción, lang y preferencia coherentes; sin error de hidratación | Correcto | regressions.spec.ts, reporte JSON |
| QA-008 | Media | Storage no disponible | Cargar y cambiar ES/EN | Español inicial y cambio operativo sin error JS | Correcto | regressions.spec.ts, consola vigilada |
| QA-009 | Alta | Campos vacíos/correo inválido | Intentar preparar consulta | Validación nativa bloquea resultado y enfoca campo inválido | Correcto | regressions.spec.ts |
| QA-010 | Alta | Nombre/mensaje solo espacios | Preparar, corregir nombre, corregir mensaje, repetir | No crear brief vacío; corrección posterior permitida | Correcto tras corrección | inicial: fallo reproducido; final: correcto |
| QA-011 | Alta | Datos con espacios externos | Preparar, descargar y leer archivo; vigilar solicitudes | Datos recortados, saltos de línea conservados, sin POST | Correcto tras corrección | inicial: fallo reproducido; final: correcto |
| QA-012 | Media | Menú móvil abierto | Presionar Escape | Cierra y devuelve foco al disparador | Correcto tras corrección | inicial: fallo reproducido; final: correcto |
| QA-013 | Alta | Anchos 320/390/768/1440 | Cargar, comprobar marca/ancho y recorrer contacto | Controles visibles y sin scroll horizontal | Cuatro ejecuciones correctas | Capturas adjuntas al reporte HTML |
| QA-014 | Alta | Exportación estática | Resolver cada ancla y pedir cada imagen | Destinos únicos, HTTP correcto, imágenes cargadas | Correcto | regressions.spec.ts |
| QA-015 | Media | Teclado disponible | Tab/Enter en salto al contenido, revisar landmarks/labels/alt | Acceso por teclado y semántica básica | Correcto; selector de label ajustado tras diagnóstico | regressions.spec.ts |
| QA-016 | Media | EN y portapapeles denegado | Preparar consulta, intentar copiar | Mensaje localizado y brief todavía accesible | Correcto; alert acotado al resultado para evitar el anunciador de Next | Captura y reporte HTML |

Los IDs QA-003 a QA-006 corresponden a las cuatro pruebas existentes, conservadas. QA-013 se parametriza en cuatro anchos. Total E2E: 17 ejecuciones; QA-001 y QA-002 son verificaciones de historial/configuración, no pruebas E2E adicionales.
