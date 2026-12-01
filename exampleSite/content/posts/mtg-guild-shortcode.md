---
title: "MTG guild and colour group shortcode"
date: 2026-12-01T10:00:00+01:00
draft: false
description: "Show Magic guild and colour group names with their mana symbols on hover."
tags: ["mtg", "demo", "shortcodes"]
image: "https://picsum.photos/seed/mtg-guild-shortcode/1600/900"
imageAlt: "Magic cards grouped by colour on a playmat"
---

The `guild` shortcode shows a Magic colour group inline and reveals its mana symbols on hover.

For example, {{< guild "Bant" >}} combines white, blue, and green, while {{< guild "Temur" >}} combines blue, red, and green. You can also use it with the ten Ravnica guilds, such as {{< guild "Azorius" >}} and {{< guild "Rakdos" >}}.

```md
{{</* guild "Bant" */>}}
{{</* guild "Temur" */>}}
{{</* guild name="Azorius" */>}}
```

Names are case-insensitive. The shortcode supports all ten two-colour Ravnica guilds and ten three-colour groups: Abzan, Bant, Esper, Grixis, Jeskai, Jund, Mardu, Naya, Sultai, and Temur.
