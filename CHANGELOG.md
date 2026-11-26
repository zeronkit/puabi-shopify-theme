# Changelog

## 1.1.0 (2026-11-26)

Review fixes and new page layouts for the Puabi theme. Four store reviews found the same weak spots in every ZeronKit theme, and the Puabi Studio review found a few of its own. A layout review then found that many Puabi pages used the same arrangement as other themes. This release fixes both: every page is now arranged around one idea, symmetry and display, the way a treasury hall shows one precious object at a time in its own case.

### Added

- **The treasury cabinet menu.** The menu opens as a centred case over the dimmed page (full screen on phones). Each top level link is a drawer between gilt rules with a lozenge at each end; a drawer with collections slides open and shows them as round cameos. Only one drawer is open at a time.
- **The search vitrine.** Search opens as a centred case (full screen on phones): the field sits on a gold rule, popular searches are one line of words between lozenges, and results show as up to three small cases with See all as a button.
- **Display cases.** Collection and search pages show pieces as cases on plinths in a rhythm of two large, then three smaller. A piece with one option (size, length, metal) shows its choices as chips and has its own Add to cart, shown on hover and keyboard focus, and always on touch screens. New setting: Collection > Product arrangement (display cases or grid of cards).
- **Filter tray** on collection and search pages: filter values and price bands as chips, sort and per page at its end, All filters opens the drawer.
- **Product vitrine** (Product information > Media position > Centred vitrine, the new default): the piece centred on a plinth, thumbnails under it, a narrow buying case, then two museum labels (Certificate and care, Piece details). You may also love is a shelf of three cases.
- **Jewellery box cart drawer**: a centred case with one round tray per piece and a gift message fold that starts open.
- **FAQ template** `page.faq` so the FAQ page can be arranged on its own.

- **Store contact email setting** (Theme settings > Brand assets). It is empty by default. When it is empty the contact page shows no email line and the contact form stays the way to write. The contact section has its own email field too, which wins when filled. Why: the theme shipped with the vendor address on the contact page.
- **Gift note field in the cart.** When the order note is on (Theme settings > Cart), the cart page shows an open note field in the lapis slip, not a folded one. Why: the store promises gift notes, and a hidden field was easy to miss.
- **Sale badge on the product page**, next to the price, in the same carnelian tag the product cards use, with the old price shown beside it. Why: the sale was only announced to screen readers on the product page.
- **Product breadcrumb data** (BreadcrumbList JSON-LD: Home, collection, product) on every product page.
- **Meta descriptions** for product, article, page, policy, 404 and password pages, from the item's own text first and a short theme text in English and Arabic last.
- **Arabic labels for journal tags and popular searches** (Gold, Rings, Care, Guides and others). Links keep the original tag, so filtering works the same in both languages.

### Changed

- **Phone and tablet header**: the name sits alone on the first row over a bead rule; the second row holds Shop, a search field and the Bag, and only this row stays at the top when you scroll.
- **Home**: the hero is a centred vitrine (a tall arched case between two lower cases on one shelf, text and buttons under it); New in the treasury is a still shelf of three cases; the piece of the season is a short band with a plaque over its lower edge; the hallmarks are one assay certificate with a ribbon seal. New settings: Vitrine hero > Centre picture, Featured product > Band picture.
- **Collections list**: the treasury hall, one row per collection with an oval cameo on alternating sides, three small pieces and Enter the collection.
- **Collection head**: centred, with the collection picture as a small round cameo (Banner style > Cameo, the new default). Pagination is a line of numbers between lozenges.
- **Search results**: a centred plinth head, type words between lozenges, stories and pages as a centred list. An empty search shows an empty case and three pieces.
- **Cart page**: pieces as cases in a centred row, then one centred plinth with the note, the free delivery line, the total, Checkout and the promises.
- **Contact**: one wide case, the studio facts in a row at the top and the form under them (Contact form > Layout > One wide case, the new default).
- **Journal**: the newest story as a tall centred case, older stories as alternating wide rows between bead rules.
- **Article**: the picture runs edge to edge with a centred plaque over its lower edge (date, topic, title).
- **Footer**: the Puabi letter first, in a framed case, the menus as two columns beside it, the name centred on a bead rule above languages, payments and policies.
- **Predictive search**: when the store returns no suggestions (Shopify has none for Arabic), the popular searches stay and Enter still searches.
- **New badge**: shows on products tagged `new`, or created within the number of days in Theme settings > Product cards (30 by default). It used the publish date before.
- **Sale badge text** on cards is now the short "Sale" / "تخفيض" (was "Sale price").
- **Search placeholder** is now "Search for a piece" / "ابحث عن قطعة". The longer text did not fit the search field on phones.
- **Announcement messages** are shorter in English, so each one sits on one line on a 390 px phone.
- **Delivery line under the product price** moved into its own small snippet (`pdp-delivery`). The text is the same.

### Fixed

- **Gift card page**: no Buy it now button, no delivery line, no "ready to dispatch" line, no delivery folds, no size guide, engraving or certificate blocks. A gift card arrives by email.
- **Cart "Shipping calculated at checkout"**: once the free delivery threshold is reached, or the cart holds only gift cards, the line now says only how taxes are handled, so it no longer contradicts the "Your order has free delivery" bar. The free delivery bar is hidden for carts with nothing to deliver.
- **Drawer checkout button** now uses the same gold inlaid button as the cart page.
- **Filter drawer**: a filter group with fewer than 2 usable choices (for example In stock 21, Out of stock 0) is left out.
- **Tap targets**: popular search chips and the search field button are 44 px on touch screens.

### How to update your store

1. In Online Store > Themes, open the menu of your current Puabi theme and choose Duplicate, so you keep a backup.
2. Choose Add theme > Upload zip file and upload `puabi-1.1.0.zip`. It is added as an unpublished theme.
3. Copy your settings: in the new theme, open Customize and set your logo, colours, menus and section texts again, or copy `config/settings_data.json` and your `templates/*.json` from the old theme with Edit code.
4. New settings to check: Theme settings > Brand assets > Store contact email (leave empty to show only the form), Theme settings > Cart > Free delivery from (must match your free rate in Settings > Shipping and delivery), Theme settings > Cart > Order note.
5. If you copied your old `templates/*.json`, the new layouts need these values: product.json `media_position` "centre" and `thumbs` "below", related products `layout` "shelf" with `limit` 3; index.json New in the treasury `layout` "shelf"; page.contact.json `layout` "case". To use the FAQ template, open your FAQ page in Online Store > Pages and choose the template "faq".
6. Preview the home page, the menu, search, a product, a gift card, a collection, the cart and the contact page in English and Arabic, then publish.

## Arabic: سجل التغييرات

### الإصدار 1.1.0 (26 نوفمبر 2026)

إصلاحات بعد مراجعة المتاجر وتخطيطات جديدة للصفحات. وجدت أربع مراجعات نقاط الضعف نفسها في قوالب ZeronKit، ووجدت مراجعة متجر Puabi Studio بعض الملاحظات الخاصة به، ثم وجدت مراجعة التخطيط أن صفحات كثيرة تشبه قوالب أخرى. صار كل شيء الآن مرتبًا حول فكرة واحدة: التناظر والعرض، قطعة ثمينة واحدة في خزانتها كما في قاعة الكنوز.

**أضيف**

- **قائمة الخزانة**: تفتح القائمة في خزانة وسط الصفحة (ملء الشاشة في الهاتف)، وكل رابط درج بين خطين ذهبيين، والدرج الذي فيه مجموعات يفتح ويعرضها في صور دائرية.
- **واجهة البحث**: خزانة في الوسط، الحقل فوق خط ذهبي، والكلمات الشائعة في سطر واحد، والنتائج حتى ثلاث خزائن صغيرة.
- **خزائن العرض** في صفحات المجموعات والبحث: اثنتان كبيرتان ثم ثلاث، مع خيارات المقاس وزر «أضف إلى السلة» لكل قطعة.
- **شريط التصفية** بخيارات الفلتر ونطاقات السعر، والترتيب في طرفه.
- **واجهة المنتج**: القطعة في الوسط على قاعدة، ثم خزانة الشراء، ثم بطاقتا المتحف (الشهادة والعناية، وتفاصيل القطعة).
- **علبة المجوهرات**: السلة الجانبية خزانة في الوسط، لكل قطعة صينية دائرية.
- قالب **page.faq** لصفحة الأسئلة الشائعة.

**تغيّر في التخطيط**

- رأس الصفحة في الهاتف: الاسم وحده في السطر الأول، ثم سطر المتجر والبحث والحقيبة، ويبقى هذا السطر ظاهرًا عند التمرير.
- الصفحة الرئيسية: واجهة عرض في الوسط، ورف ثابت من ثلاث خزائن، وشريط القطعة المميزة مع لوحة فوقه، وشهادة الدمغات.
- قائمة المجموعات صفوف متناوبة بصور بيضاوية، ورأس المجموعة في الوسط بصورة دائرية.
- نتائج البحث وصفحة السلة والتواصل والمجلة والمقال والتذييل بترتيب جديد خاص بـ Puabi.

- إعداد **البريد الإلكتروني للمتجر** في إعدادات القالب > عناصر العلامة التجارية. يبقى فارغًا افتراضيًا، وعندها لا يظهر سطر البريد في صفحة التواصل ويبقى نموذج التواصل. السبب: كان القالب يعرض عنوان بريد المطوّر.
- **حقل رسالة الإهداء** ظاهر ومفتوح في صفحة السلة عند تفعيل ملاحظة الطلب. السبب: المتجر يعد بإضافة رسالة إهداء، والحقل المطوي كان يسهل تجاهله.
- **شارة التخفيض في صفحة المنتج** بجانب السعر، بأسلوب شارة البطاقات نفسه، مع السعر القديم.
- **بيانات مسار التنقل** (BreadcrumbList) في صفحات المنتجات.
- **وصف ميتا** لصفحات المنتج والمقال والصفحات والسياسات و404 وكلمة المرور.
- **تسميات عربية** لوسوم المجلة وكلمات البحث الشائعة.

**تغيّر**

- شارة **جديد** تظهر على المنتجات الموسومة بـ new أو التي أُنشئت خلال آخر 30 يومًا (قابلة للتعديل).
- نص شارة التخفيض في البطاقات صار «تخفيض».
- نص حقل البحث صار «ابحث عن قطعة» ليتسع في الهاتف.
- رسائل شريط الإعلانات بالإنجليزية أقصر لتظهر في سطر واحد على الهاتف.

**أُصلح**

- صفحة **بطاقة الهدية**: بلا زر «اشترِ الآن» ولا سطر توصيل ولا أقسام التوصيل أو المقاسات أو النقش أو الشهادة.
- سطر **«تُحسب تكلفة الشحن عند الدفع»** لا يظهر بعد بلوغ حد التوصيل المجاني أو إذا كانت السلة لا تحتاج إلى توصيل.
- زر الدفع في السلة الجانبية بلون زر صفحة السلة نفسه.
- إخفاء مجموعة الفلتر التي فيها أقل من خيارين صالحين.
- كلمات البحث الشائعة وزر حقل البحث بارتفاع 44 بكسل على شاشات اللمس.

**طريقة التحديث**

1. من المتجر الإلكتروني > القوالب، اختر «نسخ» للقالب الحالي لتحتفظ بنسخة احتياطية.
2. اختر إضافة قالب > رفع ملف zip وارفع `puabi-1.1.0.zip`.
3. انقل إعداداتك: الشعار والألوان والقوائم ونصوص الأقسام، أو انسخ `config/settings_data.json` وملفات `templates/*.json` من القالب القديم.
4. راجع الإعدادات الجديدة: البريد الإلكتروني للمتجر، وحد التوصيل المجاني (يجب أن يطابق إعدادات الشحن)، وملاحظة الطلب.
5. إذا نسخت ملفات القوالب القديمة، اختر التخطيطات الجديدة: «واجهة عرض في الوسط» للمنتج، و«خزائن عرض» للمنتجات المقترحة وجديد الخزانة، و«خزانة عريضة واحدة» للتواصل، واختر القالب faq لصفحة الأسئلة الشائعة.
6. عاين الصفحات بالعربية والإنجليزية ثم انشر القالب.

## 1.0.0 (2026-11-24)

First release.
