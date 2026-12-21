# Deuda técnica y verificaciones pendientes

| Prioridad | Pendiente | Alcance / decisión |
|---|---|---|
| Alta | Revisar y fusionar PR #1 antes de liberar | Rama publicada y CI remoto de push/PR exitoso sin anotaciones. Merge y publicación de la rama en producción todavía no realizados. |
| Alta | Verificar nuevo deploy tras eventual merge | Servicio y auto-deploy comprobados; producción live en 31360ee. La rama del PR no se despliega porque main no cambió y los previews están desactivados. |
| Media | Auditoría WCAG con herramientas especializadas y lector de pantalla | La suite actual cubre landmarks, labels, imágenes, foco, teclado y responsive; no certifica conformidad WCAG. |
| Media | Firefox/WebKit y dispositivos reales | Chromium es el navegador ejecutado. No afirmar cobertura de otros motores. |
| Media | Versiones mayores diferidas | @types/node 26, lucide-react 1, motion 15 y TypeScript 7 requieren una migración separada. No son vulnerabilidades detectadas por npm audit en esta revisión. |
| Media | Canal corporativo de contacto | El formulario prepara un brief local. Envío real sigue pendiente; incorporar backend o tercero exige una decisión de producto y privacidad. |
| Baja | Aprobación visual final v1.1 | El código, las fuentes y los activos aprobados se conservaron. Los checks de marca no sustituyen la revisión de Martín e Ivonne. |
| Baja | Aclarar referencia cromática en guía de marca | HSL 176/78/43 corresponde al Teal; Petroleum 30.96% es un token distinto. No se cambió ningún color. |
| Baja | script start heredado | Sigue invocando next dev. Para revisar la exportación estática usar npm run preview; Render sirve out/ y no usa start. |
| Informativa | Aviso NO_COLOR/FORCE_COLOR del entorno de pruebas | Se conserva en logs. Proviene de variables del entorno y Playwright, no de la aplicación; no se suprimió. |
