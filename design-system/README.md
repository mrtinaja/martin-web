# MarTwin Design System — Dualidad en movimiento (v1.3, propuesta)

MarTwin es una firma visual, no una plantilla: tecnología con propósito, profundidad, precisión y una sensación de continuidad. Los productos propios comparten fundamentos; cada proyecto conserva su contenido y jerarquía.

## Identidad fija
- **Paleta:** Graphite #081820, Ocean #102F40, Petroleum hsl(176, 78%, 30.96%), Teal #18C3B8 (176°/78%/43%) e Ice #F0F6F8. Aprobada por Martín e Ivonne. Usar Teal para acciones, luz y énfasis; no como fondo saturado por defecto.
- **Tipografía:** Inter, pesos 400/500/600/700. Titulares de alto contraste y ritmo editorial; cuerpo legible, sin saturar con mayúsculas.
- **Forma:** cinta entrelazada oficial, visualización en profundidad, luz y órbitas discretas. No deformar el activo de marca. Escenario máximo de 176 px desktop / 152 px móvil, profundidad discreta de 3 px por cara, sin órbitas de gran escala. Los controles son iconos accesibles, revelados al interactuar; en táctil, pausa discreta visible; restablecer solo después de rotación manual. Las luces y sombreados son variantes materiales, no nuevos colores primarios.
- **Movimiento:** una curva de aceleración propia, apariciones cortas al entrar en pantalla, microinteracciones con intención y un giro autónomo de 24 s con torsión. Inspiración Möbius/infinito; no es una superficie matemática de una sola cara. Se puede pausar y manipular mediante mouse, touch o teclado. Sin giro automático con movimiento reducido.
- **Composición:** asimetría controlada, contraste, espacio generoso y jerarquías; el contenido decide el layout. Evitar tarjetas idénticas en todas las superficies, neón excesivo y efectos que dificulten el uso.

## Reutilización
- `tokens.json` es el contrato de valores; `tokens.css` expone variables CSS compatibles con cualquier frontend. Mantener sincronizados.
- `presets.ts` conecta los tokens con React/Motion.
- `components/MarTwinSculpture.tsx`: símbolo 3D autónomo, con pausa, arrastre y restablecimiento. Requiere el activo original en `/martwin-mark.svg`, React y Lucide.
- `components/MarTwinReveal.tsx`: entradas compartidas sensibles a movimiento reducido; requiere Motion.
- `experience.css`: estilos de firma y patrones editoriales compartidos de la web de referencia. Importar después de estilos base. La web institucional aporta los estilos base y su composición; adaptar el layout al producto.
- La web MarTwin es la implementación de referencia. Próximo paso: extraer un paquete interno independiente del framework y un catálogo visual de componentes, sin copiar la web institucional en otros proyectos.

## Criterios de QA
Contraste y foco visibles; responsive; teclado, touch y preferencias de movimiento; no bloquear navegación ni scroll. Verificar la firma en CI y revisar visualmente cada producto antes de publicar. Las modificaciones de paleta, tipografía o símbolo requieren aprobación de marca.

- `components/MarTwinSidebar.tsx`: dock flotante de 58 px con iconografía Lucide, etiquetas al hover/foco, microprofundidad y drawer móvil. Integra el indicador de sección activa; conserva navegación accesible y los controles de foco del host.
- [Prompt maestro de marca y continuidad](PROMPT-MAESTRO.md): para aplicar esta identidad a otros productos o cambiar de cuenta sin perder contexto.

## Cinta de Möbius real (WebGL)
`public/moebius.html` es una escena autónoma Three.js con geometría paramétrica (R=1.72, w=.64, 192×24), normales analíticas, material DoubleSide y borde único recorrido de u=0 a 4π. El giro de 180° del ancho al cerrar u=2π es una propiedad de la geometría, no una simulación CSS. La escena usa iluminación 3D, giro continuo, pausa, arrastre y teclado. Se detiene fuera de pantalla y respeta movimiento reducido. La portada **no carga la demo**: `MarTwinDimensionalStage` muestra exclusivamente el símbolo oficial CSS, girando con cuatro capas de profundidad; pausa fuera de pantalla y en pestañas en segundo plano. La escena matemática queda disponible de forma independiente en `/moebius.html` para docencia o exploración. No cargar Three.js, Canvas ni iframe en la portada. Three.js 0.188.0 está fijado en el lockfile; `scripts/prepare-three.mjs` copia sus módulos MIT a `public/vendor/three/` en dev/build. El HTML independiente funciona vía CDN cuando se abre como archivo local. Si WebGL está bloqueado o Three.js tarda demasiado en cargar, la misma superficie paramétrica se proyecta en CPU con Canvas 2D, iluminación calculada y ordenamiento por profundidad; mantiene giro, controles y borde único. El modo opcional \`?renderer=canvas\` permite forzar el fallback para QA y docencia.
