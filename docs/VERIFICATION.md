# Informe de verificación

## Fuente y paridad

- La edición móvil parte de la revisión oficial `053f6d705ea31e62b5b38d864463fb8430a426f4`. La versión oficial y el ZIP anterior no se modificaron.
- Se usó el mismo motor Canvas de la vista privada. Se comprobaron los cuatro archivos de ejecución y licencia del ZIP frente al archivo del despliegue: `index.html`, `style.css`, `eye.js` y `LICENSE.txt` coinciden byte por byte. Las modificaciones de la última revisión de la vista privada fueron traducciones de comentarios, no de código ejecutable.
- El GIF de escritorio se conservó sin cambios. Tiene 510 × 350 píxeles, 486 fotogramas y dura 40,50 s. El navegador no usa el GIF para dibujar la animación.

## Pruebas en Chrome de nube

- Se validó el ZIP y se ejecutó su contenido extraído en una carpeta limpia, servido por HTTP local. El Canvas avanzó hasta la fase final del corazón; no se observaron errores de la aplicación en la consola.
- La configuración conserva la apertura de 2,20 s (desde 0,90 hasta 3,10 s del reloj de la escena), la curva de apertura y el ritmo narrativo de 1,05×. El latido final no se acelera.
- Se probó el mismo código ejecutable en ocho tamaños táctiles simulados: 320 × 568, 390 × 844, 412 × 915, 430 × 932, 844 × 390, 932 × 430, 768 × 1024 y 1024 × 768. Se verificaron la captura y recuperación del seguimiento táctil con eventos de prueba, la recomposición al girar sin reiniciar y el encuadre del ojo y del corazón.
- En 390 × 844 se siguió un ciclo real de más de 43 s, desde la apertura hasta el corazón latiendo, con fugaces en la composición. El percentil 95 del intervalo entre dibujos fue 33,4 ms en ese entorno. No es una medición de rendimiento en un teléfono físico.
- En 1363 × 936, 16 muestras produjeron las mismas órdenes de dibujo que la versión oficial; seis capturas comparadas coincidieron píxel por píxel.

## Rutas, seguridad y alcance

- Los únicos recursos necesarios para el funcionamiento del HTML son el CSS y el JavaScript locales. Se validaron las rutas relativas y los archivos. No hay paquetes web que instalar ni servicios que configurar.
- Se revisó el lanzador de Windows (archivo BAT, texto, finales CRLF) y se comprobó la integridad del GIF, las licencias y los requisitos de la referencia Python. Se excluyeron las credenciales, configuraciones de despliegue, binarios externos, archivos temporales y variantes experimentales.
- No se ejecutó el BAT en Windows ni se probó la apertura mediante `file://` en Chrome o Edge de Windows. Las pruebas móviles se hicieron con tamaños y tacto simulados en Chrome, no en Android, iPhone ni Safari físicos. No se publicó en GitHub.
