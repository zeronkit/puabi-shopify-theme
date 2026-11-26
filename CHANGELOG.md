# Changelog

## 1.1.0 (2026-11-26)

Review fixes for the Puabi theme. Four store reviews found the same weak spots in every ZeronKit theme, and the Puabi Studio review found a few of its own. This release fixes them in the Puabi treasury look.

### Added

- **Store contact email setting** (Theme settings > Brand assets). It is empty by default. When it is empty the contact page shows no email line and the contact form stays the way to write. The contact section has its own email field too, which wins when filled. Why: the theme shipped with the vendor address on the contact page.
- **Gift note field in the cart.** When the order note is on (Theme settings > Cart), the cart page shows an open note field in the lapis slip, not a folded one. Why: the store promises gift notes, and a hidden field was easy to miss.
- **Sale badge on the product page**, next to the price, in the same carnelian tag the product cards use, with the old price shown beside it. Why: the sale was only announced to screen readers on the product page.
- **Product breadcrumb data** (BreadcrumbList JSON-LD: Home, collection, product) on every product page.
- **Meta descriptions** for product, article, page, policy, 404 and password pages, from the item's own text first and a short theme text in English and Arabic last.
- **Arabic labels for journal tags and popular searches** (Gold, Rings, Care, Guides and others). Links keep the original tag, so filtering works the same in both languages.

### Changed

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
5. Preview the home page, a product, a gift card, a collection, the cart and the contact page in English and Arabic, then publish.

## Arabic: سجل التغييرات

### الإصدار 1.1.0 (26 نوفمبر 2026)

إصلاحات بعد مراجعة المتاجر. وجدت أربع مراجعات نقاط الضعف نفسها في قوالب ZeronKit، ووجدت مراجعة متجر Puabi Studio بعض الملاحظات الخاصة به. هذا الإصدار يعالجها بأسلوب Puabi.

**أضيف**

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
5. عاين الصفحات بالعربية والإنجليزية ثم انشر القالب.

## 1.0.0 (2026-11-24)

First release.
