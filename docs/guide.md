# Puabi theme guide

Version 1.0.0. Made by ZeronKit (https://zeronkit.com).

This guide covers the whole Puabi theme: what it is, how to install it, how to change its colours, fonts and sections, how to edit every page, and how to update it later. Labels in `code style` are the exact words you see in the Shopify theme editor.

## 1. What Puabi is

Puabi is a free Shopify theme for jewellery and accessories stores: rings, necklaces, earrings, bracelets and watches. It works in English and Arabic, and the whole layout flips to right to left when a shopper picks Arabic.

[![The whole home page: The full Puabi home page, from the header to the footer.](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### Why the name

Puabi was a queen of Ur, in the south of today's Iraq, about 4,500 years ago. Her tomb in the Royal Cemetery of Ur was dug up in the 1920s. She lay in a cape of lapis lazuli, carnelian and gold beads, with a headdress of gold leaves, large gold earrings and rings on her fingers. A small cylinder seal in the tomb carried her name and the title queen. Her jewellery is still one of the best known treasures of the ancient world.

The theme's design is called Treasury, and it takes its look from her tomb:

- Lapis blue and gold on limestone ivory.
- A small gold willow leaf as the ornament, like the leaves of her headdress.
- Bead strings as rules between parts of the page.
- Stepped corners on photo frames, like the stepped walls of a ziggurat.
- Product cards set as museum object labels, with the piece on a plaster panel and a label below.

### What makes it different

- A ring size guide. A side drawer with measuring steps, a millimetre converter and a size chart, on the home page and on every product with a size option.
- Metal and stone tiles. Options named Metal or Stone show round tiles with the variant photo or a drawn metal or stone colour.
- Engraving and gift options on the product page: engraving with a live preview, gift wrap and a gift note, saved on the order.
- A certificate and care panel with the metal, the stone, the carat and the certificate number.
- A close-up loupe on product photos.
- Home sections made for jewellery: shop by metal, a gift finder by price, hallmarks and a story wall text.
- Arabic built in, with the Cairo font loaded only for Arabic pages.

### Licence

- Puabi is free to use and to change on stores you own or run.
- It is not for resale or redistribution. Do not sell it, share the files, upload it to theme marketplaces or present it as your own work.
- The copyright and author notices must stay in the files.
- It comes as is, with no warranty. The full text is in the `LICENSE` file inside the download.

### What you need

1. A Shopify store on any plan that allows custom themes.
2. Products with photos.
3. For filters on collection and search pages: the free Shopify app Search & Discovery.
4. For a second language: the free Shopify app Translate & Adapt.

The theme needs no other app.

## 2. Installing, publishing and updating

### 2.1 Upload the theme

1. Download the Puabi zip file from https://zeronkit.com/puabi/. Do not unzip it.
2. In Shopify admin, open `Online Store` and then `Themes`.
3. Click `Add theme` (on some stores it is `Import`) and choose `Upload zip file`.
4. Pick the Puabi zip file. After a few seconds it appears in your theme library.

### 2.2 Preview and publish

1. In the theme library, click `Customize` next to Puabi. The theme editor opens.
2. Look at the home page, a collection, a product and the cart. Use the page picker at the top of the editor to move between them.
3. When everything looks right, go back to `Themes`, open the `...` menu next to Puabi and click `Publish`.

### 2.3 Updating later

A theme uploaded from a zip file does not update by itself. When a new version comes out:

1. In `Themes`, open the `...` menu of your current Puabi and click `Duplicate`. The copy is your backup.
2. Upload the new zip file as in 2.1. It arrives as a new theme in the library.
3. Open the new theme in the editor and set it up. Your old settings live in the old theme, so check the header, the home page and your colours.
4. Publish the new theme only when every page looks right. Keep the old copy for a while in case you need something from it.

If you use GitHub, you can also connect a copy of the theme with `Add theme`, `Connect from GitHub`. Shopify then pulls each change you push to that branch.

## 3. Getting your store content ready

The theme fills itself with your real products and collections, so it looks right from the first minute. The better your content, the better it looks.

### 3.1 Collections

Make one collection per kind of piece, for example Rings, Necklaces, Earrings, Bracelets and Watches. You can add collections by metal or by occasion too. Give every collection an image. Those images appear in the category medallions, the shop menu, the collection page and the collections list.

### 3.2 Products

- Use at least three photos per product, on a calm background. The first one is the main photo, the second one shows when a shopper hovers over a card.
- Call the metal option `Metal` and the stone option `Stone` or `Gemstone`. The theme then shows them as round tiles. Metal names such as yellow gold, rose gold, white gold and silver get a drawn metal colour, in English and in Arabic.
- Call the size option `Size` or `Ring size`. The size guide link shows only on products with a size option.
- Give each metal its own variant image, so the gallery shows the photos of the metal the shopper picks.

### 3.3 Product metafields

Metafields are extra product fields. Add them in `Settings`, `Custom data`, `Products`. Puabi reads these, all in the `puabi` namespace:

| Metafield | Type | Where it shows |
|---|---|---|
| `puabi.metal`, `puabi.stone`, `puabi.carat`, `puabi.certificate_number` | Single line text | Certificate and care panel |
| `puabi.certificate` | File or URL | Certificate link |
| `puabi.care` | Rich text or multi line text | Care advice |
| `puabi.materials`, `puabi.fit_notes` | Rich text or multi line text | Materials and Fit tabs |
| `puabi.size_guide` | Page | Size guide drawer for this product |
| `puabi.size_chart` | Multi line text, one row per line, cells split by \| | Size chart for this product |
| `puabi.engravable` | True or false | Turns engraving on or off for this product |
| `puabi.engraving_max` | Integer | Engraving character limit for this product |
| `puabi.model_info` | Multi line text, one caption per image | Captions under the gallery photos |

You do not need all of them. Every block hides the parts that have no data. Without the metal and stone metafields, the certificate panel uses the metal and stone the shopper picked. Without the materials and fit metafields, the tabs read headings with those names in the product description.

### 3.4 Menus

In `Online Store`, `Navigation`:

- `Main menu` drives the header links and the shop menu. A link with child links opens as a panel, and links to collections show the collection photo.
- `Footer menu` fills a footer column. Add a second menu for the second column.

### 3.5 Pages

Create these pages in `Online Store`, `Pages` so every link in the theme has somewhere to go:

- `Contact`, with the theme template `page.contact`.
- `Ring size guide`, with the handle `ring-size-guide`. The size guide drawer shows it on every product.
- `About`, `Shipping and returns` and `Care`.

### 3.6 Blog

Create a blog called `Journal` with a few posts. Give every post an image and one or two tags. The tags become the topic links at the top of the journal page.

## 4. Changing colours, fonts and the overall style

Open the theme editor and click the paint brush icon on the left (`Theme settings`).

### 4.1 Ready-made style

`Style` holds choices that change the whole store at once:

- `Palette`: Ivory and gold, Onyx (dark), Champagne, Rose gold, Emerald (dark), Sapphire, Pearl and silver or Garnet. Pick `Custom (use the colour schemes)` to set every colour yourself. The lapis and gold you see in the demo are the custom schemes.
- `Background style`: Solid, Soft gradient, Two-tone sections or Dark mode.
- `Font pairing`: ready pairs of heading and body fonts, or `Custom (font pickers)` to use the font pickers.
- `Heading scale`, `Corners`, `Button style`, `Product card style` and `Spacing`. `Product card style` can be `Vitrine: centred, display case`, `Minimal`, `Framed` or `Text over image`.
- `Animations`: Off, Subtle or Expressive. Shoppers who ask their device for less motion never see movement.

### 4.2 How to change the colours

The theme uses six colour schemes. Each section picks one of them, so changing a scheme changes every section that uses it.

1. In `Theme settings`, open `Colors`.
2. Click a scheme, for example `Scheme 1`.
3. Change its `Background`, `Text`, `Accent and links`, `Button` and `Button label` colours. The accent is the metal tone, used for links, the leaf ornament and thin frames. The preview updates as you go.
4. Click `Save` at the top right.

To give one section a different look, click that section in the editor and change its `Color scheme` setting. In the demo, scheme 1 is limestone ivory, scheme 2 is lapis blue, scheme 3 is sand and scheme 5 is night lapis.

`Page color scheme` sets the page background behind all sections, and `Drawer and pop-up color scheme` sets the cart drawer and the menus.

Keep text and background contrast high so everyone can read your store.

### 4.3 Fonts

In `Typography`, pick a `Heading font` and a `Body font` from Shopify's font library, and change their sizes with `Heading size` and `Body size`. The demo uses Gilda Display for headings and Figtree for text.

Arabic is handled for you. When a shopper views the store in Arabic, the theme loads the Cairo font for Arabic letters only, so English words keep your chosen font and Arabic text stays clear.

### 4.4 Other theme settings

- `Layout`: `Page width` and `Corner radius`.
- `Product cards`: `Image ratio`, second image on hover, sizes in stock, colour swatches, vendor, `Size option names`, `Colour option names` and `Show New badge for` a number of days.
- `Cart`: `Cart type` (drawer or page), an order note and currency codes.
- `Search`: `Enable search suggestions` and your `Popular searches` (separate them with commas).
- `Brand assets`: the favicon and the logo used for sharing and gift cards.
- `Social media`: links for the footer icons.
- `Theme credit`: turns the small "Theme by ZeronKit" link in the footer on or off.

## 5. The header

The header group holds the announcement bar and the header.

[![Header: The announcement bar, the name plaque, the search field and the menu row over a bead string.](images/header-en.jpg)](images/header-en.jpg)

### 5.1 Announcement bar

Click `Announcement bar` in the left list. Add one `Message` block per message, each with its own text, link and icon. `Display` can be `Static`, `Rotating fade` or `Marquee`. Moving messages always have a pause button, and `Let shoppers close the bar` adds a close button.

### 5.2 Logo

1. Click `Header`.
2. Under `Logo`, click `Select image` and upload your logo. A transparent PNG or an SVG works best.
3. Set `Logo width on desktop` and `Logo width on mobile`.

Without a logo image, the header shows `Text logo`, or the store name when that is empty. `Text logo font` and `Text logo size` change how it looks.

### 5.3 Header layout and logo position

`Layout` changes the whole header shape:

- `Treasury: logo plaque, search field, menu row and bead string`: the default. The name sits on a plaque with a gold rule, beside a boxed search field, the language picker, account and the bag. The menu runs below, over a bead string.
- `Logo left, menu inline`
- `Logo centred, menu below`
- `Logo centred, menu split`
- `Minimal, menu button only`
- `Editorial masthead`
- `Side bar (desktop)`, with `Side header edge` to pick the side.

`Logo position` moves the logo to the start, the centre or the end for the layouts that allow it.

### 5.4 Menu, shop navigator and search

- `Menu` picks the menu for the header links.
- `Show the Shop navigator button` adds the Shop button that opens the menu with collection photos. `Navigator button label` changes its word. On phones this is always the menu.
- `Quick link menu` adds an optional row of pill links under the header.
- `Hide the first menu item` hides the first link, useful when it is a "Shop" link that the Shop button already covers.

[![Shop navigator: The Shop navigator open, with menu items and collection photos.](images/navigator-en.jpg)](images/navigator-en.jpg)

- `Show search` adds the search field. It opens a panel with live suggestions and your popular searches.

[![Search panel: The search panel open, with live suggestions for pieces and collections.](images/search-overlay-en.jpg)](images/search-overlay-en.jpg)

- `Show account`, `Show cart`, `Show country/region selector` and `Show language selector` turn the other parts on or off.
- `Sticky header`: `Not sticky`, `Always visible` or `Show when scrolling up`.
- `Transparent over the first section on the home page` lets the header sit over the first section until the shopper scrolls.
- `Color scheme` and `Menu and search color scheme` set the header colours.

## 6. The home page

Each part of the home page is a section. In the theme editor:

- Click a section in the left list to open its settings.
- Drag the six-dot handle to move it up or down.
- Click the eye icon to hide it without deleting it.
- Click `Add section` to add a new one, for example `Opening frame`, `Collection list`, `Content canvas`, `Custom Liquid` or `Apps`.
- Inside a section, `Add block` adds items such as collections, metals, price tiers or hallmarks.

Puabi comes with ten home sections. Every one of them fills itself from your own products and collections when nothing is chosen, so it never shows empty.

### 6.1 Vitrine hero

[![Vitrine hero: The heading on a lapis panel, two photos in stepped frames and a shelf of three pieces on museum labels.](images/home-hero-en.jpg)](images/home-hero-en.jpg)

- `Eyebrow text`, `Heading` and `Text` set the words.
- Two links: `Button label` with `Link`, and `Second link label` with `Second link`.
- `First image` and `Second image` set the photos. Empty images use photos of your newest products. `Frame shape` can be `Arch`, `Oval` or `Panel`.
- `Show the shelf of pieces` adds the three numbered pieces under the photos. `Shelf heading` and `Collection` set them. Leave the collection empty to show your newest products.
- `Top padding` and `Bottom padding`.

### 6.2 Category medallions

[![Category medallions: Round collection photos strung on one gold thread, like the beads of a cape.](images/home-medallions-en.jpg)](images/home-medallions-en.jpg)

Add one `Collection` block per medallion. `Custom label` and `Image` replace the collection's own title and image. `Shape` can be `Round`, `Arch` or `Square`, and `Show product count` adds the number of pieces. Blocks without a collection show your store collections in order.

### 6.3 Featured collection

[![Featured collection: A row of pieces from one collection, with arrows and a View all link.](images/home-new-in-en.jpg)](images/home-new-in-en.jpg)

Pick a `Collection`, then set `Products to show`, `Columns on desktop`, `Layout` (`Grid` or `Scrolling row`), `Show arrows on the scrolling row`, `Show View all link` and `Heading style`.

### 6.4 Shop by metal

[![Shop by metal: Polished metal discs, one per metal, each linking to its pieces.](images/home-metals-en.jpg)](images/home-metals-en.jpg)

Each `Metal` block has a `Name`, a `Note`, a `Light tone` and a `Dark tone`. The disc is drawn from the two tones, or you can upload an `Image` instead. Pick a `Collection` or a `Link`. With neither, the disc searches your store for the metal name.

### 6.5 Featured product

[![Featured product: One piece with its photos, price, options and buy buttons.](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

Choose a `Product`. `Media to show` sets how many photos appear, and `Show accelerated checkout buttons` adds the express payment buttons.

### 6.6 Ring size guide

[![Ring size guide: A night lapis band with a button that opens the ring size drawer.](images/home-ring-sizer-en.jpg)](images/home-ring-sizer-en.jpg)

[![Ring size drawer: The drawer with measuring steps, the millimetre converter and the size chart.](images/home-ring-drawer-en.jpg)](images/home-ring-drawer-en.jpg)

`Eyebrow text`, `Heading`, `Text` and `Button label` set the band. `Second link label` and `Second link` add a text link. Under `Drawer`:

- `Drawer title` and `How to measure`.
- `Show size converter` adds a field where the shopper types a circumference or diameter in millimetres and sees the size.
- `Note` adds a line under the chart.
- Each `Ring size` block adds one row with `US size`, `UK size`, `EU size`, `Diameter (mm)` and `Circumference (mm)`. Without blocks, a standard chart from US 4 to US 11 shows.

### 6.7 Gift finder

[![Gift finder: Price tiers as tabs. Each tier shows real pieces in its price range.](images/home-gifts-en.jpg)](images/home-gifts-en.jpg)

Each `Price tier` block has a `Label`, a `Lowest price`, a `Highest price` and a `Collection`. Prices are whole units of your store currency. Set `Highest price` to 0 for no upper limit. Tiers without a collection use all products. `Products to show` and `Columns on desktop` set the grid.

### 6.8 Story wall text

[![Story wall text: A photo in a stepped frame with a numbered caption, beside a wall text panel.](images/home-story-en.jpg)](images/home-story-en.jpg)

`Image` and `Caption` set the photo. `Eyebrow text`, `Heading`, `Text`, `Button label` and `Link` set the wall text.

### 6.9 Hallmarks

[![Hallmarks: Store promises as stamped marks on a lapis band.](images/home-hallmarks-en.jpg)](images/home-hallmarks-en.jpg)

Each `Hallmark` block has a `Stamp` (a short code such as 750 or 925), a `Heading` and a `Text`. Use it for things like solid gold, recycled silver, free resizing or a lifetime warranty.

### 6.10 Newsletter

[![Newsletter: The newsletter in a framed panel on the sand band.](images/home-newsletter-en.jpg)](images/home-newsletter-en.jpg)

`Eyebrow text`, `Heading` and `Text` set the words. `Layout` can be `Framed panel` or `Plain`. Sign-ups go to your customer list with the newsletter tag.

## 7. Collection and search pages

### 7.1 Collection page

[![Collection header: The gallery room banner: a lapis room label beside the collection photo in a stepped frame.](images/collection-head-en.jpg)](images/collection-head-en.jpg)

[![Products and filters: The ruled filter and sort bar and the pieces on museum labels.](images/collection-grid-en.jpg)](images/collection-grid-en.jpg)

Open any collection in the editor (page picker, `Collections`) and click `Product grid`:

- `Banner style`: `Vitrine, image with framed label` or `Plaque, text only`. The vitrine uses the collection image, or the first product photo when the collection has none.
- `Show collection description`.
- `Show links to other collections` and `Collection links menu`. When the menu is empty, the first collections that have products show.
- `Products per page`, `Pagination` (`Numbered pages`, `Load more button` or `Infinite scroll`), `Let shoppers choose how many products to show`, `Columns on desktop` and `Columns on mobile`.
- `Enable filtering` and `Enable sorting`. Filters come from the Search & Discovery app.
- `Show colour bar` turns the colour or metal filter into a row of swatch links above the pieces. It needs a colour filter in Search & Discovery.

### 7.2 Search page

[![Search page: The search page before a search.](images/search-page-en.jpg)](images/search-page-en.jpg)

[![Search results: Search results with the filter and sort bar.](images/search-results-en.jpg)](images/search-results-en.jpg)

The search page has the same filter and sort bar as collections. `Suggested collection when nothing is found` sets what shows when a search has no results. Popular searches come from `Theme settings`, `Search`.

## 8. The product page

[![Product page: The top of a product page: the display stage with thumbnails and the details in a display case.](images/product-top-en.jpg)](images/product-top-en.jpg)

Open a product in the editor and click `Product information`. The section has:

- `Gallery layout`: `Stage with thumbnails` or `Single column`. `Thumbnails` can sit beside the image, below it, or be hidden.
- `Image zoom`: `Close-up on hover and lightbox`, `Lightbox only` or `None`. With the close-up, the photo magnifies under the pointer. On touch screens a tap opens the lightbox.
- `Media position on large screens` and `Media width`.
- `Show only the selected colour's images` (see 3.2).
- `Alignment`, `Show the display case frame` and `Keep product details in view while scrolling`.

The details are made of blocks. Drag them to change their order, or remove the ones you do not need:

- `Title` (with an `Eyebrow text` from the collection, vendor or product type), `Price`, `Divider` and `Text`.
- `Variant picker`: buttons or a dropdown. `Show metal and stone options as image tiles` and `Option names shown as tiles` set the round tiles.
- `Size guide`: see 8.1.
- `Engraving and gift`: see 8.2.
- `Buy buttons`: quantity, add to cart, the Buy it now button, pickup availability and a box that says if the piece is in stock and when it ships.
- `Certificate and care`: see 8.3.
- `Description`, `Collapsible tab`, `Complementary products` and `Custom Liquid`.

### 8.1 Size guide drawer

[![Size guide drawer: The size guide drawer with the ring diagram, the chart and measuring tips.](images/product-size-guide-en.jpg)](images/product-size-guide-en.jpg)

The `Size guide` block adds a link under the options that opens a side drawer. `Link label` and `Note` set the link. `Only show when the product has a size option` and `Size option names` decide where it shows. The drawer takes its content in this order:

1. The `puabi.size_guide` page metafield on the product.
2. The `Size guide page` chosen in the block.
3. A page with the handle `ring-size-guide`.
4. The chart in the block: `Heading`, `Intro text`, `Show ring diagram`, `Chart title`, `Chart columns`, `Chart rows` and `Measuring tips`. Put one row per line and split the cells with `|`.

The `puabi.size_chart` metafield replaces the chart rows for one product.

### 8.2 Engraving and gift

[![Engraving and gift: The engraving field with its live preview, the gift wrap option and the gift note.](images/product-personalise-en.jpg)](images/product-personalise-en.jpg)

The `Engraving and gift` block adds personal touches. Under `Engraving`: `Show engraving field`, `Only for products with this tag`, `Label`, `Placeholder`, `Maximum characters` and `Show engraving preview`. Under `Gift options`: `Show gift wrap option` with its `Label` and `Note`, and `Show gift note field` with its `Note label` and `Maximum characters`.

The answers are saved on the order as line item properties, so you see them in the cart, the order and the order emails. The `puabi.engravable` and `puabi.engraving_max` metafields change the engraving for one product.

### 8.3 Certificate and care

[![Certificate and care: The panel with the metal, the stone, the carat, the certificate and care advice.](images/product-certificate-en.jpg)](images/product-certificate-en.jpg)

The `Certificate and care` block shows a `Heading` and a `Text`, then the details when `Show metal, stone and certificate details` is on. It reads the `puabi` metafields first (see 3.3). Without them, it uses the options named in `Option names that hold the metal` and `Option names that hold the stone`. `Certificate link label` and `Certificate link` add a link for every product. `Show care advice`, `Care heading` and `Care advice` add the care text.

### 8.4 Related products

[![Related products: Related pieces under the product, on the sand band.](images/product-related-en.jpg)](images/product-related-en.jpg)

Shopify picks these products. You can change them in the Search & Discovery app. While Shopify has no recommendations yet, the row shows pieces from the same collection. `Layout` can be `Grid` or `Scrolling row`.

## 9. Cart

[![Cart drawer: The cart drawer that slides in after adding a piece.](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

[![Cart page: The cart page set as an inventory record, with the total on a lapis slip.](images/cart-page-en.jpg)](images/cart-page-en.jpg)

`Theme settings`, `Cart`, `Cart type` chooses between the drawer and a full page. On the cart page (`Cart` section):

- `Order note label` names the note field, shown when `Enable order note` is on in `Theme settings`, `Cart`. Shoppers can use it for a gift message or an engraving note.
- `Show assurance lines` with `Assurance line 1`, `Assurance line 2` and `Assurance line 3`, for things like free resizing or insured delivery.
- Under `Empty cart`: `Show suggested products`, `Heading` and `Suggested collection when nothing is found`.

## 10. Contact page and other pages

### 10.1 Contact

[![Contact page: The curator's desk: the form with underlined fields and an info card with private appointments.](images/contact-en.jpg)](images/contact-en.jpg)

The contact page uses the `page.contact` template. It holds the `Page` section for the title and the `Contact form` section:

- `Eyebrow text`, `Heading`, `Intro text`, `Button label` and `Success message`.
- `Layout`: `Form only` or `Form and information column`.
- Form fields are blocks: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`. `Topics` takes a list separated by commas.
- The side column has an `Image`, `Appointment heading` and `Appointment text` for private appointments, `Contact email`, `Opening hours`, `Address` and `Links menu`.

Every text has an English and an Arabic default. Type your own text in a field only when you want to replace the default.

Messages go to your store email, set in `Settings`, `General`.

### 10.2 Journal and posts

[![Journal: The journal: topic links, the newest story as a large feature, then a grid of posts.](images/journal-en.jpg)](images/journal-en.jpg)

[![Journal post: A journal post set as a catalogue essay, with a framed image and a large first letter.](images/article-en.jpg)](images/article-en.jpg)

The `Blog posts` section shows the newest post as a feature when `Feature the newest post` is on. `Show topic links` adds links from your post tags. On a post, the `Blog post` section can show the author and a `Large first letter`.

### 10.3 Normal pages

[![Normal page: A normal page set as a wall text.](images/page-en.jpg)](images/page-en.jpg)

Pages such as shipping or care use the `Page` section. `Eyebrow text` and `Alignment` set the title.

### 10.4 Collections list and 404

[![All collections: All collections as a hall of plinths.](images/collections-list-en.jpg)](images/collections-list-en.jpg)

[![Page not found: An empty stepped plinth with the outline of a missing piece, a search field and products.](images/not-found-en.jpg)](images/not-found-en.jpg)

The `Collections list page` section sets the columns. Collections without products are skipped. The `Page not found` section has its own `Heading`, `Show ring drawing`, `Show products` and a `Collection` for the products.

## 11. The footer

[![Footer: The footer on lapis: the store name, numbered menus, the letter panel and the base row.](images/footer-en.jpg)](images/footer-en.jpg)

Click `Footer` in the left list:

- `Layout`: `Treasury: bead string, numbered menus and letter panel`, `Columns`, `Brand and columns` or `Centred`.
- `Show store name` and `Text under the store name`.
- Blocks: `Menu`, `Text` and `Newsletter`.
- Switches for social icons, Follow on Shop, country and language selectors, payment icons, policy links and Powered by Shopify.

## 12. Editing any page

The page picker at the top of the theme editor lists every kind of page: home, products, collections, pages, blogs, cart, search, password and 404.

1. Pick the kind of page.
2. Pick a real item, for example one product.
3. Change sections and blocks on the left. A change here affects every page that uses the same template, for example every product.

To give some products or pages a different layout:

1. In the page picker, open the template and choose `Create template`.
2. Name it, for example `product.watch`, and set it up. A watch does not need the ring size guide or engraving, so you can remove those blocks there.
3. In the product admin, set `Theme template` to the new template.

For changes the editor cannot make, use `Themes`, `...`, `Edit code`. Duplicate the theme first, because code edits have no undo after you save.

`Edit default theme content` in the same menu lets you change any built-in text, such as button labels, in every language.

## 13. Arabic and other languages

1. In `Settings`, `Languages`, add Arabic and publish it.
2. In `Settings`, `Markets`, turn the language on for your markets.

The theme flips to right to left by itself and loads the Arabic font. Theme texts such as buttons, labels and the default section texts already come in English and Arabic. Arabic metal names, such as ذهب أصفر, also get their drawn metal colour.

Your own content (product names, descriptions, collections, pages and posts) needs translating in the Translate & Adapt app. Texts that you type into section settings also get translated there, under `Theme`.

## 14. On phones

[![Home on a phone: The home page on a phone.](images/m-home-en.jpg)](images/m-home-en.jpg)

[![Phone menu: The phone menu.](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Product on a phone: A product page on a phone.](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Collection on a phone: A collection page on a phone, with the filter and sort bar.](images/m-collection-en.jpg)](images/m-collection-en.jpg)

[![Cart on a phone: The cart drawer on a phone.](images/m-cart-en.jpg)](images/m-cart-en.jpg)

[![Contact on a phone: The contact form on a phone.](images/m-contact-en.jpg)](images/m-contact-en.jpg)

Every section has its own phone layout. You do not need to set anything. Some sections have a separate setting for phones, such as `Columns on mobile` and `Logo width on mobile`.

## 15. Troubleshooting

**Products show as sold out for shoppers in some countries.** Check `Settings`, `Markets`. If a country is in a separate market without its own product catalogue or shipping, Shopify shows products as unavailable there. Adding those countries to your main market, with a shipping rate in `Settings`, `Shipping and delivery`, fixes it.

**Products say sold out although you have stock.** Check that the stock is at a location that ships online orders, in `Settings`, `Locations`.

**English text shows on the Arabic store.** If you typed English into a section setting, that text shows in every language until you translate it in Translate & Adapt. Clear the field to go back to the built-in English and Arabic text.

**No filters on the collection page.** Install Search & Discovery and add filters there.

**Metal options show as plain buttons.** Check that the option name is in `Option names shown as tiles` in the `Variant picker` block.

**The size guide link does not show.** The product needs a size option named as in `Size option names` in the `Size guide` block, or turn off `Only show when the product has a size option`.

**Engraving shows on products that cannot be engraved.** Set `Only for products with this tag` and tag the products that can be engraved, or set the `puabi.engravable` metafield to false on the others.

**The contact form sends nothing.** Check the store email in `Settings`, `General`, and look in your spam folder.

## 16. Support

Email info@zeronkit.com. Help is best effort.

## 17. Changelog

1.0.0: first release.
