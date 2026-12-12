# ASCII EYE TO HEART

**Created by CristhianG** · Adaptación web

Un ojo de caracteres ASCII se abre, sigue el puntero y se deshace en un campo de partículas. Los fragmentos forman un corazón que late mientras una estrella fugaz lo atraviesa y desplaza temporalmente sus caracteres.

<p align="center">
  <img src="assets/preview/crimson-eye-preview.gif" alt="Demostración de ASCII Eye to Heart" width="100%">
</p>

<p align="center">
  <a href="https://cristhiane-guinoq.github.io/ASCII-Eye-to-Heart/"><strong>VISUALIZAR EXPERIENCIA INTERACTIVA</strong></a>
</p>

## Sobre el proyecto

ASCII Eye to Heart es una experiencia visual interactiva desarrollada con Canvas 2D y caracteres ASCII.

El proyecto representa una transformación progresiva: un ojo cobra vida, sigue el movimiento del puntero y se descompone en partículas. Posteriormente, sus fragmentos se reúnen para formar un corazón animado que late mientras estrellas fugaces atraviesan su estructura.

La experiencia combina programación, arte ASCII, iluminación, movimiento y efectos visuales en una composición digital.

## Características

- **Ojo ASCII interactivo:** apertura, seguimiento del puntero y movimiento de la mirada.
- **Iluminación y contraste:** detalles del iris, pupila, cejas y párpados.
- **Partículas:** dispersión y movimiento de caracteres.
- **Estrellas fugaces:** trayectorias dinámicas y estelas luminosas.
- **Interacción con el corazón:** desplazamiento temporal de los caracteres al atravesarlo.
- **Transformación:** formación progresiva del corazón a partir de los fragmentos del ojo.
- **Latido final:** animación que mantiene vivo el corazón.

## Qué incluye

| Ruta | Función |
|---|---|
| `index.html` | Entrada principal y Canvas de la experiencia. |
| `style.css` | Fondo, presentación y adaptación del Canvas a la pantalla. |
| `eye.js` | Motor editable: ojo, paleta, texturas generativas, partículas, estrellas, transformación y latido. |
| `assets/preview/` | GIF de demostración de la animación. |
| `python/` | Programa original en Python, separado y opcional, con su licencia y requisitos propios. |
| `docs/` | Arquitectura, funcionamiento, modificación y verificación del proyecto. |
| `README.md` | Presentación e información general del proyecto. |
| `CHANGELOG.md` | Historial de cambios. |
| `START-WINDOWS.bat` | Lanzador para ejecutar la experiencia en Windows. |
| `.gitignore` | Exclusión de archivos innecesarios del control de versiones. |
| `.nojekyll` | Configuración para la publicación mediante GitHub Pages. |
| `LICENSE.txt` | Aviso de licencia de la adaptación web. |
| `LICENSE-NOTICE.md` | Información sobre autoría, procedencia y licencias. |

## Animación y tiempos

La apertura del ojo dura **2,20 segundos**.

La velocidad oficial de **1,05×** se aplica al tramo narrativo posterior, sin alterar la duración de la apertura ni el ritmo del latido final.

La secuencia conserva sus efectos, geometría, iluminación y comportamiento visual originales.

## Documentación

El proyecto incluye documentación técnica para consultar su estructura y comprender su funcionamiento.

- [Arquitectura del proyecto](docs/ARCHITECTURE.md)
- [Funcionamiento de la animación](docs/HOW-IT-WORKS.md)
- [Guía de modificación del código](docs/MODIFICATION-GUIDE.md)
- [Informe de verificación](docs/VERIFICATION.md)

## Subir el proyecto a GitHub

Para conservar y compartir el código fuente:

1. Crea un repositorio en GitHub.
2. Sube el contenido de la carpeta del proyecto, no solamente el archivo ZIP.
3. Mantén `index.html`, `README.md` y `.nojekyll` en la raíz.
4. Conserva todas las carpetas, recursos y avisos de licencia.
5. Si deseas publicar la experiencia mediante GitHub Pages, entra en **Settings → Pages**.
6. Selecciona la publicación desde una rama, elige `main` y la carpeta `/(root)`, y guarda.
7. Una vez finalizado el despliegue, podrás acceder a la experiencia mediante la dirección proporcionada por GitHub Pages.

La publicación mediante GitHub Pages depende de la configuración y visibilidad del repositorio. Revisa sus condiciones antes de habilitarla.

[Guía oficial de configuración de GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Créditos y licencia

**Created by CristhianG**

El crédito de la adaptación web no sustituye la autoría del código original.

Se conservan los avisos correspondientes:

- [Licencia MIT de la adaptación web](LICENSE.txt).
- [Licencia del programa original en Python](python/LICENSE).
- [Avisos de seguridad, procedencia y licencias](LICENSE-NOTICE.md).

Consulta los archivos de licencia para conocer las condiciones de uso y redistribución de cada componente.

---

<p align="center">
  <strong>ASCII EYE TO HEART</strong><br>
  <em>An ASCII Visual Experience</em><br><br>
  Created with passion by <strong>CristhianG</strong>
</p>
