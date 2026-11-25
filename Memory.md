# MEMORY.md — Diario de Estudio
Memoria del proyecto entre sesiones. Máximo ~50 líneas: resume o elimina lo que ya no aporte.

## Estado actual
- Web 100% terminada y enriquecida con la paleta cromática oficial de Duolingo y la mascota Duo el Búho.
- Tres archivos limpios e independientes: `index.html`, `styles.css` y `app.js`.
- Interfaz altamente expresiva con botones táctiles 3D que se presionan (efecto pop/click), tarjetas con bordes marcados y mascota SVG reactiva al estado de la racha.

## Decisiones (y por qué)
- Paleta cromática oficial de Duolingo: Verde `#58CC02` con sombra `#46A302`, Naranja fuego `#FF9600` / `#E58500`, Amarillo corona `#FFC800` y Azul gema `#1CB0F6`.
- Búho Duo vectorial puro (SVG inline): Funciona sin conexión, no depende de imágenes externas ni servidores, escala con nitidez y permite cambiar de expresión según el estado de la racha.
- Botones táctiles 3D (`border-bottom: 4px solid ...` y `translateY(4px)` al pulsar): Aportan la satisfacción y dinamismo lúdico característico de Duolingo.
- Modo oscuro estilo "Night Owl" (`#131F24` / `#1B2A32`): Diseñado específicamente para no desentonar con la expresividad de los colores de la marca.

## Aprendizajes y errores a evitar
- Los SVGs incrustados dinámicamente deben mantener `aria-hidden="true"` si son decorativos para no generar ruido en lectores de pantalla.
- Usar variables `--duo-*` con un mapeo semántico desacoplado en CSS permite alternar temas sin romper los contrastes.

## Próximos pasos
- El usuario revisa y disfruta de la interfaz expresiva de Diario de Estudio.
