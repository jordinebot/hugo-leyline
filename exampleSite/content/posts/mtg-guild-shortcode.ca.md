---
title: "Shortcode de gremis i colors de MTG"
date: 2026-12-01T10:00:00+01:00
draft: false
description: "Mostra els noms dels gremis i grups de colors de Magic amb els seus símbols de manà en passar-hi el cursor."
tags: ["mtg", "demo", "shortcodes"]
image: "https://picsum.photos/seed/mtg-guild-shortcode/1600/900"
imageAlt: "Cartes de Magic agrupades per colors sobre una taula de joc"
aiTranslated: true
---

El shortcode `guild` mostra un nom de colors de Magic en línia i, en passar-hi el cursor, n'ensenya els símbols de manà corresponents.

Per exemple, {{< guild "Bant" >}} combina blanc, blau i verd, mentre que {{< guild "Temur" >}} combina blau, vermell i verd. També pots fer-lo servir amb els deu gremis de Ravnica, com ara {{< guild "Azorius" >}} i {{< guild "Rakdos" >}}.

```md
{{</* guild "Bant" */>}}
{{</* guild "Temur" */>}}
{{</* guild name="Azorius" */>}}
```

Els noms no distingeixen entre majúscules i minúscules. El shortcode admet els deu gremis de dos colors de Ravnica i els deu grups de tres colors: Abzan, Bant, Esper, Grixis, Jeskai, Jund, Mardu, Naya, Sultai i Temur.
