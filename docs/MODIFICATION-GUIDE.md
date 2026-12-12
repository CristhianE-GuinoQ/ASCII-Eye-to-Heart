# Guía de modificación

| Quiero cambiar… | Dónde mirar |
|---|---|
| Estructura o accesibilidad | `index.html`, elemento `canvas` y descripción accesible. |
| Tamaño del Canvas y fondo | `style.css`; el cálculo de la rejilla está en `resize()` de `eye.js`. |
| Tiempos de apertura y parpadeo | `T_OPEN`, `T_OPEN_D`, `T_BLINK`. La duración de la interferencia de entrada es independiente. |
| Velocidad narrativa | `data-story-rate` en `index.html` y la aplicación de la rampa en `storyTime()`. |
| Paleta, contorno, iris y párpados | Tabla de colores y máscaras en `draw()`. |
| Forma del corazón, latido y fugaces | `nebula()`, `heartBeat()`, `shootingStar()` y `starscape()`. |

Guarda una copia antes de editar. Prueba con el archivo local, revisa la secuencia completa y verifica el resultado tanto en una ventana ancha como en una estrecha.
