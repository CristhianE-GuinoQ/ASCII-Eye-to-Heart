# ASCII EYE TO HEART

**Created by CristhianG** · Adaptación web

Un ojo de caracteres ASCII se abre, sigue el puntero y se deshace en un campo de partículas. Los fragmentos forman un corazón que late mientras una estrella fugaz lo atraviesa y desplaza temporalmente sus caracteres.

![Demostración real de la animación ASCII del ojo al corazón](assets/preview/crimson-eye-preview.gif)

El GIF muestra la composición de escritorio, que se conserva en esta edición. Es una captura real en Chrome, no una demostración de la disposición vertical. La aplicación dibuja la escena en tiempo real con Canvas 2D; **no reproduce el GIF ni un vídeo**.

## Probar en Windows

1. Descarga el ZIP y selecciona **Extraer todo**. Mantén juntos los archivos.
2. Abre **`START-WINDOWS.bat`**. El lanzador busca Chrome o Edge y, si no encuentra ninguno en las rutas habituales, usa el navegador predeterminado.
3. También puedes abrir **`index.html`** directamente con Chrome o Edge, sin usar el lanzador.

No necesitas servidor, conexión a Internet, Python, Node.js, administrador ni instalaciones adicionales para la versión web. Mueve el puntero sobre el ojo, o toca el Canvas, para orientar la mirada antes del acercamiento. **Espacio** pausa o reanuda la escena; **R** reinicia.

## Probar en móvil o tablet

Abre la página en el navegador. En vertical, el ojo se ajusta al ancho y el fondo de estrellas aprovecha la altura; el corazón se amplía sin deformarse. También puedes girar el dispositivo durante la animación. Toca y desliza el dedo sobre la escena para guiar la mirada antes del acercamiento. Al soltarlo, la mirada vuelve suavemente a su movimiento automático.

- **Iluminación y contraste:** el iris, la pupila y los párpados conservan la paleta original.
- **Partículas y fugaces:** la estela desplaza durante un instante los caracteres del corazón.
- **Transformación y latido:** la secuencia y sus tiempos no cambian con la orientación.

## Qué incluye

| Ruta | Función |
|---|---|
| `index.html` | Entrada y Canvas de la experiencia. |
| `style.css` | Fondo negro y Canvas adaptable a pantalla completa. |
| `eye.js` | Motor editable: ojo, paleta, texturas generativas, partículas, estrellas, transformación y latido. |
| `assets/preview/` | GIF de demostración; no interviene en la ejecución. |
| `docs/` | Arquitectura, funcionamiento, modificación y verificación. |
| `original-python/` | Programa original en Python, separado y opcional, con su licencia y requisitos propios. |

La apertura dura **2,20 s**. La velocidad oficial de **1,05×** se aplica al tramo narrativo posterior, no a la apertura ni al ritmo del latido final. Para editar, consulta la [guía de modificación](docs/MODIFICATION-GUIDE.md) y la [arquitectura](docs/ARCHITECTURE.md). Consulta también el [informe de verificación](docs/VERIFICATION.md).

## Subir el proyecto a GitHub

1. Crea el repositorio y sube el **contenido** de la carpeta extraída, no el ZIP. Deja `index.html`, `README.md` y `.nojekyll` en la raíz. Conserva los avisos de licencia y las carpetas.
2. Si quieres habilitar Pages, en **Settings → Pages** selecciona la publicación desde una rama, elige **`main`** (o la rama donde subiste los archivos) y **`/(root)`**, y guarda.
3. Cuando termine el despliegue, abre el enlace que indique Pages. La aplicación no requiere compilación ni paquetes. Revisa la visibilidad de Pages antes de activarlo; no des por hecho que el sitio será privado.

[Guía oficial de configuración de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Créditos y licencia

El crédito de la adaptación web no sustituye la autoría del código original. Se conservan el [aviso MIT de la adaptación](LICENSE.txt) y la [licencia del original](original-python/LICENSE). Consulta el [informe de seguridad y licencias](LICENSE-NOTICE.md) para la procedencia de cada componente.
