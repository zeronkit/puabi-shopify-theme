# Puabi

A free Shopify theme for jewellery and accessories stores: rings, necklaces, earrings, bracelets and watches. Made by [ZeronKit](https://zeronkit.com).

Puabi is designed around the treasury of Queen Puabi of Ur, whose tomb in the Royal Cemetery held a cape of lapis lazuli, carnelian and gold beads and a headdress of gold leaves. Lapis blue and gold on limestone ivory, plain section backgrounds, Gilda Display headings with Figtree text, a gold willow leaf ornament, bead strings as rules, stepped ziggurat corners on image frames and museum object labels for product cards. It is built on Online Store 2.0: JSON templates, sections everywhere, header and footer section groups, theme blocks (nested), app blocks and Custom Liquid. It ships with English and Arabic (full right-to-left support, Cairo for Arabic text) and has no app dependencies, no build step, no frameworks, no tracking and sends no data anywhere.

## Free, as is, no warranty

- Puabi is free to use and change on your own store or stores. It is distributed only by ZeronKit, not from the Shopify Theme Store.
- It is **not for resale or redistribution**: do not sell it, share it, upload it to theme marketplaces or present it as your own work.
- It is provided **as is, without any warranty**, to the extent permitted by law. See `LICENSE`.
- **Support is best-effort, on request only**, through https://zeronkit.com. Support is not guaranteed.
- **Updates are released when needed and when time allows.** There is no schedule and no guarantee of future updates.

## Installing

1. Download the theme zip (`puabi-1.1.0.zip`).
2. In Shopify admin go to **Online Store > Themes > Add theme > Upload zip file** and choose the zip.
3. Click **Customize**, pick a style preset in **Theme settings**, add your menus, logo and collections.
4. Publish when you are ready.

## Updating

Themes uploaded as a zip **do not update automatically** in Shopify. To update:

1. **Duplicate your current theme first** (Themes > ... > Duplicate). This keeps a backup of your settings and content.
2. Upload the new zip as a new theme.
3. Copy your settings across, or re-apply your customizations, and check every page before you publish.

## Style presets

| Preset | Mood | Heading / body font | Corners | Buttons | Cards |
| --- | --- | --- | --- | --- | --- |
| Treasury (default) | Lapis and gold on limestone | Gilda Display / Figtree | Sharp | Solid, inlaid | Museum label |
| Onyx | Black and gold, dark luxe | Bodoni Moda / Montserrat | Sharp | Solid | Overlay |
| Rosette | Blush and rose gold | Playfair Display / Nunito Sans | Round | Pill | Framed |
| Verdant | Emerald and brass | Lora / Karla | Soft | Underline | Minimal |

**Theme settings > Style** also offers ready-made palettes (ivory, onyx, champagne, rose gold, emerald, sapphire, pearl, garnet), font pairings, corner, button, card and spacing styles.

## Features for jewellery stores

### Home page sections
- **Treasury hero.** The heading, text and buttons sit on a lapis inscription panel closed by a bead string, beside two photos in stepped ziggurat frames (or round, or plain panels), with a shelf of three numbered pieces on museum labels below. Empty images use your product photos.
- **Bead cape of categories.** Round photos with gold and lapis rings in turn, strung on one gold thread, in a row with arrows. Empty tiles use your store's collections.
- **Shop by metal.** Polished metal discs drawn in CSS from two tones (or your own image). With no link set, each disc searches the store for the metal name.
- **Ring size guide.** A band that opens a side drawer with measuring steps, a millimetre converter (circumference or diameter) and a size chart (US, UK, EU, mm). Without size blocks it shows a standard US 4 to 11 chart.
- **Gift finder.** Price tiers as accessible tabs. Each tier shows real products in its range and links to the collection with the price filter.
- **Hallmarks.** Store promises shown as stamped marks (750, 925 and so on) on a dark band.
- Featured collection rail, featured product, newsletter panel, rich text and image with text (canvas).

### Product page
- **Display stage gallery.** Large swipeable image on a warm display panel with a thin gilt frame, thumbnails beside it on desktop or below it on phones, arrows only. Colour-filtered images, lightbox, video and 3D loaded on request.
- **Close-up loupe.** The image magnifies under the pointer and loads a sharper file. On touch screens a tap opens the lightbox. Options: loupe, lightbox only, or none.
- **Metal and stone tiles.** Options named Metal, Stone and similar show round tiles: the variant image, the Shopify swatch, or a metal or stone colour drawn in CSS (English and Arabic metal names are recognised).
- **Ring size guide drawer.** From a product metafield, a chosen page, a page with the handle `ring-size-guide`, or a built-in editable chart, plus a ring diagram and measuring tips. By default it shows only when the product has a size option.
- **Engraving and gift options.** Engraving text with a character limit and live preview, optional tag rule, gift wrap and a gift note. Saved on the order as line item properties.
- **Certificate and care panel.** Metal, stone, carat and certificate number from metafields or from the selected options, a certificate link and care advice.
- **Details in a display case** with a double hairline frame, optional sticky details, collapsible tabs, pickup availability and complementary products.
- **Related pieces** as a grid or arrow row, with a fallback to the product's collection so it is never empty.

### Other pages
- **Collection:** a gallery room banner (a lapis room label with a bead string beside the collection photo in a stepped frame) or a plain label, "Browse by type" links, a ruled toolbar with a boxed sort field, filters, sorting, products per page, load more or infinite scroll.
- **Search:** centred head, tracked tabs, framed "no results" panel, predictive search with product tiles.
- **Cart page and drawer:** framed sticky summary, gift message or engraving note, three editable assurance lines, suggested pieces when the cart is empty.
- **Contact:** underlined fields, an info card with an optional image and a "Private appointments" block, jewellery topics (ring sizing, engraving or bespoke, repairs and care).
- **404:** an empty stepped plinth with the dashed outline of a missing piece and an object label, a search field, collections and products.
- **Story wall text (home).** A photo in a stepped frame with a numbered caption beside a wall text panel.
- **Password:** a sealed chamber on lapis with a double gold frame between two bead strings.
- **Journal:** the newest story as a large feature, then a card grid. Articles have a framed image, an optional large first letter, tags and a back link.

### Everywhere
- Six header layouts (inline, centred, split, minimal, editorial, side bar), logo position, sticky modes and a transparent header on the home page.
- Museum label product cards: the photo on a plaster panel with a gold frame on hover, a label below with a gold top rule, the name and the price.
- Treasury header: the name on a plaque with a gold rule beside it, a boxed search field, language, account and bag above the menu, a bead string under the bar. Treasury footer: crest, numbered menus, a framed letter panel, languages and payments.
- Every section falls back to real store products and collections when nothing is chosen.

## Theme Store feature checklist

| Feature | Where |
| --- | --- |
| Discounts per item, per order, in cart | `snippets/cart-lines.liquid`, `snippets/cart-summary.liquid` |
| Accelerated checkout on product and cart | `snippets/buy-form.liquid` (`payment_button`), `snippets/cart-summary.liquid` |
| Faceted filtering on collection and search | `snippets/facets.liquid`, `assets/facets.js` |
| Gift card page | `templates/gift_card.liquid` |
| Image focal points | `snippets/image.liquid` |
| `page_image` for social sharing | `snippets/meta-tags.liquid` |
| Country/currency and language selectors | `snippets/localization.liquid` |
| Nested menus (3 levels) | `sections/header.liquid` |
| Newsletter | footer block, `sections/newsletter.liquid`, password page |
| Pickup availability | `sections/pickup-availability.liquid` |
| Related and complementary products | `sections/product-recommendations.liquid`, complementary block |
| Rich media (video, external video, 3D, AR) | `snippets/media.liquid` |
| Search template and predictive search | `sections/main-search.liquid`, `sections/predictive-search.liquid` |
| Selling plans on product and in cart | `snippets/buy-form.liquid`, `snippets/cart-lines.liquid` |
| Shop Pay Installments banner | `payment_terms` in `snippets/buy-form.liquid` |
| Unit pricing | `snippets/price.liquid`, `snippets/cart-lines.liquid` |
| Variant images and swatches | `snippets/variant-picker.liquid`, `snippets/swatch.liquid` |
| SEO, canonical, Open Graph, structured data | `layout/theme.liquid`, `snippets/meta-tags.liquid` |
| App blocks and Custom Liquid | product, footer, canvas, apps section, Custom Liquid section and block |

## Metafields used (all optional, namespace `puabi`, owner Product)

| Key | Type | Purpose |
| --- | --- | --- |
| `size_guide` | Page reference | Size guide drawer content for this product |
| `size_chart` | Multi-line text | Replaces the size chart rows for this product (one row per line, cells split by `|` or a comma) |
| `engravable` | True or false | Turns engraving on or off for this product |
| `engraving_max` | Integer | Engraving character limit for this product |
| `metal`, `stone`, `carat`, `certificate_number` | Single line text | Certificate and care panel |
| `certificate` | File or URL | Certificate link |
| `care` | Rich or multi-line text | Care advice |
| `materials`, `fit_notes` | Rich or multi-line text | Materials and sizing tabs |
| `model_info` | Multi-line text | One caption per gallery image, in order |

Engraving and gift answers are saved as line item properties and appear in the cart, the order and the order emails.

## Accessibility and performance

Keyboard support everywhere, visible focus, labelled controls, 44 px touch targets for main controls, accessible tabs and drawers, `prefers-reduced-motion` respected, logical CSS properties for right-to-left. One base CSS file plus page CSS files, one small ES module, section scripts loaded only when their section is on the page, responsive images with focal points.

## Theme credit

The footer shows a small "Theme by ZeronKit" link. You can switch it off in **Theme settings > Theme credit**.

## Licence

Copyright (c) 2026 ZeronKit. Puabi is released under the ZeronKit Free Theme Licence (see `LICENSE`). In short:

- You may use and modify it, free of charge, on stores you own or run.
- You may not redistribute, resell, sublicense or upload it to theme marketplaces, or present it as your own work.
- Copyright, author and signature notices must stay in the files.
- It is provided as is, with no warranty.

## Credits

- Design and code: ZeronKit.
- Fonts are served by Shopify's font library under their own licences.
- Placeholder illustrations, payment icons, the Apple Wallet badge and the QR code script are provided by Shopify at runtime and are not part of this package.

## Authenticity

Every copy made by ZeronKit carries the signature `ZK-PUABI-706D3C470D49`: in the `--zk-sig` property in `assets/theme.css`, a comment in `assets/theme.js`, and a comment, a generator meta tag and the `data-zk` attribute in `layout/theme.liquid` and `layout/password.liquid`. It is plain static text: it sends nothing, tracks nothing and does not change how the store works.

---

## Developer notes (design tokens)

Do not bring back motifs from the base theme: no dashed "stitch" lines, no hang tags, no contact-sheet numbering, no film-frame labels. Use bead strings, the gold leaf, stepped corners and museum labels instead.

### Naming

- Prefix `cl-` everywhere: classes `.cl-*` (BEM: `.cl-block`, `.cl-block__part`, `.cl-block--variant`), custom properties `--cl-*`, custom elements `<cl-*>`, data attributes `data-cl-*`, JS classes `Cl*`, events `cl:*`.
- Shared JS helpers live on `window.Puabi` (`addItems`, `announce`, `parseHTML`, `strings`, `routes`, `afterAdd`, `readJSON`, `cartSectionIds`, `closeDialog`).
- Home sections: `sections/home-*.liquid`. CSS files: `theme.css` (base, header, footer, cards), `pages.css` (collection, search, cart, contact, 404, page, blog, article, loaded globally), `home.css` (loaded by home sections), `product.css` (product page).
- Every file starts with the one-line header: `Puabi theme by ZeronKit (https://zeronkit.com). Free theme - not for resale or redistribution. © 2026 ZeronKit.`
- Product metafield namespace: `puabi`.

### Colour

Every colour comes from a colour scheme. Put `color-{{ section.settings.color_scheme }}` on the section wrapper and use only these variables:

| Variable | Use |
| --- | --- |
| `--cl-bg` | Scheme background |
| `--cl-text` | Main text |
| `--cl-accent` | Metal tone (gold, rose gold, silver): links, lozenge, active lines |
| `--cl-button`, `--cl-button-label` | Primary button fill and label |
| `--cl-line` | Hairline rule (text at 22%) |
| `--cl-muted` | Secondary text |
| `--cl-tint` | Very light overlay for hovers |
| `--cl-soft` | Soft panel, text mixed into the background |
| `--cl-panel` | Warm display panel behind product images (accent at 7%) |
| `--cl-gilt` | Thin metal line (accent at 55%): bezel frames, ornament rules |

Scheme roles are the same in all four presets, so section defaults work everywhere (values shown for Treasury):

| Scheme | Role | Background | Text | Accent |
| --- | --- | --- | --- | --- |
| scheme-1 | Main page, limestone ivory | #F6F2E9 | #17223F | #7A5812 |
| scheme-2 | Lapis: announcement, footer, lapis bands | #1B2E6E | #F4EEDF | #D8B65E |
| scheme-3 | Sand band | #ECE4D2 | #17223F | #715210 |
| scheme-4 | White plaster | #FCFAF5 | #17223F | #7A5812 |
| scheme-5 | Night lapis | #0F1B45 | #EFE7D2 | #DDBE6C |
| scheme-6 | Plain white | #FFFFFF | #17223F | #7A5812 |

Never hard-code hex colours in sections.

### Type

- Headings: `.cl-display`, `.cl-h1` to `.cl-h4`. Serif from `--cl-font-heading`, letter-spacing near 0, line-height 1.1. Keep headings light and calm.
- Small capitals label: `.cl-eyebrow` (0.6875rem, tracking `--cl-track` 0.22em, uppercase, muted, with a lozenge before it). Use it above section headings.
- Tracking tokens: `--cl-track` (0.22em, labels and buttons), `--cl-track-wide` (0.32em, wordmark).
- Arabic: letter-spacing is reset to 0 under `:lang(ar)`. Never rely on tracking for meaning.

### Ornaments and frames

- `.cl-lozenge`: an empty `<span class="cl-lozenge" aria-hidden="true"></span>`, a small gold willow leaf in the accent (the class name is kept for compatibility).
- `.pb-beads`: an empty `<div class="pb-beads" aria-hidden="true"></div>`, a bead string rule in the accent and text colours.
- `.pb-step`: stepped ziggurat corners for an image frame (`--pb-step` sets the step).
- `.cl-rule`: centred divider with lines on both sides: `<div class="cl-rule" aria-hidden="true"><span class="cl-lozenge"></span></div>`.
- Bezel frame: an inset hairline in `--cl-gilt`, 0.6rem from the edge, drawn with `::after` (`inset: 0.6rem`, `border: var(--cl-hair) solid var(--cl-gilt)`).
- Buttons: `.cl-button` (+ `--primary`, `--ghost`, `--text`, `--full`). Uppercase, tracked, 3.25rem tall. Hover adds a second hairline frame 4px outside. The global button style adds solid, outline, underline or pill through body classes `cl-buttons-*`.
- `--cl-hair` (1px) for every rule, `--cl-lozenge` (0.42rem) for the ornament size.

### Spacing and layout

- `--cl-gutter`, `--cl-space-section`, `--cl-page-width`, `--cl-radius`, `--cl-button-radius`, `--cl-card-ratio`.
- Wrappers: `.cl-wrap`, `.cl-wrap--narrow`, `.cl-section`, `.cl-section__head`.
- Grids: `.cl-grid .cl-grid--2/3/4/5` with `--cols-m` for phones. Scroll rows use `<cl-slider>` with `snippets/slider-controls`: arrows only, no scrollbars.
- Default spacing is regular. Default card ratio is 4:5, which suits jewellery photos.

### Cards

Body class `cl-cards-{{ settings.card_style }}`: `vitrine` (default, shown as the museum label: photo on a plaster panel, gold frame on hover, a label with a gold top rule, name and price), `minimal`, `framed`, `overlay`. Render cards with `snippets/product-card.liquid` and `snippets/collection-card.liquid`.

### Header, footer, announcement

- Header default: the treasury layout (see above). All seven layouts and logo position work.
- Announcement: scheme-2, small tracked capitals, gold leaf separators in marquee mode.
- Footer default: the treasury layout on scheme-2 with a bead string on top.

### Rules for every new section

- Full settings: show or hide, `color_scheme`, padding top and bottom, heading and text, blocks.
- Fall back to real store data when nothing is chosen (`collections.all`, the first collection, recent products), so a section never renders empty.
- Logical CSS only (`margin-inline`, `inset-inline-start`, `text-align: start`). Flip arrows with `.cl-icon--flip`.
- Respect `prefers-reduced-motion` and `html[data-motion="off"]`.
- English in code, Arabic only in `locales/ar.json` and `locales/ar.schema.json`. Schema labels use `t:` keys. No em dashes.
