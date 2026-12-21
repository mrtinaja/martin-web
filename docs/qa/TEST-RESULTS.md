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

Duración de la suite final: 47.1 segundos. Sin reintentos.

## Diagnóstico y correcciones

Primera suite ampliada: 12 correctas, 5 fallidas, 0 omitidas. Tres fallos reproducen problemas del producto (QA-010/011: espacios de formulario; QA-012: Escape). Dos corresponden a selectores nuevos demasiado estrictos: texto del label del select y coincidencia con el anunciador de rutas de Next. Se corrigieron los selectores sin relajar las aserciones funcionales.
La suite completa se repitió tras corregir el producto: las 17 ejecuciones pasaron.
La ejecución inicial está resumida en evidence/initial-test-summary.json; el log completo queda en evidence/tests-initial.log. Capturas, videos, trazas y HTML de esa ejecución se conservaron además en el paquete local de evidencias iniciales.

## Advertencias conservadas

- El build inicial advirtió sobre un package-lock.json externo a este repositorio. Se delimitó la raíz de Turbopack; el build final ya no emite ese aviso.
- Playwright registra el conflicto heredado entre NO_COLOR y FORCE_COLOR. Es una advertencia del entorno, no un error de consola de la página. No se ocultó.
- QA-002: verificado remotamente. Los runs de push y PR finalizaron correctamente con cero anotaciones de checks, incluida la advertencia anterior de Node 20.

## Entrega remota

- Rama publicada: `chore/martwin-ci-qa-hardening`.
- Commit funcional: `1ab4b679b86b4439d9ec2590a8938bfe71f9a929`.
- Commit de CI y QA: `61732fe6db694dd56189167f191f70bb72e66a21`.
- [PR #1 abierto hacia main](https://github.com/mrtinaja/martin-web/pull/1).
- [CI de push exitoso](https://github.com/mrtinaja/martin-web/actions/runs/50862510460) y [CI del PR exitoso](https://github.com/mrtinaja/martin-web/actions/runs/50862877538), ambos sobre `61732fe`.
- Ambos jobs `verify` completos y sin anotaciones; artefactos Playwright publicados y no expirados al consultar. Evidencia: `evidence/ci-hardening-runs.json`.
- Render verificado en el workspace confirmado: Static Site martwin-web, rama main, auto-deploy habilitado al recibir commits, build y publicación out correctos. Deploy dep-dckko859el5s73d2f7eg en estado live, commit 31360ee; HTTP 200. Previews de PR deshabilitadas. Esta rama aún no está desplegada. Evidencia: evidence/render-verification.json.

No se hizo merge, force push ni cambios en main. La actualización documental posterior no modifica la implementación validada. La comprobación del último commit de documentación se informa en la entrega final.

## Revisión adicional de SonarCloud

El control de calidad del PR aprobó, con siete observaciones iniciales (cinco menores y dos mayores de mantenibilidad, no vulnerabilidades de npm). Se revisaron los siete hallazgos: lectura explícita de valores string de FormData, mensaje localizado extraído de condición anidada, claves de listas basadas en contenido y matcher web de Playwright con espera. También se estabilizó la clave de las opciones del formulario. No se ignoraron reglas.
Build y marca repetidos correctamente; suite completa repetida: **17 correctas, 0 fallidas, 0 omitidas**, 47.1 segundos. El estado del análisis remoto posterior se informa en la entrega final; no se da por eliminado un hallazgo remoto hasta comprobarlo.
