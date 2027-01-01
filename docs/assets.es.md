[English](assets.md) · [简体中文](assets.zh-CN.md) · [Español](assets.es.md) · [Français](assets.fr.md) · [Deutsch](assets.de.md) · [日本語](assets.ja.md)

# Descargar y explorar los elementos

[Descargar el paquete de 655 elementos (ZIP)](https://github.com/ooScript/coat-of-arms-maker/releases/download/v2.0.0/coat-of-arms-assets.zip).

1. Descarga y descomprime el archivo ZIP.
2. Abre `asset-pack/index.html` en tu navegador.
3. Explora las categorías y pulsa una miniatura para abrir su imagen transparente. Conserva toda la carpeta para que los enlaces del catálogo funcionen.

El paquete contiene 599 figuras para el escudo (177 ilustraciones en color y 422 vectores recoloreables) y 56 adornos exteriores: **655 elementos distintos**. Incluye `catalog.json`, notas sobre las formas y su composición, referencias y la licencia. Las variantes de color y los reflejos no se cuentan por separado.

## Usarlos y exportar

En el editor, abre **Charges** para añadir figuras y **All parts** para encontrar los adornos exteriores. La interfaz está en inglés. Cambia los colores, la posición y el tamaño; guarda el resultado con **Download → PNG** o **SVG**. Las ilustraciones en color siguen siendo imágenes de mapa de bits dentro del SVG. **Download → Project** guarda el archivo JSON editable; **Open project** permite retomarlo.

Para generar el paquete desde el código fuente, sigue la [guía local](local.es.md), instala las dependencias con `npm ci` y ejecuta `npm run export:assets`. El resultado se guarda en `asset-pack/`. Las imágenes personales importadas no forman parte del paquete público.

## Licencia

El código y las ilustraciones se ofrecen para usos no comerciales conforme a [LICENSE](../LICENSE). Conserva la licencia y los avisos de autoría e indica tus cambios al redistribuirlos. Vender los elementos, utilizarlos en trabajos comerciales o prestar un servicio de pago o financiado con publicidad requiere autorización escrita por separado.

[Volver al inicio](../README.es.md)
