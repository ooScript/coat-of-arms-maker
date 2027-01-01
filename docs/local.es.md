[English](local.md) · [简体中文](local.zh-CN.md) · [Español](local.es.md) · [Français](local.fr.md) · [Deutsch](local.de.md) · [日本語](local.ja.md)

# Usar el editor en tu equipo

## Abrir la versión lista para usar

1. [Descarga el editor sin conexión (HTML)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-editor-offline.html).
2. Guarda el archivo y ábrelo con un navegador actualizado. Si el enlace muestra el código, guarda el archivo con la extensión `.html`.
3. Elige una plantilla en **Templates** o empieza con **Blank**. La interfaz está en inglés. Añade figuras desde **Charges**, ajusta las capas en **Layers** y escribe una divisa en **Motto**.
4. Guarda tanto la imagen terminada como el proyecto editable siguiendo las opciones de abajo.

Esta versión no necesita Node.js ni instalación. Puedes copiar el HTML a otro equipo y trabajar sin conexión. Solo los enlaces a sitios web y referencias necesitan internet. La aplicación independiente procesa los diseños en el navegador y no los sube a un servidor.

## Guardar y continuar

| Opción | Resultado |
| --- | --- |
| **Download → PNG** | Imagen transparente de 2048 píxeles en su lado mayor. |
| **Download → SVG** | Imagen autónoma con vectores y texto; las ilustraciones en color y las imágenes importadas siguen siendo mapas de bits incrustados. |
| **Download → Project** | Archivo JSON con las capas, los colores, el texto y tus imágenes importadas. |
| **Open project** | Abre un proyecto guardado para seguir editándolo. |

Los archivos se guardan en la carpeta de descargas del navegador o donde indiques. Guarda un proyecto por cada versión que quieras conservar.

## Compilar desde el código fuente

Instala Node.js **22.12 o una versión LTS compatible más reciente**, con npm. La primera instalación de dependencias requiere internet.

En la página del repositorio, pulsa **Code → Download ZIP**, descomprime el archivo y abre una terminal en la carpeta que contiene `package.json`. Ejecuta `npm ci` y después `npm run offline`.

Si prefieres Git:

```sh
git clone https://github.com/ooScript/coat-of-arms-maker.git
cd coat-of-arms-maker
npm ci
npm run offline
```

Abre `dist/coat-of-arms-editor-offline.html` en el navegador. Ese único archivo incluye los elementos gráficos y los avisos de licencia.

Para desarrollar, ejecuta `npm run dev` y abre la dirección local que muestra la terminal. Detén el servidor con Ctrl+C. Para generar los 655 elementos por separado, ejecuta `npm run export:assets` y abre `asset-pack/index.html`; consulta la [guía de los elementos](assets.es.md).

El código y los elementos incluidos solo permiten usos no comerciales conforme a [LICENSE](../LICENSE). Conserva la licencia y los avisos al compartirlos; los usos comerciales requieren autorización escrita por separado.

[Volver al inicio](../README.es.md)
