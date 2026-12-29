# Domótica

**Web:** https://bsrtorres.github.io/domotica/

- `index.html`: portada con una pestaña por tema; cada una se abre directamente con su nombre, como `#shelly` o `#node-red`.
- `simulador-knx.html`: programa una vivienda KNX simulada con dos Shelly (equipos, direcciones de grupo, vínculos, descarga, monitor de telegramas, guía, mapa de direcciones imprimible y 8 prácticas).
- `juego-shelly.html`: 11 pantallas para conexionar módulos Shelly; la última es una Wall Display con temperatura, humedad, luz, persiana y ventilación. Cada una se desbloquea al dar tensión con el cableado correcto.
- `simulador-shelly.html`: Shelly y Philips Hue simulados dentro de la página, con registro de peticiones y editor de GET, POST y PUT.
- `http-teoria.html`, `http-practicas.html`, `shelly-manejo.html`, `philips-hue.html`: apuntes de HTTP.
- `practicas-shelly.zip`: simulador en Python y web de control para practicar con `curl` en el ordenador.
- `sensores-pnp-npn.html` y `apuntes-sensores.pdf`: conexión de sensores a un LOGO! 24RCE.
- `mqtt.html`, `node-red.html`, `esphome.html`, `alexa.html`, `home-assistant.html`: apuntes con zona interactiva.
- `logo.html`, `grafcet-animaciones.html`, `logo-marcha-paro.html`, `contactores.html`, `logo-node-red.json`: LOGO!, GRAFCET y contactores.
- `proyecto.html`, `pasillo.yaml`, `node-red-pasillo.json`: proyecto final. `node-red-shelly.json`: flujo de HTTP. `node-red-alexa.json`: interruptores virtuales.
- `test.html`: 40 preguntas en ocho temas.
- `cadena.js` y `extra.css`: zonas interactivas.
- `fuentes.css` y `estilo.css`: tipografía y estilo comunes de las páginas de HTTP y sensores.

Son páginas sin dependencias externas: funcionan sin conexión y guardan el progreso en el navegador.
