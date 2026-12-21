# Deuda técnica y verificaciones pendientes

| Prioridad | Pendiente | Alcance / decisión |
|---|---|---|
| Alta | Publicar rama, abrir PR y ejecutar CI remoto | La validación local no sustituye un nuevo run en GitHub. No se hizo force push ni merge a main. Estado de acceso en TEST-RESULTS.md. |
| Alta | Verificar deploy automático y commit en Render | Requiere seleccionar el workspace correcto. La comprobación HTTP 200 corresponde a la versión ya publicada. |
| Media | Auditoría WCAG con herramientas especializadas y lector de pantalla | La suite actual cubre landmarks, labels, imágenes, foco, teclado y responsive; no certifica conformidad WCAG. |
| Media | Firefox/WebKit y dispositivos reales | Chromium es el navegador ejecutado. No afirmar cobertura de otros motores. |
| Media | Versiones mayores diferidas | @types/node 26, lucide-react 1, motion 15 y TypeScript 7 requieren una migración separada. No son vulnerabilidades detectadas por npm audit en esta revisión. |
| Media | Canal corporativo de contacto | El formulario prepara un brief local. Envío real sigue pendiente; incorporar backend o tercero exige una decisión de producto y privacidad. |
| Baja | Aprobación visual final v1.1 | El código, las fuentes y los activos aprobados se conservaron. Los checks de marca no sustituyen la revisión de Martín e Ivonne. |
| Baja | Aclarar referencia cromática en guía de marca | HSL 176/78/43 corresponde al Teal; Petroleum 30.96% es un token distinto. No se cambió ningún color. |
| Baja | script start heredado | Sigue invocando next dev. Para revisar la exportación estática usar npm run preview; Render sirve out/ y no usa start. |
| Informativa | Aviso NO_COLOR/FORCE_COLOR del entorno de pruebas | Se conserva en logs. Proviene de variables del entorno y Playwright, no de la aplicación; no se suprimió. |
