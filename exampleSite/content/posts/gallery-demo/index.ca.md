---
title: "Shortcode de galeria"
date: 2026-05-29T10:00:00+02:00
draft: false
description: "Com afegir galeries de fotos a qualsevol article, amb imatges del bundle o URL externes, un disseny en columnes i una caixa de llum integrada."
tags: ["demo", "galeria"]
image: "https://picsum.photos/seed/leyline-gallery/1600/900"
imageAlt: "Un mosaic acolorit de fotografies de paisatges"
aiTranslated: true
---

Leyline inclou un shortcode `gallery` que mostra fotografies en columnes tipus mosaic. En fer clic en una miniatura, s'obre una caixa de llum a pantalla completa amb navegació per teclat.

## Des d'un bundle de pàgina (recomanat)

La manera més neta és fer servir un *leaf bundle*: un directori amb un `index.md` i les imatges al mateix nivell.

```
content/posts/el-meu-article/
  index.md
  foto-01.jpg
  foto-02.jpg
  foto-03.jpg
```

Després, a `index.md`:

```
{{</* gallery match="foto-*" */>}}
```

Hugo processa cada imatge coincident i la converteix a WebP optimitzat: una miniatura de 600 px d'amplada per a la graella i una imatge de fins a 1600 px per a la caixa de llum. Fes servir un prefix coherent (`foto-`, `img-`, etc.) perquè el patró sigui previsible, i posa números als noms dels fitxers per controlar l'ordre.

## Amb URL o camins explícits

Passa una llista de noms de fitxer o URL separats per comes amb el paràmetre `images`. Primer es prova de trobar cada element com a recurs de la pàgina; si no hi és, s'utilitza directament com a URL. Això és útil per a imatges allotjades en un altre lloc o servides des de `static/`.

```
{{</* gallery images="https://example.com/a.jpg, https://example.com/b.jpg" */>}}
```

Opcionalment, pots passar `captions` com una llista de peus separats per barres verticals. S'assignen a les imatges en el mateix ordre i només apareixen a la caixa de llum:

```
{{</* gallery images="https://example.com/a.jpg, https://example.com/b.jpg" captions="A la costa|Al camí" */>}}
```

Les tres galeries següents fan servir aquest mètode.

## Tres columnes (per defecte)

{{< gallery images="https://picsum.photos/seed/gal-a/800/600, https://picsum.photos/seed/gal-b/600/900, https://picsum.photos/seed/gal-c/900/600, https://picsum.photos/seed/gal-d/600/800, https://picsum.photos/seed/gal-e/800/500, https://picsum.photos/seed/gal-f/500/700" >}}

## Dues columnes

```
{{</* gallery match="foto-*" cols="2" */>}}
```

{{< gallery images="https://picsum.photos/seed/gal-g/900/600, https://picsum.photos/seed/gal-h/600/900, https://picsum.photos/seed/gal-i/800/600, https://picsum.photos/seed/gal-j/700/900" cols="2" >}}

## Paràmetres

| Paràmetre | Obligatori | Per defecte | Descripció |
|-----------|------------|-------------|------------|
| `match`   | —          | —           | Patró glob per als recursos del bundle de pàgina (per exemple, `"foto-*"`) |
| `images`  | —          | —           | Llista de noms de fitxer o URL separats per comes |
| `captions`| —          | —           | Peus separats per barres verticals, en el mateix ordre que les imatges; només es mostren a la caixa de llum |
| `cols`    | —          | `3`         | Nombre de columnes del mosaic en pantalles grans |

Cal indicar `match` o `images`. `match` necessita un [*leaf bundle*](https://gohugo.io/content-management/page-bundles/).

## Controls de la caixa de llum

| Acció | Resultat |
|-------|----------|
| Fer clic a una miniatura | Obre la caixa de llum |
| Tecles de fletxa `←` / `→` | Imatge anterior / següent |
| `Esc` | Tanca |
| Fer clic al botó × | Tanca |
