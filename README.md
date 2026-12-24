# MarTwin — Technology with purpose

Web institucional bilingüe v1.1 con Next.js 16.5.3, React 19.3.1, TypeScript, Tailwind CSS 4 y Motion. Exportación estática; no requiere un servidor de aplicación en producción.

## Desarrollo y validación

Desde la raíz del repositorio, con **Node.js 24.24.0** (`.node-version`):

```sh
npm ci
npm run dev
```

Para verificar exactamente la exportación publicada en Render:

```sh
npm run build
node scripts/check-brand.mjs
npx playwright install --with-deps chromium
npm run test:e2e
```

Playwright inicia automáticamente un servidor local de archivos sobre `out/`, en `127.0.0.1:4173`; no reutiliza otro servidor. Para explorarlo manualmente: `npm run preview`.
`PLAYWRIGHT_BASE_URL` permite apuntar a una URL existente, sin iniciar el servidor local. `PLAYWRIGHT_CHROMIUM_EXECUTABLE` permite usar un ejecutable explícito si es necesario.

## QA y CI

Validación local: instalación, build, marca y **17 pruebas E2E correctas**, con cero fallos/omisiones. Auditoría npm: **0 vulnerabilidades**. Detalles, alcance y límites en [docs/qa/TEST-RESULTS.md](docs/qa/TEST-RESULTS.md).

CI mantiene permisos `contents: read`, caché npm y pruebas; fija revisiones oficiales de checkout/setup-node/upload-artifact con runtime Node 24. Genera reportes HTML/JSON y conserva evidencia incluso ante fallos, durante 7 días. Los reportes locales se generan en `playwright-report/` y `test-results/`; se excluyen de Git.

- [Auditoría técnica](docs/qa/QA-AUDIT.md)
- [Casos de prueba](docs/qa/TEST-CASES.md)
- [Resultados y entrega remota](docs/qa/TEST-RESULTS.md)
- [Deuda técnica](docs/qa/TECHNICAL-DEBT.md)

## Identidad visual

Ver [MarTwin Design System — Dualidad en movimiento](design-system/README.md), contrato compartido de tokens, componentes y motion para los proyectos de la marca.

Se conserva Dualidad v1.1: dos cintas curvas entrelazadas, fuente Inter y paleta aprobada por Martín e Ivonne. Deep Graphite `#081820`, Deep Ocean `#102F40`, Petroleum `hsl(176, 78%, 30.96%)`, Teal `#18C3B8` e Ice White `#F0F6F8`.
HSL 176/78/43 corresponde al Teal; Petroleum tiene una luminosidad distinta. No se alteraron colores, tipografía ni activos de marca.
Las vistas de Ivoiviart y LabNexus siguen identificadas como visualizaciones conceptuales. El formulario prepara, copia y descarga un brief local, y ofrece abrir un correo precargado dirigido a `martwin.innovation@gmail.com`. También hay enlaces directos de correo y LinkedIn. El visitante revisa y envía el mensaje desde su aplicación de correo; no existe envío automático ni almacenamiento de consultas en un backend. Si el cliente de correo no admite el enlace, siguen disponibles copiar y descargar el brief. Las pruebas QA-017 verifican el destinatario, asunto y codificación en ambos idiomas sin enviar mensajes reales.

## Render Static Site

Producción existente: https://martwin-web.onrender.com. Repositorio: https://github.com/mrtinaja/martin-web.

- Build: `npm ci --include=dev && npm run build && node scripts/check-brand.mjs`
- Directorio publicado: `out/`
- Configuración: `render.yaml`; versión Node en `.node-version`. Un `NODE_VERSION` del dashboard tiene prioridad.

El resultado local no equivale a un despliegue nuevo. Consultar el estado del PR, Actions y Render en TEST-RESULTS.md. No se añadieron servicios pagos ni cambios a otros proyectos. MarTwin Agent queda fuera de este repositorio y de esta intervención.
