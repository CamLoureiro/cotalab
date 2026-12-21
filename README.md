# CotaLab

Diseñá tu mueble a medida. Cargá dos medidas, CotaLab calcula el resto.

CotaLab es una web (PWA) para diseñar muebles a medida: elegís el mueble, el material y algunas medidas, y la web calcula las que faltan, muestra un modelo 3D, avisa si algo no conviene y arma la lista de piezas con sus medidas.

**Web:** https://camloureiro.github.io/cotalab/

## Fase 1

- Mesa, silla simple y estante.
- Español e inglés, milímetros o centímetros, modo claro u oscuro.
- Foto de referencia opcional: se revisa en el navegador, no se envía ni se guarda.
- Se puede instalar en el celular, la tablet o la computadora.

## Cómo está armado

- `index.html`: la web completa (formulario, reglas de cálculo y render 3D con Three.js).
- `manifest.webmanifest` e `icons/`: datos para instalarla como app.
- `modelos/`: los modelos que revisan la foto de referencia en el navegador (filtro de imágenes obscenas y reconocimiento de muebles).
- `sw.js`: guarda una copia de los archivos para que abra sin conexión.

Las medidas y los avisos son orientativos. La responsabilidad sobre el mueble es de quien lo construye.
