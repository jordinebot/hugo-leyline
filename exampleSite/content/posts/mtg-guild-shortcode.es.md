---
title: "Shortcode de gremios y grupos de colores de MTG"
date: 2026-12-01T08:00:00+01:00
draft: false
description: "Muestra los nombres de los gremios y grupos de colores de Magic con sus símbolos de maná al pasar el cursor."
tags: ["mtg", "demo", "shortcodes"]
image: "https://picsum.photos/seed/mtg-guild-shortcode/1600/900"
imageAlt: "Cartas de Magic agrupadas por colores sobre una mesa de juego"
aiTranslated: true
---

El shortcode `guild` muestra en línea un nombre de colores de Magic y, al pasar el cursor, enseña sus símbolos de maná correspondientes.

Por ejemplo, {{< guild "Bant" >}} combina blanco, azul y verde, mientras que {{< guild "Temur" >}} combina azul, rojo y verde. También puedes usarlo con los diez gremios de Rávnica, como {{< guild "Azorius" >}} y {{< guild "Rakdos" >}}.

```md
{{</* guild "Bant" */>}}
{{</* guild "Temur" */>}}
{{</* guild name="Azorius" */>}}
```

Los nombres no distinguen entre mayúsculas y minúsculas. El shortcode admite los diez gremios de dos colores de Rávnica y los diez grupos de tres colores: Abzan, Bant, Esper, Grixis, Jeskai, Jund, Mardu, Naya, Sultai y Temur.
