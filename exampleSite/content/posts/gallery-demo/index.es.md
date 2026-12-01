---
title: "Shortcode de galería"
date: 2026-05-29T10:00:00+02:00
draft: false
description: "Cómo añadir galerías de fotos a cualquier publicación con imágenes del bundle o URL externas, un diseño en columnas y una caja de luz integrada."
tags: ["demo", "galería"]
image: "https://picsum.photos/seed/leyline-gallery/1600/900"
imageAlt: "Un mosaico colorido de fotografías de paisajes"
aiTranslated: true
---

Leyline incluye un shortcode `gallery` que muestra fotografías en columnas tipo mosaico. Al hacer clic en una miniatura, se abre una caja de luz a pantalla completa con navegación mediante el teclado.

## Desde un bundle de página (recomendado)

La forma más limpia es utilizar un *leaf bundle*: un directorio con un `index.md` y las imágenes a su lado.

```
content/posts/mi-publicacion/
  index.md
  foto-01.jpg
  foto-02.jpg
  foto-03.jpg
```

Después, en `index.md`:

```
{{</* gallery match="foto-*" */>}}
```

Hugo procesa cada imagen coincidente y la convierte a WebP optimizado: una miniatura de 600 px de ancho para la cuadrícula y una imagen de hasta 1600 px para la caja de luz. Usa un prefijo coherente (`foto-`, `img-`, etc.) para que el patrón sea previsible, y numera los archivos para controlar el orden.

## Con URL o rutas explícitas

Pasa una lista de nombres de archivo o URL separados por comas con el parámetro `images`. Primero se intenta resolver cada elemento como recurso de la página; si no existe, se utiliza directamente como URL. Esto resulta útil para imágenes alojadas en otro sitio o servidas desde `static/`.

```
{{</* gallery images="https://example.com/a.jpg, https://example.com/b.jpg" */>}}
```

Opcionalmente, pasa `captions` como una lista de pies separados por barras verticales. Se asignan a las imágenes por orden y solo aparecen en la caja de luz:

```
{{</* gallery images="https://example.com/a.jpg, https://example.com/b.jpg" captions="En la costa|En el sendero" */>}}
```

Las tres galerías siguientes se muestran de esta forma.

## Tres columnas (predeterminado)

{{< gallery images="https://picsum.photos/seed/gal-a/800/600, https://picsum.photos/seed/gal-b/600/900, https://picsum.photos/seed/gal-c/900/600, https://picsum.photos/seed/gal-d/600/800, https://picsum.photos/seed/gal-e/800/500, https://picsum.photos/seed/gal-f/500/700" >}}

## Dos columnas

```
{{</* gallery match="foto-*" cols="2" */>}}
```

{{< gallery images="https://picsum.photos/seed/gal-g/900/600, https://picsum.photos/seed/gal-h/600/900, https://picsum.photos/seed/gal-i/800/600, https://picsum.photos/seed/gal-j/700/900" cols="2" >}}

## Parámetros

| Parámetro | Obligatorio | Predeterminado | Descripción |
|-----------|-------------|----------------|-------------|
| `match`   | —           | —              | Patrón glob para los recursos del bundle de página (por ejemplo, `"foto-*"`) |
| `images`  | —           | —              | Lista de nombres de archivo o URL separados por comas |
| `captions`| —           | —              | Pies separados por barras verticales, en el mismo orden que las imágenes; solo aparecen en la caja de luz |
| `cols`    | —           | `3`            | Número de columnas del mosaico en pantallas grandes |

Hay que indicar `match` o `images`. `match` necesita un [*leaf bundle*](https://gohugo.io/content-management/page-bundles/).

## Controles de la caja de luz

| Acción | Resultado |
|--------|-----------|
| Hacer clic en una miniatura | Abre la caja de luz |
| Teclas de flecha `←` / `→` | Imagen anterior / siguiente |
| `Esc` | Cierra |
| Hacer clic en el botón × | Cierra |
