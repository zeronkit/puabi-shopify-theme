# Puabi theme guide

Version 1.1.0, 26 November 2026. Made by ZeronKit (https://zeronkit.com).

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
- One piece at a time, in its own case. Pieces stand on plinths over a double gold shelf line, the way a museum puts one object in each glass case.
- Everything sits on one centre line. The home window, the product, the menu, the search and the cart all open as a centred case.

Small objects need calm space around them. And gold and stones show up well on ivory and lapis.

### What Puabi adds for jewellery

- A ring size guide. It is a side drawer with measuring steps, a millimetre converter and a size chart. It opens from the home page and from every product with a size option.
- Metal and stone tiles. Options named Metal or Stone show round tiles with the variant photo or a drawn metal or stone colour.
- Engraving and gift options on the product page: engraving with a live preview, gift wrap and a gift note. They are saved on the order.
- A certificate and care label with the metal, the stone, the carat and the certificate number.
- A free delivery bar in the cart, and an open field for a gift message or an engraving note.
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

Make one collection per kind of piece, for example Rings, Necklaces, Earrings, Bracelets and Watches. You can add collections by metal or by occasion too, such as Bridal. Give every collection an image. These images show up in the category medallions, the cameos of the cabinet menu, the collection page and the collections list.

### 3.5 Menus

In `Online Store`, `Navigation`:

- `Main menu` drives the header links and the cabinet menu. A link with child links opens as a drawer. Links to collections show the collection photo as a round cameo.
- `Footer menu` fills a footer column. Add a second menu for the second column.

### 3.6 Pages

Create these pages in `Online Store`, `Pages`, so every link in the theme leads somewhere:

- `Contact`, with the theme template `page.contact`.
- `Ring size guide`, with the handle `ring-size-guide`. The size guide drawer shows it on every product.
- `Questions and answers`, with the theme template `page.faq`. It has its own template, so you can change its layout without touching your other pages.
- `About`, `Shipping and returns` and `Care`.

### 3.7 Journal

Create a blog called `Journal` with a few posts. Care guides and sizing help suit a jewellery store well, such as how to clean silver or how to measure a finger. Give every post an image and one or two tags. The tags become the topic links at the top of the journal page.

## 4. The product page

Shoppers decide here, so set this page up first. In Puabi the piece stands alone in the middle of the page, on a plinth, the way a museum shows its best object. The buying case sits under it, and two museum labels below tell the rest.

[![Puabi product page vitrine: The Lumen Eternity Band centred on its plinth with thumbnails below, and the price with a red Sale tag, the old price and the free delivery line.](images/product-top-en.jpg)](images/product-top-en.jpg)

Open a product in the editor and click `Product information`. The section settings change the gallery and the frame:

- `Media position on large screens`: `Centred vitrine, details under the picture` is the default. `Start` and `End` put the picture on one side and the details on the other.
- `Gallery layout`: `Stage with thumbnails` or `Single column`. `Thumbnails` can sit beside the image, below it, or be hidden. The vitrine looks best with `Below the image`.
- `Image zoom`: `Close-up on hover and lightbox`, `Lightbox only` or `None`. With the close-up, the photo grows under the pointer like a jeweller's loupe, so shoppers can see the stone setting. On phones and tablets the hint says "Tap to zoom", and a tap opens the lightbox.
- `Media width`, `Keep the gallery in view while scrolling` and `Show only the selected colour's images`. Leave the last one on when each metal has its own photos (see 3.2).
- `Alignment`, `Show the display case frame` and `Keep product details in view while scrolling`.

The details are made of blocks. Drag them to change their order, or remove the ones you don't need. In the vitrine, the theme sorts them for you:

- The buying blocks stay in the narrow case under the picture: `Title`, `Price`, `Variant picker`, `Size guide`, `Engraving and gift`, `Buy buttons`, `Divider` and `Text`.
- `Certificate and care`, and a `Collapsible tab` that shows shipping, go to the first label, Certificate and care.
- `Description` and the other tabs go to the second label, Piece details.
- `Complementary products` sits under the two labels.

What each block does:

- `Title` (with an `Eyebrow text` from the collection, vendor or product type, and `Show SKU` for a reference number).
- `Price` shows the price, and on a sale a red Sale tag with the old price struck through. One line under it tells the shopper about free delivery and returns. Its amount comes from `Free delivery from (store currency)` (see 9.1).
- `Variant picker`: buttons or a dropdown. `Show metal and stone options as image tiles` and `Option names shown as tiles` set the round tiles.
- `Size guide`: see 5.2.
- `Engraving and gift`: see 4.1.
- `Buy buttons`: quantity, Add to cart, the Buy it now button, pickup availability, and a small box that says if the piece is in stock. Add to cart is the one filled button. Buy it now has an outline, so the eye goes to Add to cart first.
- `Certificate and care`: see 4.2.
- `Description`, `Collapsible tab`, `Complementary products` and `Custom Liquid`.

A `Collapsible tab` can fill itself. Its `Content source` can be `Automatic, from the heading`, `Materials and care`, `Shipping and returns`, `Fit` or `Custom text only`. With the automatic choice, the heading decides. A tab called "Materials and care" gets the materials text, a tab called "Fit" or "Size" gets the fit notes, and a tab called "Shipping" gets the shipping text. The materials and fit text comes from the metafields in 3.3, or from the matching heading in the description.

### 4.1 The buying case: size, engraving and gift

[![Puabi buying case: Ring size buttons, the size guide link, an engraving field with its Always preview, the gift wrap box, Add to cart and an outlined Buy it now.](images/product-personalise-en.jpg)](images/product-personalise-en.jpg)

Jewellery is often a gift, and buyers like to add a name or a date. The `Engraving and gift` block puts these choices inside the buying case, right above Add to cart.

Under `Engraving`:

- `Show engraving field` turns it on.
- `Only for products with this tag` limits it to tagged pieces. Use it when only some pieces can take an engraving.
- `Label` and `Placeholder` set the words in and above the field.
- `Maximum characters` sets the limit. Match it to the space on your smallest band.
- `Show engraving preview` shows the text in a small white box as the shopper types.

Under `Gift options`:

- `Show gift wrap option` with its `Label` and `Note`. Use the note to say what the wrap looks like.
- `Show gift note field` with its `Note label` and `Maximum characters`.

Shopify saves the answers on the order as line item properties. You see them in the cart, the order and the order emails. The `puabi.engravable` and `puabi.engraving_max` metafields change the engraving for one product.

### 4.2 The two museum labels

[![Puabi museum labels on a product: The Certificate and care label with 14k white gold, diamond, 1.2 ct and certificate PB-LE-0912, beside the Piece details label with the description and Materials.](images/product-certificate-en.jpg)](images/product-certificate-en.jpg)

Under the buying case, two framed labels sit side by side, like the cards next to an object in a museum. Shoppers read them to see what they are buying. On phones the labels stack.

The first label, Certificate and care, holds the `Certificate and care` block and the delivery and returns tab. The block shows a `Heading` and a `Text`. When `Show metal, stone and certificate details` is on, the details follow.

It reads the `puabi` metafields first (see 3.3). Without them, it uses the options named in `Option names that hold the metal` and `Option names that hold the stone`. So the label still works on a store with no metafields.

`Certificate link label` and `Certificate link` add one link for every product, for example to a page about your grading. `Show care advice`, `Care heading` and `Care advice` add the care text.

The second label, Piece details, holds the description and the materials tab.

### 4.3 Related products

[![Puabi related products: You may also love as a shelf of three small display cases, each with its metal or size choices, on the sand band under a product.](images/product-related-en.jpg)](images/product-related-en.jpg)

Shopify picks these products. You can change them in the Search & Discovery app. Until Shopify has recommendations, the row shows pieces from the same collection. `Layout` can be `Display cases, two large then three`, `Grid` or `Scrolling row`. With display cases and `Products to show` set to 3, you get one shelf of three cases, as in the demo.

### 4.4 Gift cards

[![Puabi gift card page: The Gift Card title, the price, value buttons from $10 to $100 and one Add to cart button, with no Buy it now and no delivery line.](images/product-gift-card-en.jpg)](images/product-gift-card-en.jpg)

A gift card arrives by email, so Puabi leaves out everything about delivery on its page. There is no Buy it now button, no delivery line, no stock box, and no size guide, engraving or certificate. The shopper picks a value and adds the card to the cart. A cart that holds only gift cards shows no free delivery bar.

Create the gift card in `Products`, `Gift cards`. Give it your own photo, for example your gift box, so it doesn't use Shopify's sample image.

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

[![Puabi Vitrine hero: A centred title, a tall arched case with a bracelet between two lower cases on one gold shelf, the buttons under it and three pieces on display this week.](images/home-hero-en.jpg)](images/home-hero-en.jpg)

This is the shop window, and it is built on one centre line: the title at the top, a tall arched case in the middle with a smaller case on each side, all on one gold shelf. The text and the buttons sit under the shelf, and a row of three pieces follows.

- `Eyebrow text`, `Heading` and `Text` set the words.
- Two links: `Button label` with `Link`, and `Second link label` with `Second link`.
- `Centre picture` fills the tall middle case. `First image` and `Second image` fill the two side cases. Empty pictures use photos of your newest products. Your gift card is never picked. `Frame shape` can be `Arch`, `Oval` or `Panel`.
- `Show the shelf of pieces` adds three pieces under the buttons. `Shelf heading` and `Collection` set them. Leave the collection empty to show your newest products.
- `Top padding` and `Bottom padding`.

On a phone the middle case takes the full width and the two side cases sit as a pair under it.

### 6.2 Category medallions

[![Puabi category medallions: Round photos of rings, necklaces, earrings, bracelets and gemstones strung on one gold thread, each with its product count.](images/home-medallions-en.jpg)](images/home-medallions-en.jpg)

The collections hang on one gold thread, like the beads of Puabi's cape. Use it so shoppers can jump to the kind of piece they want.

Add one `Collection` block per medallion. `Custom label` and `Image` replace the collection's own title and image. `Shape` can be `Round`, `Arch` or `Square`. `Show product count` adds the number of pieces. Blocks without a collection show your store collections in order.

### 6.3 Featured collection

[![Puabi featured collection: New in the treasury as a still shelf of three large display cases, each with size buttons, and a View all button under them.](images/home-new-in-en.jpg)](images/home-new-in-en.jpg)

A shelf of pieces from one collection. Use it for new arrivals or a season's edit. Each piece stands in its own case with its size or metal buttons, and the shopper can add it to the cart right there. Pieces with more than one option link to their page instead.

Pick a `Collection`, then set `Products to show`, `Layout`, `Show View all link` and `Heading style`. `Layout` can be:

- `Display cases, two large then three`: the default. With `Products to show` at 3 you get one still shelf of three large cases, as in the demo.
- `Grid`, which uses `Columns on desktop`.
- `Scrolling row`, which uses `Show arrows on the scrolling row`.

### 6.4 Shop by metal

[![Puabi Shop by metal: Polished discs for yellow gold, rose gold, white gold and sterling silver on a lapis band, each with a short note.](images/home-metals-en.jpg)](images/home-metals-en.jpg)

Many shoppers start with a metal: they only wear gold, or their skin needs silver. This section gives each metal a polished disc.

Each `Metal` block has a `Name`, a `Note`, a `Light tone` and a `Dark tone`. The disc is drawn from the two tones, or you can upload an `Image` instead. Pick a `Collection` or a `Link`. With neither, the disc searches your store for the metal name. Use the note for the fineness, such as "14k, a soft pink glow".

### 6.5 Featured product

[![Puabi featured product: A wide band with a close crop of the Ur Coin and Bead Necklace, and a centred plaque over its edge with the price, length buttons, Add to cart and Buy it now.](images/home-spotlight-en.jpg)](images/home-spotlight-en.jpg)

One piece, with everything needed to buy it on the home page. Use it for a best seller or the piece of the season. A wide band shows a close crop of the piece. A centred plaque overlaps the lower edge of the band and holds the name, the price, the options and the buttons.

- Choose a `Product` and an `Eyebrow text`.
- `Band picture` fills the band. A wide, close crop works best, such as a chain or a clasp. When it is empty, the band uses the product photo.
- `Media to show` and `Show accelerated checkout buttons`.

### 6.6 Gift finder

[![Puabi gift finder: Price tier tabs from under 100 to 250 and above, beside earrings from the selected price range.](images/home-gifts-en.jpg)](images/home-gifts-en.jpg)

Gift buyers often pick a budget first and a piece second. The gift finder starts from the price.

Each `Price tier` block has a `Label`, a `Lowest price`, a `Highest price` and a `Collection`. Prices are whole units of your store currency. Set `Highest price` to 0 for no upper limit. Tiers without a collection use all products. `Products to show` and `Columns on desktop` set the grid.

### 6.7 Story wall text

[![Puabi story wall text: A pendant photo in a stepped frame with a numbered caption, beside the From our bench wall text panel.](images/home-story-en.jpg)](images/home-story-en.jpg)

A museum puts a wall text next to an object to tell its story. Use this one to tell yours: who makes the pieces, and how.

`Image` and `Caption` set the photo. `Eyebrow text`, `Heading`, `Text`, `Button label` and `Link` set the wall text.

### 6.8 Hallmarks

[![Puabi hallmarks: One ivory certificate with a double gold border on lapis, listing the 750, 925, Ni 0 and 30 stamps line by line, with a gold ribbon seal at the bottom.](images/home-hallmarks-en.jpg)](images/home-hallmarks-en.jpg)

A hallmark is the stamp inside a piece that proves its metal. In Puabi the stamps sit on one ivory certificate, line by line, with a gold seal at the bottom, like an assay paper. Here they carry your store's promises.

`Eyebrow text` and `Heading` set the title of the certificate. Each `Hallmark` block has a `Stamp` (a short code such as 750 or 925), a `Heading` and a `Text`. Use it for things like solid gold, recycled silver, free resizing or a lifetime warranty. Four lines fill the certificate well.

### 6.9 Newsletter

[![Puabi newsletter: The Puabi Letter sign-up form in a framed panel on the sand band.](images/home-newsletter-en.jpg)](images/home-newsletter-en.jpg)

`Eyebrow text`, `Heading` and `Text` set the words. `Layout` can be `Framed panel` or `Plain`. Sign-ups go to your customer list with the newsletter tag.

## 7. Collection and search pages

### 7.1 Collection page

[![Puabi collection head: The Rings title centred under a round cameo of the collection picture, the description, and links to the other collections between small lozenges.](images/collection-head-en.jpg)](images/collection-head-en.jpg)

[![Puabi collection page: The filter tray with All filters and price bands, Show and Sort at its end, and pieces in display cases on plinths, two large then three smaller.](images/collection-grid-en.jpg)](images/collection-grid-en.jpg)

Each collection opens like a hall in a treasury. Its picture hangs as a small round cameo above the centred title. Under it, a filter tray runs between two gold rules, and the pieces stand in display cases: two large ones, then three smaller ones, all on one centre line. Each case shows the piece's size or metal buttons, and Add to cart appears when the shopper points at it or tabs to it. On touch screens the button is always there.

Open any collection in the editor (page picker, `Collections`) and click `Product grid`:

- `Banner style`: `Cameo, centred with a round picture` is the default. `Vitrine, image with framed label` and `Plaque, text only` are the other choices. The cameo uses the collection image, or the first product photo when the collection has none.
- `Show collection description`. Write two lines on each collection, such as the metals and sizes it comes in.
- `Show links to other collections` and `Collection links menu`. When the menu is empty, the first collections that have products show.
- `Product arrangement`: `Display cases, two large then three` or `Grid of cards`. `Columns on desktop` and `Columns on mobile` only change the grid of cards, because the cases have their own sizes.
- `Products per page`, `Pagination` (`Numbered pages`, `Load more button` or `Infinite scroll`) and `Let shoppers choose how many products to show`. Numbered pages show as a line of numbers between lozenges.
- `Enable filtering` and `Enable sorting`. Filters come from the Search & Discovery app.
- `Show colour bar` turns the colour or metal filter into a row of swatch links above the pieces. It needs a colour filter in Search & Discovery.

How the filter tray fills itself:

- `All filters` opens the full filter drawer.
- When you have a price filter, the tray shows ready price bands, such as Under $250 or $1,000 and above.
- A filter with at least two real choices, such as metal or stone, shows its values as buttons in the tray. A filter group with only one real choice is left out, both in the tray and in the drawer. "Out of stock (0)" is not a real choice.
- A list with fewer than 12 pieces shows only the count and the sort menu. Filters on four rings only get in the way.

### 7.2 Search page

[![Puabi search page: A centred plinth with the Search for a piece field on a double gold line, the popular searches and new pieces before a search.](images/search-page-en.jpg)](images/search-page-en.jpg)

[![Puabi search results: Results for gold on a centred plinth, the result type words between lozenges, the filter tray and the first pieces in display cases.](images/search-results-en.jpg)](images/search-results-en.jpg)

[![Puabi empty search: An empty glass case outline with Nothing in this case for zzqx, a search hint, the popular words and three pieces from the same case.](images/search-empty-en.jpg)](images/search-empty-en.jpg)

The search page opens like the collection page, on one centre line. The field sits on a plinth with a double gold line under it. Under it, words for products, stories and pages let the shopper switch the type of result. Pieces use the same display cases and filter tray as collections. Stories and pages show as a centred list.

When nothing is found, the page shows an empty case with the words the shopper typed, the popular searches, and three pieces from `Suggested collection when nothing is found` in the `Search results` section. The same section has `Products per page`, `Pagination`, `Enable filtering` and `Enable sorting`.

Popular searches come from `Theme settings`, `Search`. List the words your shoppers type, such as gold, pearl or lapis. On the Arabic store common words such as Gold, Rings or Lapis show in Arabic, and the link still searches for your word.

## 8. The header and the footer

The header and the footer frame every page. Set them once, after the product and home pages.

### 8.1 Announcement bar

[![Puabi header on a computer: The announcement bar, the Puabi Studio name plaque, the Search the treasury field, the Shop button in the menu row and the Bag over a bead string.](images/header-en.jpg)](images/header-en.jpg)

The header group holds the announcement bar and the header. Click `Announcement bar` in the left list. Add one `Message` block per message, each with its own text, link and icon. Use it for delivery, gift boxes or free resizing.

Keep each message short, three to five words, such as "Free ring resizing" or "Every piece gift boxed". Then it stays on one line on a phone. If you name an amount, such as free delivery over $70, use the same amount as `Free delivery from (store currency)` (see 9.1).

`Display` can be `Static`, `Rotating fade` or `Marquee`. `Time per message` and `Pause on hover` control the movement. Moving messages always have a pause button. `Let shoppers close the bar` adds a close button.

### 8.2 Logo

1. Click `Header`.
2. Under `Logo`, click `Select image` and upload your logo. A transparent PNG or an SVG works best.
3. Set `Logo width on desktop` and `Logo width on mobile`.

Without a logo image, the header shows `Text logo`, or the store name when that is empty. `Text logo font` and `Text logo size` change how it looks. Many stores can skip the image, because the name on the plaque already reads like an engraved sign.

### 8.3 Header layout and logo position

`Layout` changes the whole header shape:

- `Treasury: logo plaque, search field, menu row and bead string`: the default. The name sits on a plaque with a gold rule, next to a boxed search field, the language picker, account and the bag. The menu runs below, over a bead string. After the shopper scrolls down a little, the header shrinks to one row. On phones and tablets the name sits alone and centred on the first row, over a bead rule. The second row holds the Shop button, a search field and the Bag. When the shopper scrolls, only this second row stays at the top. Search and the bag are never more than one tap away.
- `Logo left, menu inline`
- `Logo centred, menu below`
- `Logo centred, menu split`
- `Minimal, menu button only`
- `Editorial masthead`
- `Side bar (desktop)`, with `Side header edge` to pick the side.

`Logo position` moves the logo to the start, the centre or the end in the layouts that allow it.

### 8.4 The cabinet menu and the search vitrine

- `Menu` picks the menu for the header links.
- `Show the Shop navigator button` adds the Shop button. `Navigator button label` changes its word. On phones this button is always the menu.
- `Quick link menu` adds an optional row of pill links under the header.
- `Hide the first menu item` hides the first link. Use it when that link is a "Shop" link that the Shop button already covers.

The Shop button opens the cabinet. It is a centred case over the dimmed page, and on phones it fills the screen. Each top link of your `Main menu` is a drawer between two gold rules. A link with collections under it slides open in place and shows them as round cameos with their product count, then `All collections` and View all. Only one drawer is open at a time. The country and language pickers sit at the foot.

[![Puabi cabinet menu: The centred Shop drawer open on round cameos of rings, necklaces, earrings and bracelets with their counts and the closed drawers for the other links.](images/navigator-en.jpg)](images/navigator-en.jpg)

- `Show search` adds the search field. It opens the search vitrine, a centred case with the field on a gold line and your popular searches as one line of words. As the shopper types, up to three pieces show in small cases, and See all leads to the search page.

[![Puabi search vitrine: Search the treasury with the word gold typed on a gold line, and the matching pieces in small cases with their prices.](images/search-overlay-en.jpg)](images/search-overlay-en.jpg)

Shopify gives no live suggestions for Arabic. On the Arabic store the panel keeps the popular words, and Enter opens the search page with the results.

- `Show account`, `Show cart`, `Show country/region selector` and `Show language selector` turn the other parts on or off.
- `Sticky header`: `Not sticky`, `Always visible` or `Show when scrolling up`.
- `Transparent over the first section on the home page` lets the header sit over the first section until the shopper scrolls. `Text and icon colour when transparent` and `Logo when transparent` keep it readable over a dark photo.
- `Color scheme` and `Menu and search color scheme` set the header colours.

### 8.5 Footer

[![Puabi footer: The Puabi Letter sign-up in a framed case, two link menus beside it, the store name between bead rules, the country and language pickers and the payment icons on lapis.](images/footer-en.jpg)](images/footer-en.jpg)

The footer opens with your letter. The Puabi Letter sign-up stands first, in a large framed case, with your two menus as narrow columns beside it. Under them your store name sits in the centre between two bead strings, above the pickers, the payment icons and the policy links.

Click `Footer` in the left list:

- `Layout`: `Treasury: bead string, numbered menus and letter panel`, `Columns`, `Brand and columns` or `Centred`.
- `Show store name` shows the name between the bead strings. `Text under the store name` is used by the other layouts. The Treasury layout shows only the name.
- Blocks: `Menu`, `Text` and `Newsletter`. A menu with more than six links runs down two columns.
- Switches for social icons, Follow on Shop, country and language selectors, payment icons, policy links and Powered by Shopify.

## 9. The cart

[![Puabi cart drawer as a jewellery box: The Lumen Eternity Band in a round tray with its ring size, the free delivery bar, the open gift message field, the subtotal and the gold Checkout button.](images/cart-drawer-en.jpg)](images/cart-drawer-en.jpg)

[![Puabi cart page: The ring standing as a case on a plinth, and under it one centred lapis plinth with the free delivery line, the gift message field, the total, Checkout and three promises.](images/cart-page-en.jpg)](images/cart-page-en.jpg)

`Theme settings`, `Cart`, `Cart type` chooses between the drawer and a full page. The drawer keeps shoppers on the page they were on. It opens as a jewellery box in the middle of the page: each piece lies in a round tray with its size or metal, the quantity and Remove. Under the pieces come the free delivery bar, the gift message, the total, a gold Checkout button and a link to the cart page. On phones the box fills the screen.

The cart page shows the pieces as cases in a centred row, up to three side by side. Under them, one lapis plinth holds the free delivery line, the gift message, the total, Checkout and your promises. An empty cart shows three cases with pieces the shopper may like.

On the cart page (`Cart` section):

- `Order note label` names the gift message field. The field shows when `Enable order note` is on in `Theme settings`, `Cart`. It is open from the start, in the drawer and on the page, so a shopper sees at once that they can add a gift message or an engraving note.
- `Show assurance lines` with `Assurance line 1`, `Assurance line 2` and `Assurance line 3`. Use them for things like free resizing or insured delivery. These lines sit right under the checkout button, where a nervous buyer looks last.
- Under `Empty cart`: `Show suggested products`, `Heading` and `Suggested collection when nothing is found`.

### 9.1 The free delivery bar

The bar tells the shopper how far they are from free delivery, for example "Add $60.00 more for free delivery". Once the cart reaches the amount, it says "Your order has free delivery", and the tax line under the total no longer talks about shipping.

1. In Shopify admin, open `Settings`, `Shipping and delivery` and note the order amount from which your delivery is free.
2. In the theme editor, open `Theme settings`, `Cart`.
3. Type the same amount in `Free delivery from (store currency)`. It is a whole amount in your store currency, 70 in the demo.
4. Click `Save`.

The theme does not read your shipping rates, so the two amounts must match. Set the field to 0 to hide the bar, for example when you don't offer free delivery. The line under the product price and an announcement message that names the amount should use the same number. A cart that holds only gift cards shows no bar, because there is nothing to deliver.

## 10. Contact, journal and other pages

### 10.1 Contact

[![Puabi contact page: One wide framed case with three studio facts in a row, private viewings, opening hours and helpful pages, over the form with name, email, topic, order number and message and a centred Send.](images/contact-en.jpg)](images/contact-en.jpg)

Buyers of costly pieces often want to talk first. The contact page puts everything in one wide case. Three facts about your studio sit in a row at the top: private viewings, opening hours and helpful pages. The form follows in the same frame.

The page uses the `page.contact` template. It holds the `Page` section for the title and the `Contact form` section:

- `Eyebrow text`, `Heading`, `Intro text`, `Button label` and `Success message`.
- `Layout`: `One wide case, facts above the form` is the default. `Form only` and `Form and information column` are the other choices.
- Form fields are blocks: `Name field`, `Email field`, `Phone field`, `Order number field`, `Topic dropdown`, `Message field` and `Consent checkbox`. Each has a `Label`, a `Placeholder`, `Required` and `Width`. `Topics` takes a list separated by commas, such as Sizing, Engraving, Repairs.
- The studio facts come from `Image`, `Appointment heading` and `Appointment text` for private viewings, plus `Opening hours`, `Address` and `Links menu`.

Every text has an English and an Arabic default. Type your own text in a field only when you want to replace the default.

#### Your email on the contact page

Puabi shows no email address until you type one in, so nobody writes to an inbox you never read.

1. Open `Theme settings`, `Brand assets`.
2. Type the address in `Store contact email`, for example the inbox you answer customers from.
3. Click `Save`. The email now shows among the studio facts.

`Contact email` in the `Contact form` section does the same for this page only, and it wins when both are filled. Leave both empty to show only the form.

Messages from the form go to your store email, set in `Settings`, `General`. Shopify also uses that address as the sender of your order emails and in its own privacy policy, so check it there too.

### 10.2 Journal and posts

[![Puabi journal: The newest story shown as a tall centred case with its picture, date, title and Read the story, above older stories in wide rows that switch sides.](images/journal-en.jpg)](images/journal-en.jpg)

[![Puabi journal post: The article picture running edge to edge, with a centred plaque over its lower edge holding the date, the topic, the author and the title.](images/article-en.jpg)](images/article-en.jpg)

The `Blog posts` section shows the newest story as a tall centred case when `Feature the newest post` is on. The whole case is one link. The older stories follow as wide rows between bead strings, with the picture on alternate sides. `Show topic links` adds links from your post tags at the top. On the Arabic store, common tags such as Care or Guides show in Arabic and still link to your tag.

On a post, the picture runs across the whole page and a plaque sits over its lower edge, like the label under a painting. The `Blog post` section can show the author and a `Large first letter`, like an essay in an exhibition catalogue.

### 10.3 Normal pages

[![Puabi shipping page: The Shipping and Returns page set as a wall text, with a gold leaf before each heading.](images/page-en.jpg)](images/page-en.jpg)

Pages such as shipping or care use the `Page` section. `Eyebrow text` and `Alignment` set the title.

### 10.4 Collections list and 404

[![Puabi collections list: One wide row per collection, a large oval cameo on one side and the name, count, description, three small pieces with prices and Enter the collection on the other.](images/collections-list-en.jpg)](images/collections-list-en.jpg)

[![Puabi 404 page: An empty stepped plinth with the outline of a missing piece, the Object 404 label, a search field, popular collections and products.](images/not-found-en.jpg)](images/not-found-en.jpg)

The collections list is a walk through the treasury hall. Each collection gets its own wide row: a large oval cameo on one side, and on the other its name, the number of pieces, the description, three small pieces with their prices and an Enter the collection button. The rows change sides as they go down, with bead strings between them. On phones the cameo sits on top and the three pieces scroll sideways. Collections without products are skipped. Write a short description on each collection, because it shows here.

The `Page not found` section treats a missing page like an empty museum plinth. It has its own `Heading`, `Show ring drawing`, `Show products` and a `Collection` for the products.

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
- `Product cards`: `Image ratio`, second image on hover, sizes in stock, colour swatches, vendor, `Size option names` and `Colour option names`. The sizes and swatches let a shopper see on the card if a ring comes in their size and metal. A card shows one badge at most: Sold out first, then Sale, then New.
- `Show New badge for` (in `Product cards`) sets how many days a new product carries the New badge, 30 by default. A product tagged `new` always gets the badge. Set it to 0 to show New only on tagged products. Do that when you add your whole catalogue on one day, or every piece will say New for a month.
- `Cart`: `Cart type` (drawer or page), `Enable order note`, `Free delivery from (store currency)` (see 9.1) and currency codes.
- `Search`: `Enable search suggestions` and your `Popular searches` (separate them with commas).
- `Brand assets`: the favicon, the logo used for sharing and gift cards, and `Store contact email` (see 10.1).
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

Puabi already comes with a second page template, `page.faq`, for your questions and answers page. Choose it in `Theme template` when you edit that page in `Online Store`, `Pages`.

For changes the editor can't make, use `Themes`, `...`, `Edit code`. Duplicate the theme first, because code edits have no undo after you save.

`Edit default theme content` in the same menu lets you change any built-in text, such as button labels, in every language.

## 13. Arabic and other languages

1. In `Settings`, `Languages`, add Arabic and publish it.
2. In `Settings`, `Markets`, turn the language on for your markets.

The theme turns to right to left by itself and loads the Arabic font. Theme texts such as buttons, labels and the default section texts already come in English and Arabic. Arabic metal names, such as ذهب أصفر, also get their drawn metal colour.

Your own content (product names, descriptions, collections, pages and posts) needs translating in the Translate & Adapt app. Texts you type into section settings also get translated there, under `Theme`.

## 14. On phones

[![Puabi home on a phone: Puabi Studio alone on the first row over a bead rule, then the Shop button, the search field and the Bag, above the centred Vitrine hero.](images/m-home-en.jpg)](images/m-home-en.jpg)

[![Puabi cabinet menu on a phone: The full screen cabinet with the Shop drawer open on collection cameos, two per row, above the other drawers.](images/m-menu-en.jpg)](images/m-menu-en.jpg)

[![Puabi product on a phone: The Lumen Eternity Band with its price, Sale tag and delivery line, then the ring size buttons and the size guide link.](images/m-product-en.jpg)](images/m-product-en.jpg)

[![Puabi collection on a phone: The filter tray that scrolls sideways with All filters first, Show and Sort, and one display case per row.](images/m-collection-en.jpg)](images/m-collection-en.jpg)

[![Puabi cart on a phone: The jewellery box drawer filling the screen, with the ring in its round tray, the free delivery bar and the gift message field.](images/m-cart-en.jpg)](images/m-cart-en.jpg)

[![Puabi contact on a phone: The studio facts stacked in the wide case, private viewings first, above the form fields in one column.](images/m-contact-en.jpg)](images/m-contact-en.jpg)

Many of your shoppers will see the store on a phone. Every section has its own phone layout, and you don't need to set anything. The header turns into two rows: your name on top, then Shop, search and the Bag. Only the second row stays on screen when the shopper scrolls. The cases stack one per row, and the product labels stack under the buying case. Every button and link is at least 44 pixels tall, so it is easy to tap. Some sections have a separate setting for phones, such as `Columns on mobile` and `Logo width on mobile`.

## 15. Troubleshooting

**Products show as sold out for shoppers in some countries.** Check `Settings`, `Markets`. If a country is in a separate market without its own product catalogue or shipping, Shopify shows products as unavailable there. Add those countries to your main market, with a shipping rate in `Settings`, `Shipping and delivery`.

**Products say sold out although you have stock.** Check that the stock is at a location that ships online orders, in `Settings`, `Locations`.

**English text shows on the Arabic store.** If you typed English into a section setting, that text shows in every language until you translate it in Translate & Adapt. Clear the field to go back to the built-in English and Arabic text.

**No filters on the collection page.** Install Search & Discovery and add filters there.

**Metal options show as plain buttons.** Check that the option name is in `Option names shown as tiles` in the `Variant picker` block.

**The size guide link does not show.** The link needs a size option with a name from `Size option names` in the `Size guide` block, or you can turn off `Only show when the product has a size option`. On the Arabic store the theme knows the usual Arabic names by itself: المقاس, مقاس, الحجم, مقاس الخاتم and مقاس الإصبع. If you gave your size option another Arabic name, add that name to `Size option names` after a comma.

**Engraving shows on products that can't be engraved.** Set `Only for products with this tag` and tag the products that can be engraved. Or set the `puabi.engravable` metafield to false on the others.

**The gallery shows the photos of every metal.** Give each metal variant its own image, or name the metal in the photo alt text (see 3.2).

**Every piece shows the New badge.** Pieces added within the last 30 days count as new. Set `Show New badge for` in `Theme settings`, `Product cards` to 0, and tag the pieces you want to mark with `new`.

**The free delivery bar shows the wrong amount, or none.** Type your free delivery amount in `Free delivery from (store currency)` in `Theme settings`, `Cart`. It must match `Settings`, `Shipping and delivery`. At 0 the bar is hidden. A cart with only gift cards never shows it.

**A filter group is missing.** A group with only one real choice is left out, for example when every piece is in stock. On lists with fewer than 12 pieces the tray shows only the count and the sort menu.

**The contact page shows no email, or the wrong one.** The page shows `Contact email` from the `Contact form` section, or else `Store contact email` from `Theme settings`, `Brand assets`. Empty means no email line.

**The Arabic search panel shows no suggestions.** Shopify gives no live suggestions for Arabic. The popular words stay, and Enter opens the search results.

**The contact form sends nothing.** Check the store email in `Settings`, `General`, and look in your spam folder.

## 16. Support

Email info@zeronkit.com. Help is best effort.

## 17. Changelog

### 1.1.0 (26 November 2026)

New layouts and review fixes. Every page now follows one idea, symmetry and display: one piece at a time, each in its own case, on one centre line.

Added:

- The cabinet menu, the search vitrine and the jewellery box cart drawer, each a centred case.
- Display cases on collection and search pages, with size buttons and Add to cart on each case, and the filter tray with price bands.
- The product vitrine: the piece centred on a plinth, the buying case under it and two museum labels.
- New settings: `Centre picture` (Vitrine hero), `Band picture` (Featured product), `Product arrangement` (Product grid), `Store contact email`, `Free delivery from (store currency)` and `Keep the gallery in view while scrolling`. New choices: `Cameo, centred with a round picture`, `Centred vitrine, details under the picture`, `Display cases, two large then three` and `One wide case, facts above the form`.
- The free delivery bar in the cart, the open gift message field, and a Sale tag next to the price on the product page.
- The `page.faq` template.

Changed:

- Phone header in two rows, with the search and the Bag always in view.
- New layouts for the home hero, New in the treasury, the featured product, the hallmarks, the collections list, the cart page, contact, the journal, posts and the footer.
- The New badge counts from the day a product was created, or shows on products tagged `new`.
- Shorter search placeholder, shorter announcement texts, Arabic names for common journal tags and popular searches.

Fixed:

- The gift card page has no Buy it now, delivery line or delivery tabs.
- The cart no longer says shipping is calculated at checkout when delivery is free.
- The contact page no longer shows an email address that isn't yours.
- Filter groups with one real choice are left out, and every button is at least 44 pixels on touch screens.
- On the Arabic store, rings whose size option you translated as مقاس الخاتم or مقاس الإصبع show the size guide link.

To update, follow 2.3. If you copy your old `templates` files into the new theme, choose the new layouts by hand in the editor: `Centred vitrine, details under the picture` for the product, `Display cases, two large then three` for related products and New in the treasury, and `One wide case, facts above the form` for contact.

### 1.0.0 (24 November 2026)

First release.
