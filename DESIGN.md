---
name: শুভ বিবাহ — Bengali Wedding Invitation
description: A banana-leaf wedding gate (বিবাহ তোরণ) in maroon, ivory and antique gold that opens onto a scrolling Bengali Hindu invitation.
colors:
  maroon-deep: "#2e050a"
  maroon-night: "#3a0710"
  maroon: "#5a0c16"
  maroon-warm: "#7a1220"
  sindoor: "#d6342c"
  red: "#b3141f"
  ivory: "#fbf3e3"
  parchment: "#f3e8d0"
  gold: "#b8893a"
  gold-light: "#e3c27a"
  gold-pale: "#f6e6b4"
  leaf: "#2f6b3a"
  ink: "#3b0a10"
  ink-soft: "#6a4a42"
typography:
  display:
    fontFamily: "Kalpurush, Tiro Bangla, serif"
    fontSize: "clamp(46px, 13.4vw, 86px)"
    fontWeight: 400
    lineHeight: 1.1
  headline:
    fontFamily: "Kalpurush, Tiro Bangla, serif"
    fontSize: "clamp(30px, 8.4vw, 46px)"
    fontWeight: 400
    lineHeight: 1.3
  body:
    fontFamily: "Kalpurush, Hind Siliguri, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.8
  label:
    fontFamily: "Kalpurush, Hind Siliguri, system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 500
    lineHeight: 1.5
rounded:
  card: "22px"
  tile: "16px"
  arch: "999px 999px 16px 16px"
  pill: "999px"
spacing:
  gutter: "clamp(18px, 5vw, 40px)"
  section: "clamp(64px, 12vw, 112px)"
components:
  button-primary:
    backgroundColor: "{colors.maroon}"
    textColor: "{colors.gold-pale}"
    rounded: "{rounded.pill}"
    height: "50px"
    padding: "0 26px"
  button-share:
    backgroundColor: "#1f6e43"
    textColor: "#ffffff"
    rounded: "{rounded.pill}"
    height: "50px"
  event-card:
    backgroundColor: "#fffdf7"
    rounded: "{rounded.card}"
  countdown-tile:
    backgroundColor: "{colors.maroon-night}"
    textColor: "{colors.gold-pale}"
    rounded: "{rounded.arch}"
---

# Design System: শুভ বিবাহ

## Overview

**Creative North Star: "The Banana-Tree Gate."** The opening screen is a Bengali folk (Kalighat/Patua-style) scene: a terracotta zigzag-and-wave border, a rajbari arched window with a fanlight, shutters and a marigold arch, banana trees with terracotta pots flanking it, and the couple seated on wooden pidis in শুভদৃষ্টি. The names sit on an ivory plaque in the window. Tapping the seal button lets the trees sway apart and petals fall, and the invitation scrolls open.

The opening palette is wall beige (`#ead9b9`), terracotta (`#7d2e22`), olive greens and saree red; the rest of the page returns to maroon, ivory and gold. Fields alternate between deep maroon (committed, drenched) and warm ivory. Gold is line, never fill. Orange marigold, pink lotus, white jasmine and red rose appear only as drawn flowers, never as UI colour. Ornament is authored SVG (line and flat fill), and each major region carries one motif rather than all of them.

**Key characteristics**
- Maroon and ivory fields alternate; gold only as hairline, dotted rule, type or ornament.
- Arch (mandap window) is the signature shape: portraits, countdown tiles, map frames.
- Display type is Tiro Bangla, calm and print-like; body is Hind Siliguri; Bengali numerals set in Tiro Bangla for legibility.
- Motion is ritual: the gate opening, falling petals, a slowly turning alpana, flickering diyas. Nothing else moves.

## Colors

- **Maroon family** (`maroon-deep` to `maroon-warm`): ground of the gate, message, countdown and closing sections. Always used as a radial field, lighter at the centre.
- **Ivory / Parchment**: reading grounds for couple, events, location, gallery.
- **Gold family** (`gold`, `gold-light`, `gold-pale`): type on maroon (`gold-pale`), rules and borders (`gold`), ornament (`gold-light`).
- **Sindoor / Red**: accents on ivory (role labels, subtitles, icons) and the "ও" between names.
- **Leaf green**: banana leaves and sprigs only.

**The Flower Colour Rule.** Hibiscus red, lotus pink, sholapith and jasmine white, mango-leaf green live inside illustrations only. Interface colour comes from the maroon, ivory and gold families.

## Typography

- **Display:** Tiro Bangla, 400, used for names, section titles, event titles and the family message.
- **Body and UI:** Hind Siliguri 400/500, line-height 1.8 for Bengali conjuncts.
- **Digits:** the `Bn Digits` face maps Bengali numerals to Tiro Bangla because Hind Siliguri's ১ reads as ৬ at small sizes.
- No eyebrows above headings, no gradient text.

## Layout

Single column, mobile first. Sections use `clamp()` padding (64–112px) and a fluid gutter. Couple, events and places become two columns at 760–820px. Content max-widths: letter 620, events 980, couple 920. The gate is one viewport; its content scales by viewport height so the open button stays above the fold on short phones.

## Elevation & Depth

Flat with one soft drop: event cards use a long, low-opacity maroon shadow (`0 26px 46px -32px`). Depth otherwise comes from layered gold borders (solid plus dotted offset outline) and overlapping garlands.

## Shapes

- **Arch** (`rounded.arch`): couple portraits, countdown tiles, map frame bottom curve.
- **Pill**: all buttons.
- **Card** (22px): event cards. Gallery tiles 14px.

## Components

- **Gate:** folk scene card (max 520px) with border bands, arched window and names plaque, flat banana trees with pots, seated couple, wooden floor and a seal button.
- **Garland (swag):** mango-leaf (আমপাতা) toran with red hibiscus (জবা) and jasmine on parabolic arcs with hanging tassels; a jasmine, sholapith and hibiscus variant for the reception card. Built at runtime to the container width.
- **Event card:** header band with garland and a circular emblem (kalash for বিবাহ, lotus for সংবর্ধনা), three icon rows, ritual note, map button.
- **Letter:** ivory card, gold double border, four vine corners, Tiro Bangla body.
- **Countdown tile:** arch, large Tiro numerals, gold hairline.
- **Lightbox:** native `<dialog>`, arrows, swipe, Esc.

## Do's and Don'ts

**Do**
- Keep every wedding fact in `js/config.js`; leave unknown facts empty so the page shows "শীঘ্রই জানানো হবে".
- Give each event its own flowers while sharing the card system.
- Keep tap targets at 44px or more and respect `prefers-reduced-motion`.

**Don't**
- Don't use the swastika or any loaded symbol; the kalash is drawn with mango leaves and coconut only.
- Don't put text on a pure-cream gradient or add gradient text.
- Don't add a second illustration style; flowers stay flat-fill with thin outlines.
- Don't invent photographs, times or venues.

## Gamcha Motif

Red-and-white checked gamcha bands mark the top of ivory, parchment and maroon sections (with a hanging fringe), trim the top bar and event-card headers, and close the page. **The Gamcha Rule.** The check is a trim and divider only; never fill a content surface with it.

## Inner pages

Every page after the opening scene is a framed card (max 520px) in the same folk language: terracotta zigzag and wave border bands top and bottom, alpana corner squares, a faint paisley (kalka) wallpaper, a lotus-and-dots heading ornament with a gamcha strip, arched portrait and map frames, and event headers with a fanlight sunburst. Maroon pages (message, countdown, closing) alternate with wall-beige pages (couple, events, location, gallery). The countdown and closing pages end on the seated couple on a wooden floor with banana trees at the sides. Gallery placeholders are folk illustrations (couple, kalash, lotus, diya, marigold, jharokha, kalka).

## Typeface

The whole site is set in **Kalpurush**, the standard Bangla Unicode typeface (SIL Open Font License, bundled at `assets/fonts/kalpurush.ttf`), with Tiro Bangla and Hind Siliguri only as fallbacks.
