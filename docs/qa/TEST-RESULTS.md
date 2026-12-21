# Resultados de validación

Fecha: 2026-12-21. Rama: `chore/martwin-ci-qa-hardening`. Base: `31360ee`.
Entorno: Windows 10, Node 24.24.0 aislado, npm 11.12.1, Chromium 161 / Playwright 1.66.1.

| Comprobación | Resultado | Evidencia |
|---|---|---|
| npm ci con Node 24 | Correcto | evidence/npm-ci.log |
| npm outdated | Exit 1 esperado al detectar cuatro versiones mayores; ninguna actualización dentro del rango pendiente | evidence/npm-outdated.json |
| npm audit | Exit 0; vulnerabilidades info/baja/media/alta/crítica: 0 | evidence/npm-audit.json |
| npm run build | Correcto; out/index.html y exportación estática generados | evidence/build-final.log |
| node scripts/check-brand.mjs | Correcto | evidence/brand-final.log |
| npx playwright install --with-deps chromium | Correcto; paquetes para Windows | Navegadores de Playwright instalados; sin dependencias apt necesarias en Windows |
| npm run test:e2e | **17 correctas, 0 fallidas, 0 omitidas, 0 inestables** | evidence/final-test-summary.json; playwright-report/index.html; test-results/results.json |
| Compatibilidad de runtime y dependencias | Correcta según engines/peers y ejecución efectiva | evidence/runtime-compatibility.json |
| Acciones oficiales | checkout 7.0.1, setup-node 7.2.0 y upload-artifact 7.0.2 declaran node24 | evidence/action-runtimes.json |
| Marca | Sin diff en public/, design-system/, app/globals.css y fuentes | git diff; brand-final.log |
| Producción existente | HTTP 200 y contenido MarTwin | evidence/production-http.json |

Duración de la suite final: 40.0 segundos. Sin reintentos.

## Diagnóstico y correcciones

Primera suite ampliada: 12 correctas, 5 fallidas, 0 omitidas. Tres fallos reproducen problemas del producto (QA-010/011: espacios de formulario; QA-012: Escape). Dos corresponden a selectores nuevos demasiado estrictos: texto del label del select y coincidencia con el anunciador de rutas de Next. Se corrigieron los selectores sin relajar las aserciones funcionales.
La suite completa se repitió tras corregir el producto: las 17 ejecuciones pasaron.
La ejecución inicial está resumida en evidence/initial-test-summary.json; el log completo queda en evidence/tests-initial.log. Capturas, videos, trazas y HTML de esa ejecución se conservaron además en el paquete local de evidencias iniciales.

## Advertencias conservadas

- El build inicial advirtió sobre un package-lock.json externo a este repositorio. Se delimitó la raíz de Turbopack; el build final ya no emite ese aviso.
- Playwright registra el conflicto heredado entre NO_COLOR y FORCE_COLOR. Es una advertencia del entorno, no un error de consola de la página. No se ocultó.
- QA-002: la configuración de CI ya usa runtimes node24. La eliminación de la advertencia en GitHub necesita un run nuevo de la rama publicada; no está declarada como verificada remotamente.

## Entrega remota

Estado de commits, push, PR, nuevo run de Actions y Render: se completará con la comprobación final de acceso. No se modificó main ni se desplegó esta rama durante las verificaciones locales.
