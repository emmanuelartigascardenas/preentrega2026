# Michael Jackson Fan Page

Sitio web estático dedicado a Michael Jackson. Incluye información del artista, una selección de álbumes y una tienda de demostración con carrito. Aun no funcionan varias cosas como por ejemplo, desarrollar mas la parte de videollamada pero m hubiese gustado por lo menos enlazar ese boton a un video donde michael jackson sale saludando, pero espero poder aprender mas para seguir desarrollando este proyecto. Me tuve que guiar mucho (copiar y pegar) del proyecto que realizo el profesor Nico y que copilot me ayudara a corregir errores y a desarrollar el Readme. Gracias Profesor Nico y gracias Copilot.

## Funcionalidades

- Página principal con álbumes, navegación y enlaces a las demás secciones.
- Carrito con cantidades, eliminación de artículos y cálculo del total. Se guarda en `localStorage` del navegador.
- Pantalla de confirmación de compra de demostración: no procesa pagos reales.
- Reloj de Buenos Aires sincronizado con [WorldTimeAPI](https://worldtimeapi.org/). Si la API no está disponible, muestra la hora local del equipo e informa el cambio.
- Páginas de discografía, videollamada y contacto.

## Tecnologías

- HTML, CSS y JavaScript, sin proceso de compilación ni dependencias locales.
- Font Awesome y SweetAlert2 mediante CDN.
- WorldTimeAPI para consultar la hora de `America/Argentina/Buenos_Aires`.

## Ejecutar localmente

Abre `index.html` en un navegador o abre la carpeta en VS Code y ejecútala con una extensión como Live Server. Para consultar la hora desde la API se necesita conexión a internet.

## Estructura

```text
.
├── index.html
├── contacto.html
├── discografias.html
├── videollamada.html
├── finalizar.html
├── css/
│   └── style.css
├── image/
└── js/
    ├── productos.js
    ├── carrito.js
    ├── finalizar.js
    └── hora.js
```

## Nota

El carrito y la confirmación de compra son solo una demostración del lado del navegador. El formulario de contacto no tiene un servicio backend configurado.
