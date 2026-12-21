# Modelos para revisar fotos

CotaLab los carga recién cuando alguien elige una foto, y corren en el navegador con TensorFlow.js.

- `nsfwjs/`: MobileNetV2 de [NSFWJS](https://github.com/infinitered/nsfwjs) 4.3.0 (licencia MIT, Infinite Red). Reconoce imágenes obscenas. Pesos sin cambios.
- `mobilenet/`: [MobileNet v1 1.0 224](https://github.com/tensorflow/tfjs-models/tree/master/mobilenet) de TensorFlow.js (licencia Apache 2.0, Google). Reconoce muebles. Cambio: los pesos se comprimieron de 32 a 8 y 16 bits para bajar de 17 a 4,4 MB.
