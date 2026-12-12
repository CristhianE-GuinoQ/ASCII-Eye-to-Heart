# Referencia original en Python

Esta carpeta conserva la implementación de escritorio del proyecto [ASCII Eye to Heart](https://github.com/cgc1965565186-lab/ascii-eye-to-heart), revisión `939ba28639149c307cad5f0282211be4436114ac`. El código original pertenece a sus contribuyentes y se distribuye con el aviso [MIT](LICENSE) sin cambios. Se tradujeron únicamente los comentarios de `eye.py`; la lógica es la misma.

**No se necesita esta carpeta para abrir la edición web oficial.** La versión Python usa sus propios tiempos y efectos, y no incorpora las mejoras de la edición web. No carga imágenes ni usa la red para generar la animación. El GIF del proyecto original no se incluye porque solo ilustra su documentación y no es un recurso de ejecución.

## Ejecución opcional

Requisitos: Python 3 con Tkinter y NumPy. La documentación original indica que se probó en macOS con Python 3.14 y NumPy 2.4. Para usarlo en Windows, abre una terminal en esta carpeta, con una instalación de Python que incluya Tcl/Tk, y ejecuta:

```bat
py -m pip install -r requirements.txt
py eye.py
```

**R** reinicia la animación y **Esc** cierra la ventana. Para probar la edición web sin instalar paquetes, usa el lanzador de la carpeta principal.
