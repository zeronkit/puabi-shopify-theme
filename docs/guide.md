# Puabi theme guide

Version 1.0.0. Made by ZeronKit (https://zeronkit.com).

Labels in `code style` are the exact words you see in the Shopify theme editor.

## 1. What Puabi is for

Puabi is a free Shopify theme for jewellery stores. It suits rings, necklaces, earrings, bracelets and watches. It works in English and Arabic. When a shopper picks Arabic, the whole store turns to read from right to left.

Someone buying jewellery online can't hold the piece. So they have the questions they would ask a shop assistant. What metal is it? Will the ring fit my finger? Is the stone real, and is there a certificate? Can I engrave it, or send it as a gift? Puabi answers each one on the page. Metals show as small round tiles. A ring size guide opens from the home page and from every ring. A certificate panel lists the metal, the stone and the carat. Engraving and gift wrap sit right above the buy button.

[![Puabi home page in full: The whole Puabi jewellery home page in the Treasury style, from the announcement bar to the lapis footer.](images/home-overview-en.jpg)](images/home-overview-en.jpg)

### Why it looks like a museum

Puabi was a queen of Ur, in the south of today's Iraq, about 4,500 years ago. Her tomb in the Royal Cemetery of Ur was dug up in the 1920s. She lay in a cape of lapis lazuli, carnelian and gold beads. She wore a headdress of gold leaves, large gold earrings and rings on her fingers. A small cylinder seal in the tomb carried her name and the title queen. Her jewellery is still one of the best known treasures of the ancient world, and today it sits behind glass in museums.

That is where the theme's design comes from. It is called Treasury, and it shows your pieces the way a museum shows hers:

- Lapis blue and gold on limestone ivory, the colours of her cape.
- A small gold willow leaf as the ornament, like the leaves of her headdress.
- Bead strings as the lines between parts of the page.
- Stepped corners on photo frames, like the stepped walls of a ziggurat.
- Product cards set as museum object labels. The piece sits on a plaster panel with its label below.

Small objects need calm space around them. And gold and stones show up well on ivory and lapis.

### What Puabi adds for jewellery

- A ring size guide. It is a side drawer with measuring steps, a millimetre converter and a size chart. It opens from the home page and from every product with a size option.
- Metal and stone tiles. Options named Metal or Stone show round tiles with the variant photo or a drawn metal or stone colour.
- Engraving and gift options on the product page: engraving with a live preview, gift wrap and a gift note. They are saved on the order.
- A certificate and care panel with the metal, the stone, the carat and the certificate number.
- A close-up loupe on product photos.
- Home sections made for jewellery: shop by metal, a gift finder by price, hallmarks and a story wall text.
- Arabic built in. The Cairo font loads only on Arabic pages.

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

## 2. Install, preview and publish

### 2.1 Upload the theme

1. Download the Puabi zip file from https://zeronkit.com/puabi/. Do not unzip it.
2. In Shopify admin, open `Online Store` and then `Themes`.
3. Click `Add theme` (on some stores it is `Import`) and choose `Upload zip file`.
4. Pick the Puabi zip file. After a few seconds it shows up in your theme library.

### 2.2 Preview and publish

1. In the theme library, click `Customize` next to Puabi. The theme editor opens.
2. Look at the home page, a collection, a ring and the cart. Use the page picker at the top of the editor to move between them.
3. When everything looks right, go back to `Themes`, open the `...` menu next to Puabi and click `Publish`.

### 2.3 Updating later

A theme uploaded from a zip file does not update by itself. When a new version comes out:

1. In `Themes`, open the `...` menu of your current Puabi and click `Duplicate`. The copy is your backup.
2. Upload the new zip file as in 2.1. It arrives as a new theme in the library.
3. Open the new theme in the editor and set it up. Your old settings stay in the old theme, so check the header, the home page and your colours.
4. Publish the new theme only when every page looks right. Keep the old copy for a while in case you need something from it.

If you use GitHub, you can also connect a copy of the theme with `Add theme`, `Connect from GitHub`. Shopify then pulls each change you push to that branch.

## 3. Prepare your pieces first

Puabi builds its pages from your products. The metal tiles, the size guide link and the certificate panel all read what you enter on each product. Every home section also fills itself with your own pieces when you leave it empty. When a field is empty, the page leaves that part out, and a store with thin product data ends up looking bare. So set up the products before you touch the design.

### 3.1 Options: metal, stone and size

The names of your options decide what the product page shows.

- Call the metal option `Metal` and the stone option `Stone` or `Gemstone`. The theme then shows them as round tiles. Metal names such as yellow gold, rose gold, white gold and silver get a drawn metal colour, in English and in Arabic.
- Call the size option `Size` or `Ring size`. The size guide link only shows on products with a size option.

### 3.2 Photos

- Use at least three photos per piece, on a calm background. The first one is the main photo. The second one shows when a shopper hovers over a card.
- Give each metal its own variant image. When a shopper picks rose gold, the gallery then shows only the rose gold photos.
- If you don't use variant images, write the metal in the photo's alt text after the word "in", for example "Ring in rose gold". The gallery uses that too.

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

But you don't need all of them. Every block hides the parts that have no data. Without the metal and stone metafields, the certificate panel uses the metal and stone the shopper picked. Without the materials and fit metafields, the tabs look for headings with those names in the product description.

A good start for fine jewellery is `puabi.carat` and `puabi.certificate_number`. Shoppers look for those two before they spend a lot.

### 3.4 Collections

Make one collection per kind of piece, for example Rings, Necklaces, Earrings, Bracelets and Watches. You can add collections by metal or by occasion too, such as Bridal. Give every collection an image. These images show up in the category medallions, the Shop navigator, the collection page and the collections list.

### 3.5 Menus

In `Online Store`, `Navigation`:

- `Main menu` drives the header links and the Shop navigator. A link with child links opens as a panel. Links to collections show the collection photo.
- `Footer menu` fills a footer column. Add a second menu for the second column.

### 3.6 Pages

Create these pages in `Online Store`, `Pages`, so every link in the theme leads somewhere:

- `Contact`, with the theme template `page.contact`.
- `Ring size guide`, with the handle `ring-size-guide`. The size guide drawer shows it on every product.
- `About`, `Shipping and returns` and `Care`.

### 3.7 Journal

Create a blog called `Journal` with a few posts. Care guides and sizing help suit a jewellery store well, such as how to clean silver or how to measure a finger. Give every post an image and one or two tags. The tags become the topic links at the top of the journal page.

## 4. The product page

Shoppers decide here, so set this page up first. Puabi shows the piece on a large stage. The details sit beside it in a framed display case.

[![Puabi product page: The Royal Solitaire Ring on the display stage with thumbnails, beside the display case with ring size buttons, engraving, gift wrap and the stock box.](images/product-top-en.jpg)](images/product-top-en.jpg)

Open a product in the editor and click `Product information`. The section settings change the gallery and the frame:

- `Gallery layout`: `Stage with thumbnails` or `Single column`. `Thumbnails` can sit beside the image, below it, or be hidden.
- `Image zoom`: `Close-up on hover and lightbox`, `Lightbox only` or `None`. With the close-up, the photo grows under the pointer like a jeweller's loupe, so shoppers can see the stone setting. On touch screens a tap opens the lightbox.
- `Media position on large screens` and `Media width`.
- `Show only the selected colour's images`. Leave it on when each metal has its own photos (see 3.2).
- `Alignment`, `Show the display case frame` and `Keep product details in view while scrolling`. The last one keeps the buy button next to the photos while the shopper scrolls through them.

The details are made of blocks. Drag them to change their order, or remove the ones you don't need:

- `Title` (with an `Eyebrow text` from the collection, vendor or product type, and `Show SKU` for a reference number), `Price`, `Divider` and `Text`.
- `Variant picker`: buttons or a dropdown. `Show metal and stone options as image tiles` and `Option names shown as tiles` set the round tiles.
- `Size guide`: see 5.2.
- `Engraving and gift`: see 4.1.
- `Buy buttons`: quantity, add to cart, the Buy it now button, pickup availability, and a box that says if the piece is in stock and when it ships.
- `Certificate and care`: see 4.2.
- `Description`, `Collapsible tab`, `Complementary products` and `Custom Liquid`.

A `Collapsible tab` can fill itself. Its `Content source` can be `Automatic, from the heading`, `Materials and care`, `Shipping and returns`, `Fit` or `Custom text only`. With the automatic choice, the heading decides. A tab called "Materials and care" gets the materials text, a tab called "Fit" or "Size" gets the fit notes, and a tab called "Shipping" gets the shipping text. The materials and fit text comes from the metafields in 3.3, or from the matching heading in the description.

### 4.1 Engraving and gift

[![Puabi engraving and gift block: The engraving field with a live preview of the word Always, and the gift wrap option under the ring size guide link.](images/product-personalise-en.jpg)](images/product-personalise-en.jpg)

Jewellery is often a gift, and buyers like to add a name or a date. The `Engraving and gift` block puts these choices next to the buy button.

Under `Engraving`:

- `Show engraving field` turns it on.
- `Only for products with this tag` limits it to tagged pieces. Use it when only some pieces can take an engraving.
- `Label` and `Placeholder` set the words in and above the field.
- `Maximum characters` sets the limit. Match it to the space on your smallest band.
- `Show engraving preview` shows the text in a serif font as the shopper types.

Under `Gift options`:

- `Show gift wrap option` with its `Label` and `Note`. Use the note to say what the wrap looks like.
- `Show gift note field` with its `Note label` and `Maximum characters`.

Shopify saves the answers on the order as line item properties. You see them in the cart, the order and the order emails. The `puabi.engravable` and `puabi.engraving_max` metafields change the engraving for one product.

### 4.2 Certificate and care

[![Puabi certificate and care panel: 18k yellow gold, a salt and pepper diamond, a 1.0 ct centre stone and the certificate number, with the care advice tab below.](images/product-certificate-en.jpg)](images/product-certificate-en.jpg)

Shoppers read this panel to see what they are buying. The `Certificate and care` block shows a `Heading` and a `Text`. When `Show metal, stone and certificate details` is on, the details follow.

It reads the `puabi` metafields first (see 3.3). Without them, it uses the options named in `Option names that hold the metal` and `Option names that hold the stone`. So the panel still works on a store with no metafields.

`Certificate link label` and `Certificate link` add one link for every product, for example to a page about your grading. `Show care advice`, `Care heading` and `Care advice` add the care text.

### 4.3 Related products

[![Puabi related products: The You may also love row of rings and earrings on the sand band under a product.](images/product-related-en.jpg)](images/product-related-en.jpg)

Shopify picks these products. You can change them in the Search & Discovery app. Until Shopify has recommendations, the row shows pieces from the same collection. `Layout` can be `Grid` or `Scrolling row`.

## 5. Ring sizes

If a shopper orders the wrong size, the ring comes back to you. Puabi puts the same sizing help in two places, a band on the home page and a link on each ring.

### 5.1 The ring size band on the home page

[![Puabi ring size band: The night lapis Ring size guide section on the home page, with a ring drawing and the Open the size guide button.](images/home-ring-sizer-en.jpg)](images/home-ring-sizer-en.jpg)

[![Puabi ring size drawer: The measuring steps, the millimetre converter and the size chart, opened from the home page.](images/home-ring-drawer-en.jpg)](images/home-ring-drawer-en.jpg)

The `Ring size guide` section is a band with a button. The button opens a side drawer.

`Eyebrow text`, `Heading`, `Text` and `Button label` set the band. `Second link label` and `Second link` add a text link. Under `Drawer`:

- `Drawer title` and `How to measure`.
- `Show size converter` adds a field. The shopper types a circumference or diameter in millimetres and sees the size.
- `Note` adds a line under the chart, for example "Between two sizes? Pick the larger one."
- Each `Ring size` block adds one row with `US size`, `UK size`, `EU size`, `Diameter (mm)` and `Circumference (mm)`. Without blocks, a standard chart from US 4 to US 11 shows.

### 5.2 The size guide on a product

[![Puabi size guide drawer on a product: The ring size chart with US, UK and EU sizes, inside diameter and inside circumference, opened from a ring's product page.](images/product-size-guide-en.jpg)](images/product-size-guide-en.jpg)

The `Size guide` block adds a link under the options. It opens a side drawer. `Link label` and `Note` set the link. `Only show when the product has a size option` and `Size option names` decide where it shows. That way earrings don't get a size link.

The drawer takes its content in this order:

1. The `puabi.size_guide` page metafield on the product.
2. The `Size guide page` chosen in the block.
3. A page with the handle `ring-size-guide`.
4. The chart in the block: `Heading`, `Intro text`, `Show ring diagram`, `Chart title`, `Chart columns`, `Chart rows` and `Measuring tips`. Put one row per line and split the cells with `|`.

The `puabi.size_chart` metafield replaces the chart rows for one product. Use it for bracelets or chains that have their own lengths.

## 6. The home page

Each part of the home page is a section. In the theme editor:

- Click a section in the left list to open its settings.
- Drag the six-dot handle to move it up or down.
- Click the eye icon to hide it without deleting it.
- Click `Add section` to add a new one, for example `Opening frame`, `Collection list`, `Content canvas`, `Custom Liquid` or `Apps`.
- Inside a section, `Add block` adds items such as collections, metals, price tiers or hallmarks.

Puabi comes with ten home sections. The ring size band is one of them (see 5.1). Each one fills itself from your own products and collections when nothing is chosen, so it never shows empty. The order below follows a walk into a jeweller's shop, from the window to the cases.

### 6.1 Vitrine hero

[![Puabi Vitrine hero: The heading on a lapis panel, two bracelet photos in stepped frames and a shelf of three numbered pieces on museum labels.](images/home-hero-en.jpg)](images/home-hero-en.jpg)

This is the shop window. It says what your store makes and puts three pieces on a shelf right away.

- `Eyebrow text`, `Heading` and `Text` set the words.
- Two links: `Button label` with `Link`, and `Second link label` with `Second link`.
- `First image` and `Second image` set the photos. Empty images use photos of your newest products. `Frame shape` can be `Arch`, `Oval` or `Panel`.
- `Show the shelf of pieces` adds three numbered pieces under the photos. `Shelf heading` and `Collection` set them. Leave the collection empty to show your newest products.
- `Top padding` and `Bottom padding`.

### 6.2 Category medallions

[![Puabi category medallions: Round photos of rings, necklaces, earrings, bracelets and gemstones strung on one gold thread, each with its product count.](images/home-medallions-en.jpg)](images/home-medallions-en.jpg)

The collections hang on one gold thread, like the beads of Puabi's cape. Use it so shoppers can jump to the kind of piece they want.

Add one `Collection` block per medallion. `Custom label` and `Image` replace the collection's own title and image. `Shape` can be `Round`, `Arch` or `Square`. `Show product count` adds the number of pieces. Blocks without a collection show your store collections in order.

### 6.3 Featured collection

[![Puabi featured collection: The New in the treasury scrolling row with arrows, a View all link and pieces on museum label cards.](images/home-new-in-en.jpg)](images/home-new-in-en.jpg)

A row of pieces from one collection. Use it for new arrivals or a season's edit.

Pick a `Collection`, then set `Products to show`, `Columns on desktop`, `Layout` (`Grid` or `Scrolling row`), `Show arrows on the scrolling row`, `Show View all link` and `Heading style`.

### 6.4 Shop by metal

[![Puabi Shop by metal: Polished discs for yellow gold, rose gold, white gold and sterling silver on a lapis band, each with a short note.](images/home-metals-en.jpg)](images/home-metals-en.jpg)

Many shoppers start with a metal: they only wear gold, or their skin needs silver. This section gives each metal a polished disc.

Each `Metal` block has a `Name`, a `Note`, a `Light tone` and a `Dark tone`. The disc is drawn from the two tones, or you can upload an `Image` instead. Pick a `Collection` or a `Link`. With neither, the disc searches your store for the metal name. Use the note for the fineness, such as "14k, a soft pink glow".

### 6.5 Featured product

[![Puabi featured product: The Ur Coin and Bead Necklace with its photo, price, length buttons, Add to cart and Buy it now.](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

One piece, with everything needed to buy it on the home page. Use it for a best seller or the piece of the season.

Choose a `Product`. `Media to show` sets how many photos appear. `Show accelerated checkout buttons` adds the express payment buttons.

### 6.6 Gift finder

[![Puabi gift finder: Price tier tabs from under 100 to 250 and above, beside earrings from the selected price range.](images/home-gifts-en.jpg)](images/home-gifts-en.jpg)

Gift buyers often pick a budget first and a piece second. The gift finder starts from the price.

Each `Price tier` block has a `Label`, a `Lowest price`, a `Highest price` and a `Collection`. Prices are whole units of your store currency. Set `Highest price` to 0 for no upper limit. Tiers without a collection use all products. `Products to show` and `Columns on desktop` set the grid.

### 6.7 Story wall text

[![Puabi story wall text: A pendant photo in a stepped frame with a numbered caption, beside the From our bench wall text panel.](images/home-story-en.jpg)](images/home-story-en.jpg)

A museum puts a wall text next to an object to tell its story. Use this one to tell yours: who makes the pieces, and how.

`Image` and `Caption` set the photo. `Eyebrow text`, `Heading`, `Text`, `Button label` and `Link` set the wall text.

### 6.8 Hallmarks

[![Puabi hallmarks: Four stamped marks, 750, 925, Ni 0 and 30, for hallmarked gold, solid silver, nickel free and free resizing.](images/home-hallmarks-en.jpg)](images/home-hallmarks-en.jpg)

A hallmark is the stamp inside a piece that proves its metal. Here the stamps carry your store's promises.

Each `Hallmark` block has a `Stamp` (a short code such as 750 or 925), a `Heading` and a `Text`. Use it for things like solid gold, recycled silver, free resizing or a lifetime warranty.

### 6.9 Newsletter

[![Puabi newsletter: The Puabi Letter sign-up form in a framed panel on the sand band.](images/home-newsletter-en.jpg)](images/home-newsletter-en.jpg)

`Eyebrow text`, `Heading` and `Text` set the words. `Layout` can be `Framed panel` or `Plain`. Sign-ups go to your customer list with the newsletter tag.

## 7. Collection and search pages

### 7.1 Collection page

[![Puabi collection banner: The Rings title and description on a lapis label beside the collection photo, with links to the other collections below.](images/collection-head-en.jpg)](images/collection-head-en.jpg)

[![Puabi collection grid: The product count and sort bar above rings on museum label cards, with metal swatches and size marks.](images/collection-grid-en.jpg)](images/collection-grid-en.jpg)

Each collection opens like a room in a gallery, with its name on a label at the door. Open any collection in the editor (page picker, `Collections`) and click `Product grid`:

- `Banner style`: `Vitrine, image with framed label` or `Plaque, text only`. The vitrine uses the collection image, or the first product photo when the collection has none.
- `Show collection description`. Write two lines on each collection, such as the metals and sizes it comes in.
- `Show links to other collections` and `Collection links menu`. When the menu is empty, the first collections that have products show.
- `Products per page`, `Pagination` (`Numbered pages`, `Load more button` or `Infinite scroll`), `Let shoppers choose how many products to show`, `Columns on desktop` and `Columns on mobile`.
- `Enable filtering` and `Enable sorting`. Filters come from the Search & Discovery app.
- `Show colour bar` turns the colour or metal filter into a row of swatch links above the pieces. It needs a colour filter in Search & Discovery.

### 7.2 Search page

[![Puabi search page: The lapis search banner, the popular searches and the newest pieces before a search.](images/search-page-en.jpg)](images/search-page-en.jpg)

[![Puabi search results: Results for gold with tabs for products, articles and pages, the Filter button, the page size and the sort menu.](images/search-results-en.jpg)](images/search-results-en.jpg)

The search page has the same filter and sort bar as collections. `Suggested collection when nothing is found` sets what shows when a search has no results. Popular searches come from `Theme settings`, `Search`. List the words your shoppers type, such as gold, pearl or lapis.

## 8. The header and the footer

The header and the footer frame every page. Set them once, after the product and home pages.

### 8.1 Announcement bar

[![Puabi header: The announcement bar, the Puabi Studio name plaque, the Search the treasury field, the bag and the menu row over a bead string.](images/header-en.jpg)](images/header-en.jpg)

The header group holds the announcement bar and the header. Click `Announcement bar` in the left list. Add one `Message` block per message, each with its own text, link and icon. Use it for delivery, gift boxes or free resizing.

`Display` can be `Static`, `Rotating fade` or `Marquee`. `Time per message` and `Pause on hover` control the movement. Moving messages always have a pause button. `Let shoppers close the bar` adds a close button.

### 8.2 Logo

1. Click `Header`.
2. Under `Logo`, click `Select image` and upload your logo. A transparent PNG or an SVG works best.
3. Set `Logo width on desktop` and `Logo width on mobile`.

Without a logo image, the header shows `Text logo`, or the store name when that is empty. `Text logo font` and `Text logo size` change how it looks. Many stores can skip the image, because the name on the plaque already reads like an engraved sign.

### 8.3 Header layout and logo position

`Layout` changes the whole header shape:

- `Treasury: logo plaque, search field, menu row and bead string`: the default. The name sits on a plaque with a gold rule, next to a boxed search field, the language picker, account and the bag. The menu runs below, over a bead string.
- `Logo left, menu inline`
- `Logo centred, menu below`
- `Logo centred, menu split`
- `Minimal, menu button only`
- `Editorial masthead`
- `Side bar (desktop)`, with `Side header edge` to pick the side.

`Logo position` moves the logo to the start, the centre or the end in the layouts that allow it.

### 8.4 Menu, Shop navigator and search

- `Menu` picks the menu for the header links.
- `Show the Shop navigator button` adds the Shop button. It opens the menu with collection photos. `Navigator button label` changes its word. On phones this is always the menu.
- `Quick link menu` adds an optional row of pill links under the header.
- `Hide the first menu item` hides the first link. Use it when that link is a "Shop" link that the Shop button already covers.

[![Puabi Shop navigator: The numbered menu with collection photos for rings, necklaces, earrings and bracelets, and the country and language pickers at the bottom.](images/navigator-en.jpg)](images/navigator-en.jpg)

- `Show search` adds the search field. It opens a panel with live suggestions and your popular searches.

[![Puabi search panel: Live suggestions for gold with product photos and a journal article, above the popular searches.](images/search-overlay-en.jpg)](images/search-overlay-en.jpg)

- `Show account`, `Show cart`, `Show country/region selector` and `Show language selector` turn the other parts on or off.
- `Sticky header`: `Not sticky`, `Always visible` or `Show when scrolling up`.
- `Transparent over the first section on the home page` lets the header sit over the first section until the shopper scrolls. `Text and icon colour when transparent` and `Logo when transparent` keep it readable over a dark photo.
- `Color scheme` and `Menu and search color scheme` set the header colours.

### 8.5 Footer

[![Puabi footer: The store name, two numbered menus, The Puabi Letter sign-up panel, the country and language pickers and the payment icons on lapis.](images/footer-en.jpg)](images/footer-en.jpg)

Click `Footer` in the left list:

- `Layout`: `Treasury: bead string, numbered menus and letter panel`, `Columns`, `Brand and columns` or `Centred`.
- `Show store name` and `Text under the store name`. One line on what you make is enough.
- Blocks: `Menu`, `Text` and `Newsletter`.
- Switches for social icons, Follow on Shop, country and language selectors, payment icons, policy links and Powered by Shopify.

## 9. The cart

[![Puabi cart drawer: The Royal Solitaire Ring with its ring size, the free delivery bar, the subtotal and the Check out button.](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

[![Puabi cart page: The ring listed as an inventory line, and a lapis slip with the gift message or engraving note, the total and three assurance lines.](images/cart-page-en.jpg)](images/cart-page-en.jpg)

`Theme settings`, `Cart`, `Cart type` chooses between the drawer and a full page. The drawer keeps shoppers on the page they were on. The full page is set as an inventory record, with the total on a lapis slip.

On the cart page (`Cart` section):

- `Order note label` names the note field. It shows when `Enable order note` is on in `Theme settings`, `Cart`. Shoppers can use it for a gift message or an engraving note.
- `Show assurance lines` with `Assurance line 1`, `Assurance line 2` and `Assurance line 3`. Use them for things like free resizing or insured delivery. These lines sit right above the checkout button, where a nervous buyer looks last.
- Under `Empty cart`: `Show suggested products`, `Heading` and `Suggested collection when nothing is found`.

## 10. Contact, journal and other pages

### 10.1 Contact

[![Puabi contact page: The Write to the studio form with name, email, topic, order number and message, beside the Private viewings card with email, hours and helpful pages.](images/contact-en.jpg)](images/contact-en.jpg)

Buyers of costly pieces often want to talk first. The contact page works like a curator's desk: a form on one side, and a card for private appointments on the other.

The page uses the `page.contact` template. It holds the `Page` section for the title and the `Contact form` section:

- `Eyebrow text`, `Heading`, `Intro text`, `Button label` and `Success message`.
- `Layout`: `Form only` or `Form and information column`.
- Form fields are blocks: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`. `Topics` takes a list separated by commas, such as Sizing, Engraving, Repairs.
- The side column has an `Image`, plus `Appointment heading` and `Appointment text` for private appointments. It also has `Contact email`, `Opening hours`, `Address` and `Links menu`.

Every text has an English and an Arabic default. Type your own text in a field only when you want to replace the default.

Messages go to your store email, set in `Settings`, `General`.

### 10.2 Journal and posts

[![Puabi journal: The newest story, Pearl Care Basics, as a large lapis feature above a grid of jewellery care posts.](images/journal-en.jpg)](images/journal-en.jpg)

[![Puabi journal post: A pearl care article set as a catalogue essay, with a framed photo, a large first letter and tag links at the end.](images/article-en.jpg)](images/article-en.jpg)

The `Blog posts` section shows the newest post as a feature when `Feature the newest post` is on. `Show topic links` adds links from your post tags at the top. On a post, the `Blog post` section can show the author and a `Large first letter`, like an essay in an exhibition catalogue.

### 10.3 Normal pages

[![Puabi shipping page: The Shipping and Returns page set as a wall text, with a gold leaf before each heading.](images/page-en.jpg)](images/page-en.jpg)

Pages such as shipping or care use the `Page` section. `Eyebrow text` and `Alignment` set the title.

### 10.4 Collections list and 404

[![Puabi collections list: Six collections in stepped frames, each on a lapis label with its product count and an arrow.](images/collections-list-en.jpg)](images/collections-list-en.jpg)

[![Puabi 404 page: An empty stepped plinth with the outline of a missing piece, the Object 404 label, a search field, popular collections and products.](images/not-found-en.jpg)](images/not-found-en.jpg)

The `Collections list page` section sets the columns. Collections without products are skipped. The `Page not found` section treats a missing page like an empty museum plinth. It has its own `Heading`, `Show ring drawing`, `Show products` and a `Collection` for the products.

### 10.5 Password page

While you build the store, Shopify can hide it behind a password. The `Password page` section shows your store name. `Show newsletter sign-up` lets visitors leave their email, so you can tell them when you open.

## 11. Colours, fonts and style

The demo shows the Treasury look in full. You can keep it, soften it, or swap it for another jeweller's palette. Open the theme editor and click the paint brush icon on the left (`Theme settings`).

### 11.1 Ready-made styles

`Style` holds choices that change the whole store at once:

- `Palette`: Ivory and gold, Onyx (dark), Champagne, Rose gold, Emerald (dark), Sapphire, Pearl and silver or Garnet. Pick one that suits your metal. Pearl and silver fits a silver brand, for example, and Rose gold fits a bridal one. Pick `Custom (use the colour schemes)` to set every colour yourself. The lapis and gold in the demo are the custom schemes.
- `Background style`: Solid, Soft gradient, Two-tone sections or Dark mode.
- `Font pairing`: ready pairs of heading and body fonts, or `Custom (font pickers)` to use the font pickers. `Arabic friendly` is a good pick for a store whose shoppers read Arabic first.
- `Heading scale`, `Corners`, `Button style`, `Product card style` and `Spacing`. `Product card style` can be `Vitrine: centred, display case`, `Minimal`, `Framed` or `Text over image`. The vitrine card is the museum label.
- `Animations`: Off, Subtle or Expressive. Shoppers who ask their device for less motion never see movement.

### 11.2 How to change the colours

The theme uses six colour schemes. Each section picks one of them, so changing a scheme changes every section that uses it.

1. In `Theme settings`, open `Colors`.
2. Click a scheme, for example `Scheme 1`.
3. Change its `Background`, `Text`, `Accent and links`, `Button` and `Button label` colours. The accent is the metal tone. It colours links, the leaf ornament and thin frames. The preview updates as you go.
4. Click `Save` at the top right.

To give one section a different look, click that section in the editor and change its `Color scheme` setting. In the demo, scheme 1 is limestone ivory, scheme 2 is lapis blue, scheme 3 is sand and scheme 5 is night lapis.

`Page color scheme` sets the page background behind all sections. `Drawer and pop-up color scheme` sets the cart drawer and the menus.

Keep text and background contrast high so everyone can read your store.

### 11.3 Fonts

In `Typography`, pick a `Heading font` and a `Body font` from Shopify's font library. Change their sizes with `Heading size` and `Body size`. The demo uses Gilda Display for headings and Figtree for text.

Arabic is handled for you. When a shopper views the store in Arabic, the theme loads the Cairo font for Arabic letters only. English words keep your chosen font, and Arabic text stays clear.

### 11.4 Other theme settings

- `Layout`: `Page width` and `Corner radius`.
- `Product cards`: `Image ratio`, second image on hover, sizes in stock, colour swatches, vendor, `Size option names`, `Colour option names` and `Show New badge for` a number of days. The sizes and swatches let a shopper see on the card if a ring comes in their size and metal.
- `Cart`: `Cart type` (drawer or page), an order note and currency codes.
- `Search`: `Enable search suggestions` and your `Popular searches` (separate them with commas).
- `Brand assets`: the favicon and the logo used for sharing and gift cards.
- `Social media`: links for the footer icons.
- `Theme credit`: turns the small "Theme by ZeronKit" link in the footer on or off.

## 12. Editing any page

The page picker at the top of the theme editor lists every kind of page: home, products, collections, pages, blogs, cart, search, password and 404.

1. Pick the kind of page.
2. Pick a real item, for example one product.
3. Change sections and blocks on the left. A change here affects every page that uses the same template, for example every product.

To give some products or pages a different layout:

1. In the page picker, open the template and choose `Create template`.
2. Name it, for example `product.watch`, and set it up. A watch does not need the ring size guide or engraving, so you can remove those blocks there.
3. In the product admin, set `Theme template` to the new template.

For changes the editor can't make, use `Themes`, `...`, `Edit code`. Duplicate the theme first, because code edits have no undo after you save.

`Edit default theme content` in the same menu lets you change any built-in text, such as button labels, in every language.

## 13. Arabic and other languages

1. In `Settings`, `Languages`, add Arabic and publish it.
2. In `Settings`, `Markets`, turn the language on for your markets.

The theme turns to right to left by itself and loads the Arabic font. Theme texts such as buttons, labels and the default section texts already come in English and Arabic. Arabic metal names, such as ذهب أصفر, also get their drawn metal colour.

Your own content (product names, descriptions, collections, pages and posts) needs translating in the Translate & Adapt app. Texts you type into section settings also get translated there, under `Theme`.

## 14. On phones

[![Puabi home on a phone: The announcement bar, the header with menu, search and bag, and the Vitrine hero on a lapis panel.](images/m-home-en.jpg)](images/m-home-en.jpg)

[![Puabi phone menu: The Shop navigator as a numbered full screen menu, with the country and language pickers at the bottom.](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Puabi product on a phone: The Royal Solitaire Ring with ring size buttons, the size guide link, the engraving preview and gift wrap.](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Puabi collection on a phone: Rings in two columns with the sort menu, the product count, metal swatches and size marks.](images/m-collection-en.jpg)](images/m-collection-en.jpg)

[![Puabi cart on a phone: The cart drawer with the ring and its size, the free delivery bar, the subtotal and Check out.](images/m-cart-en.jpg)](images/m-cart-en.jpg)

[![Puabi contact on a phone: The Write to the studio form with full width fields for name, email, topic, order number and message.](images/m-contact-en.jpg)](images/m-contact-en.jpg)

Many of your shoppers will see the store on a phone. Every section has its own phone layout, and you don't need to set anything. Some sections have a separate setting for phones, such as `Columns on mobile` and `Logo width on mobile`.

## 15. Troubleshooting

**Products show as sold out for shoppers in some countries.** Check `Settings`, `Markets`. If a country is in a separate market without its own product catalogue or shipping, Shopify shows products as unavailable there. Add those countries to your main market, with a shipping rate in `Settings`, `Shipping and delivery`.

**Products say sold out although you have stock.** Check that the stock is at a location that ships online orders, in `Settings`, `Locations`.

**English text shows on the Arabic store.** If you typed English into a section setting, that text shows in every language until you translate it in Translate & Adapt. Clear the field to go back to the built-in English and Arabic text.

**No filters on the collection page.** Install Search & Discovery and add filters there.

**Metal options show as plain buttons.** Check that the option name is in `Option names shown as tiles` in the `Variant picker` block.

**The size guide link does not show.** The product needs a size option named as in `Size option names` in the `Size guide` block. Or turn off `Only show when the product has a size option`.

**Engraving shows on products that can't be engraved.** Set `Only for products with this tag` and tag the products that can be engraved. Or set the `puabi.engravable` metafield to false on the others.

**The gallery shows the photos of every metal.** Give each metal variant its own image, or name the metal in the photo alt text (see 3.2).

**The contact form sends nothing.** Check the store email in `Settings`, `General`, and look in your spam folder.

## 16. Support

Email info@zeronkit.com. Help is best effort.

## 17. Changelog

1.0.0: first release.
