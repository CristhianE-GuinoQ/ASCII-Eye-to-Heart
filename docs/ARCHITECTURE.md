# Arquitectura

La aplicación es estática. `index.html` carga un CSS y un script clásico con rutas relativas; no usa módulos remotos, servidor, bibliotecas, peticiones de red ni fuentes descargables. El navegador utiliza una fuente monoespaciada disponible en el sistema.

`eye.js` inicializa la paleta, tres campos de ruido deterministas y distribuciones de partículas. El Canvas 2D utiliza una rejilla adaptable y un único ciclo de `requestAnimationFrame`. Las texturas y los caracteres se calculan por código; no hay imágenes externas para el ojo o el corazón.

`draw` compone párpados, iris y pupila, atmósfera y nebulosa. La escena se transforma por máscaras y coordenadas, no por interpolación de imágenes pregrabadas. La estela de la estrella fugaz desplaza caracteres dentro del corazón y la perturbación se disipa por tiempo.

`original-python/` conserva el programa de referencia. No se importa ni ejecuta desde el navegador.

## Adaptación móvil

`resize()` conserva la proyección de escritorio. En pantallas táctiles determina el encuadre según el tamaño, y en vertical amplía la rejilla del fondo y escala proporcionalmente el corazón. La hoja de estilos aplica las áreas seguras del dispositivo. Se limita la densidad de píxeles del Canvas a 2×, como en la versión original. Si el rectángulo del Canvas no cambia, no se vuelven a crear sus tablas de rejilla.

El seguimiento usa eventos de puntero, captura el toque inicial y recupera el movimiento automático al soltar o cancelar el toque. El cambio de orientación recalcula la rejilla sin reinicializar el reloj.
