# MarTwin — Technology with purpose

Sitio corporativo inicial bilingüe, basado en Next.js, React, TypeScript, Tailwind CSS 4 y Motion. Exportación estática (`out/`), apta para hosting estático.

## Infraestructura
- Desarrollo: `npm install` y `npm run dev`.
- Build: `npm run build`. Directorio de publicación: `out`.
- Render Static Site: build `npm ci --include=dev && npm run build && node scripts/check-brand.mjs`, publish directory `out`. Configuración incluida en render.yaml; Node.js 24.24.0 en .node-version.
- Tests: `npx playwright install chromium`, `npm run test:e2e`.

## Decisiones de identidad
- Deep Graphite #081820, Deep Ocean #102F40, Petroleum hsl(176,78%,30.96%), MarTwin Teal #18C3B8 e Ice White #F0F6F8.
- Inter, contrastes oscuros, diseño responsive y animaciones respetando reducción de movimiento.
- Identidad v1.1: propuesta 3, Dualidad, seleccionada por Martín. El símbolo anterior de geometría angular queda sustituido por dos cintas curvas entrelazadas; SVG reconstruido manualmente a partir de la referencia (no copia píxel a píxel). Lockups y variantes en public/brand; tokens compartidos en design-system. Revisión visual final de la implementación pendiente.
- Portfolio de iniciativas propias (Ivoiviart y LabNexus). Las visualizaciones son conceptuales y no capturas reales.
- El contacto prepara un brief local, copiable y descargable: no envía ni almacena datos. Pendiente configurar el correo de empresa o endpoint de contacto.
- Artefacto de migración independiente: sin configuración específica de ChatGPT Sites. GitHub externo, Render y dominio corporativo pendientes.

## Publicación independiente
1. Repositorio público inicial: mrtinaja/martin-web. No almacenar credenciales.
2. En Render, crear un Static Site desde ese repositorio (o importar render.yaml como Blueprint, verificando que solo incluya un sitio estático).
3. No contratar instancias, bases de datos ni dominios pagos. Verificar cuotas y límites de uso del workspace.
4. Confirmar el primer deploy y la URL asignada; compartir solo luego de las pruebas.

## Verificación inicial
- Build estático de Next.js y chequeo TypeScript: correctos.
- Navegador de revisión: cambio ES/EN y formulario de preparación del brief verificados.
- Playwright: cuatro tests implementados (incluida integración de marca); ejecución local bloqueada antes del inicio por ausencia del ejecutable de Chromium en el entorno. CI preparada para GitHub, no ejecutada.
- WCAG 2.2 AA: objetivo de diseño; auditoría formal pendiente.

