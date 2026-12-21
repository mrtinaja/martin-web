# Auditoría técnica y QA de MarTwin

Fecha: 2026-12-21. Alcance: `mrtinaja/martin-web`, web institucional v1.1. Rama: `chore/martwin-ci-qa-hardening`.

## Estado inicial confirmado

Checkout limpio de `main`, commit `31360eea315dd44226740f2a6b5a51823bd91d0b`.
Cuatro pruebas Playwright; CI con checkout/setup-node v4; sin publicación de evidencias.
Node fijado en `.node-version`: 24.24.0. El equipo tenía Node 22.15.1; se preparó Node 24.24.0 aislado, sin cambiar el runtime global.

### QA-001 — Fallo inicial de CI y corrección histórica

La API pública confirma fallo del [run 50838893584](https://github.com/mrtinaja/martin-web/actions/runs/50838893584) en `18269a7` y éxito del [run 50839456228](https://github.com/mrtinaja/martin-web/actions/runs/50839456228) en `31360ee`.
El diff del segundo commit incorpora el estado `ready` para restauración/persistencia del idioma y normaliza a minúsculas la comparación del color CSS. No se volvió a ejecutar el commit antiguo: la conclusión histórica se apoya en la API y en el diff, no en una reproducción inventada.
Evidencias: `evidence/ci-history.json`, `evidence/ci-run-reported.json`.

### QA-002 — Runtime Node.js 20 de GitHub Actions

La anotación warning del run exitoso se verificó por la API de checks; confirma que checkout@v4 y setup-node@v4 apuntan a Node 20 y el runner fuerza Node 24. Evidencia: `evidence/ci-baseline-jobs.json`. Se sustituyen las acciones v4 por revisiones oficiales inmutables que declaran `using: node24`:

| Acción | Versión | Revisión |
|---|---|---|
| actions/checkout | 7.0.1 | 3d3c42e5aac5ba805825da76410c181273ba90b1 |
| actions/setup-node | 7.2.0 | 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce |
| actions/upload-artifact | 7.0.2 | cf430e030ddbb5b0abf93d22962f4752f3646cd9 |

Se verificaron releases y `action.yml` de los repositorios oficiales. Los runs nuevos de push y PR finalizaron correctamente y la API de checks devolvió cero anotaciones: la advertencia de Node 20 ya no aparece. No se usa una variable para ocultar avisos.
Evidencia: `evidence/action-runtimes.json` y `evidence/ci-hardening-runs.json`.

## Correcciones y controles

- El formulario rechaza nombre/mensaje compuestos solo por espacios, permite corregirlos y recorta espacios externos al generar el brief.
- Escape cierra el menú móvil y devuelve el foco al botón; se explicita su relación con la navegación mediante `aria-controls`.
- Playwright prueba `out/` con un servidor local de archivos, sin backend de aplicación ni servicios externos.
- Reportes HTML/JSON y capturas, videos y trazas ante fallos; capturas representativas también en casos exitosos. CI conserva evidencias incluso si una prueba falla, durante 7 días.
- `contents: read`, credenciales de checkout no persistidas, caché npm conservada, límite de ejecución de 20 minutos, cero reintentos para no ocultar inestabilidad.
- Se fija el runtime del proyecto a `>=24.24.0 <25`; `.node-version` se conserva exactamente.
- Se especifica la raíz de Turbopack para eliminar el aviso local de lockfile externo al repositorio. No se cambió el bundler.

## Dependencias y seguridad

`npm ci` ejecutado con Node 24.24.0. `npm audit`: 0 vulnerabilidades de todos los niveles. No corresponde aplicar `npm audit fix`; no se ejecutó `--force`.
Next 16.5.3, React/React DOM 19.3.1, TypeScript 5.9.3, Tailwind 4.3.5 y Playwright 1.66.1 cumplen sus engines/peer dependencies bajo Node 24.
`npm outdated` detectó únicamente saltos mayores fuera de los rangos actuales: @types/node 26, lucide-react 1, motion 15 y TypeScript 7. Se difieren para no introducir migraciones innecesarias.
Se conservaron versiones, URLs de paquetes y metadatos opcionales de plataforma del lockfile; solo se añadió `engines` en su raíz.
`.gitignore` excluye `.env*`, node_modules, exportación, cachés y reportes generados. No se incorporaron credenciales ni variables secretas al frontend.

## Identidad v1.1

Sin cambios en `public/`, `design-system/`, `app/globals.css` ni fuentes. El chequeo de marca pasó.
La referencia HSL(176°, 78%, 43%) corresponde, por redondeo sRGB, a Teal `#18C3B8`; Petroleum es el tono distinto HSL(176°, 78%, 30.96%). No se trató la diferencia de luminosidad entre ambos tokens como un error a corregir unilateralmente.
Los ratios del archivo de contraste no equivalen a una auditoría WCAG completa: Teal sobre Ice White requiere atención si se incorpora como texto pequeño en futuras pantallas.

## Render

`render.yaml` conserva un único Static Site, build `npm ci --include=dev && npm run build && node scripts/check-brand.mjs`, publicación `out/`.
[Render admite `.node-version`](https://render.com/docs/node-version); un eventual `NODE_VERSION` configurado en el dashboard tiene prioridad y requiere comprobación del servicio.
La URL pública respondió HTTP 200 durante la auditoría. Eso valida disponibilidad del despliegue existente, no la publicación de esta rama ni su comportamiento completo.
No se crearon recursos, no se contrataron servicios y no se modificaron otros proyectos. El workspace confirmado muestra auto-deploy activo sobre main y el deploy dep-dckko859el5s73d2f7eg live en 31360ee. Build/publicación coinciden con render.yaml; previews de PR deshabilitadas. No se cambiaron ajustes. Evidencia: `evidence/render-verification.json`. Un posible override NODE_VERSION del dashboard no se inspeccionó; no se recuperaron valores de variables de entorno.
