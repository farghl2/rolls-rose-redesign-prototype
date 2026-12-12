/* Rolls Rose redesign prototype: catalog and settings data.
   Product names, prices and images come from the live rollsroseeg.com catalog (Nov 2026).
   Arabic names, occasions, colors and variants are proposed for the prototype. */
(function () {
  const IMG = 'https://rollsroseeg.com/storage/images/products/';

  const P = (id, slug, en, ar, img, price, was, cat, type, colors, occasions, extra = {}) =>
    ({ id, slug, en, ar, img: IMG + img, price, was, cat, type, colors, occasions, ...extra });

  const products = [
    P(104, 'red-crown', 'Red Crown', 'التاج الأحمر', '6961226b6f6e3.webp', 13000, null, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary', 'wedding'],
      { roses: 200, best: true, statement: true, gallery: [IMG + '6961226b6f6e3.webp', 'https://rollsroseeg.com/storage/images/product_images/6961229803f13.webp', 'https://rollsroseeg.com/storage/images/product_images/696122be2af30.webp'],
        descEn: 'A statement bouquet of 200 premium imported Dutch red roses, arranged in a full, rounded dome so every bloom shines. Made for grand gestures, milestones and unforgettable moments.',
        descAr: 'بوكيه فخم من ٢٠٠ وردة حمراء هولندية مستوردة، منسّقة على شكل قبة ممتلئة لتظهر كل وردة بكامل جمالها. مثالي للمناسبات الكبيرة واللحظات التي لا تُنسى.' }),
    P(92, 'red-obsession', 'Red Obsession', 'هوس أحمر', '695f05e98a9b7.webp', 9750, null, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary'], { roses: 150, statement: true }),
    P(101, 'the-grand-passion', 'The Grand Passion', 'الشغف الكبير', '696110acdd5de.webp', 7250, null, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary'], { roses: 120, statement: true }),
    P(53, 'empire-red', 'Empire Red', 'إمبراطورية حمراء', '695ac081de71a.webp', 6400, 9600, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary'], { roses: 100, best: true }),
    P(89, 'red-icon', 'Red Icon', 'أيقونة حمراء', '695edffa8b2b8.webp', 6500, null, 'bouquets', 'bouquet', ['red'], ['love', 'birthday'], { roses: 100 }),
    P(121, 'infinity-love', 'Infinity Love', 'حب لا نهائي', '6980af58daee6.webp', 6500, null, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary'], { roses: 100 }),
    P(107, 'passion-mix', 'Passion Mix', 'مزيج الشغف', '697666850368e.webp', 6500, null, 'bouquets', 'bouquet', ['mixed', 'red', 'pink'], ['love', 'birthday'], { roses: 100 }),
    P(112, 'love-legacy', 'Love Legacy', 'إرث الحب', '697cb9558799f.webp', 6500, null, 'bouquets', 'bouquet', ['red'], ['anniversary', 'love'], { roses: 100 }),
    P(123, 'rosy-touch', 'Rosy Touch', 'لمسة وردية', '6980f31b915b3.webp', 3750, null, 'bouquets', 'bouquet', ['pink'], ['birthday', 'mothers', 'newborn'], { roses: 50 }),
    P(93, 'red-dream', 'Red Dream', 'حلم أحمر', '695f088673817.webp', 3500, 4800, 'bouquets', 'bouquet', ['red'], ['love'], { roses: 70 }),
    P(126, 'love-language', 'Love Language', 'لغة الحب', '6987c5b7bd6e9.webp', 3300, 3475, 'bouquets', 'bouquet', ['red', 'pink'], ['love', 'sorry'], { roses: 50 }),
    P(100, 'elegant-touch', 'Elegant Touch', 'لمسة أنيقة', '6960ffa0e0400.webp', 2600, null, 'bouquets', 'bouquet', ['white', 'pink'], ['mothers', 'congrats'], { roses: 40 }),
    P(99, 'forever-yours', 'Forever Yours', 'لك للأبد', '696014d1adb98.webp', 2280, 2880, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary'], { roses: 40 }),
    P(122, 'obsession', 'Obsession', 'هوس', '6980f05080358.webp', 2200, 2700, 'bouquets', 'bouquet', ['red'], ['love'], { roses: 35 }),
    P(88, 'delicate-touch', 'Delicate Touch', 'لمسة رقيقة', '695eccc26bbec.webp', 1950, null, 'bouquets', 'bouquet', ['pink', 'white'], ['birthday', 'mothers'], { roses: 30 }),
    P(91, 'soft-purity', 'Soft Purity', 'نقاء ناعم', '695eec1e688f0.webp', 1950, null, 'bouquets', 'bouquet', ['white'], ['newborn', 'congrats', 'sorry'], { roses: 30 }),
    P(87, 'red-magic', 'Red Magic', 'سحر أحمر', '695ecac57c54d.webp', 1900, 2400, 'bouquets', 'bouquet', ['red'], ['love', 'birthday'], { roses: 30, best: true }),
    P(56, 'tulip-whisper', 'Tulip Whisper', 'همسة التوليب', '695ace39d9402.webp', 1850, null, 'bouquets', 'bouquet', ['pink', 'mixed'], ['mothers', 'birthday'], { best: true }),
    P(73, 'purple-charm', 'Purple Charm', 'سحر بنفسجي', '695d37fc54621.webp', 1850, null, 'bouquets', 'bouquet', ['purple'], ['birthday', 'congrats']),
    P(64, 'royal-violet', 'Royal Violet', 'بنفسجي ملكي', '695c36c4a6fc6.webp', 1750, null, 'bouquets', 'bouquet', ['purple'], ['birthday', 'congrats'], { best: true }),
    P(60, 'moonlight-sapphire', 'Moonlight Sapphire', 'ياقوت ضوء القمر', '695c1752bbe65.webp', 1750, null, 'bouquets', 'bouquet', ['blue'], ['congrats', 'birthday'], { best: true }),
    P(72, 'blue-serenity', 'Blue Serenity', 'صفاء أزرق', '695d299bc0f29.webp', 1730, null, 'bouquets', 'bouquet', ['blue', 'white'], ['newborn', 'congrats']),
    P(90, 'pure-passion', 'Pure Passion', 'شغف نقي', '695eea402b987.webp', 1520, 1920, 'bouquets', 'bouquet', ['red'], ['love'], { roses: 25 }),
    P(70, 'sunset-passion', 'Sunset Passion', 'شغف الغروب', '695d239dc5f1e.webp', 1500, 1770, 'bouquets', 'bouquet', ['mixed', 'pink'], ['birthday', 'congrats'], { best: true }),
    P(67, 'velvet-noir', 'Velvet Noir', 'مخمل أسود', '695d18b486c44.webp', 1450, 1850, 'bouquets', 'bouquet', ['red'], ['love'], { best: true }),
    P(98, 'pure-red', 'Pure Red', 'أحمر نقي', '696010c89e18f.webp', 1140, 1440, 'bouquets', 'bouquet', ['red'], ['love', 'sorry'], { roses: 20 }),
    P(106, 'seduction', 'Seduction', 'فتنة', '6962780c59d3d.webp', 1140, 1440, 'bouquets', 'bouquet', ['red'], ['love'], { roses: 20 }),
    P(66, 'red-symphony', 'Red Symphony', 'سيمفونية حمراء', '695d15ea80977.webp', 990, 1210, 'bouquets', 'bouquet', ['red'], ['love', 'sorry', 'birthday'], { roses: 21, best: true,
      descEn: 'An elegant bouquet of 21 premium local Explorer red roses with fresh gypsophila, wrapped in a refined white sleeve and a satin red ribbon.',
      descAr: 'بوكيه أنيق من ٢١ وردة حمراء إكسبلورر مع زهور الجبسوفيلا، بتغليف أبيض راقٍ وشريطة ساتان حمراء.' }),
    P(45, 'classic-red', 'Classic Red Roses', 'الورد الأحمر الكلاسيكي', '695aa95891871.webp', 1450, null, 'bouquets', 'bouquet', ['red'], ['love', 'anniversary', 'sorry'],
      { best: true, variants: [
        { en: '30 roses', ar: '٣٠ وردة', roses: 30, price: 1450, was: null },
        { en: '50 roses', ar: '٥٠ وردة', roses: 50, price: 1900, was: 2400 },
        { en: '70 roses', ar: '٧٠ وردة', roses: 70, price: 2660, was: 3360 },
        { en: '100 roses', ar: '١٠٠ وردة', roses: 100, price: 3500, was: null }],
        descEn: 'Our signature red roses in four sizes. One design, your budget. Previously sold as Red 30, Red 50 and Red 70.',
        descAr: 'وردنا الأحمر المميز بأربعة أحجام. تصميم واحد يناسب ميزانيتك. (كان يُباع سابقاً كـ Red 30 و Red 50 و Red 70).' }),

    P(102, 'the-prime-box', 'The Prime Box', 'البوكس الفاخر', '6961178d0f6fc.webp', 4350, null, 'boxes', 'box', ['red'], ['love', 'anniversary', 'birthday'], { best: true }),
    P(119, 'luxe-desire', 'Luxe Desire', 'رغبة فاخرة', '697f6b8ceabe8.webp', 3650, null, 'boxes', 'box', ['red'], ['love', 'anniversary']),
    P(125, 'my-love', 'My Love', 'حبيبي', '6987c48c9e61a.webp', 2430, null, 'boxes', 'box', ['red'], ['love']),
    P(105, 'endless-romance', 'Endless Romance', 'رومانسية بلا نهاية', '6962510c61604.webp', 2380, null, 'boxes', 'box', ['red'], ['love', 'anniversary']),
    P(83, 'obsession-box', 'Obsession Box', 'بوكس الهوس', '695eb4d43ed3b.webp', 2350, null, 'boxes', 'box', ['red'], ['love']),
    P(109, 'white-delight', 'White Delight', 'بهجة بيضاء', '69766d0509b68.webp', 2150, null, 'boxes', 'box', ['white'], ['newborn', 'mothers', 'congrats']),
    P(111, 'black-desire', 'Black Desire', 'رغبة سوداء', '697f6e0184b5c.webp', 1835, null, 'boxes', 'box', ['red'], ['love', 'birthday']),
    P(108, 'golden-desire', 'Golden Desire', 'رغبة ذهبية', '69766a5bc5dc2.webp', 1835, null, 'boxes', 'box', ['mixed'], ['birthday', 'congrats']),
    P(82, 'red-square', 'Red Square', 'المربع الأحمر', '695d78972e556.webp', 1800, null, 'boxes', 'box', ['red'], ['love', 'sorry']),

    P(117, 'essence', 'Essence', 'جوهر', '697ce4da3be31.webp', 3850, null, 'ramadan', 'box', ['red', 'mixed'], ['ramadan']),
    P(124, 'spiritual', 'Spiritual', 'روحاني', '6983acc41dbee.webp', 3450, null, 'ramadan', 'box', ['mixed'], ['ramadan']),
    P(114, 'bless', 'Bless', 'بركة', '697cc36565463.webp', 3150, null, 'ramadan', 'box', ['mixed'], ['ramadan']),
    P(113, 'harmony', 'Harmony', 'تناغم', '697cc030d2103.webp', 2850, null, 'ramadan', 'box', ['mixed'], ['ramadan']),

    P(62, 'noble-bride', 'Noble Bride', 'العروس النبيلة', '695c2ea5a85e9.webp', 1650, null, 'wedding', 'jerb', ['white'], ['wedding'], { best: true }),
    P(65, 'white-serenity', 'White Serenity', 'صفاء أبيض', '695c3aebd2966.webp', 1650, null, 'wedding', 'jerb', ['white'], ['wedding']),
    P(103, 'soft-contrast', 'Soft Contrast', 'تباين ناعم', '69611d031f98e.webp', 1650, null, 'wedding', 'jerb', ['white', 'pink'], ['wedding']),
    P(68, 'eternal-white', 'Eternal White', 'أبيض أبدي', '695d1cc02ad31.webp', 1550, null, 'wedding', 'jerb', ['white'], ['wedding']),
    P(41, 'velvet-bride-jerb', 'Velvet Bride Jerb', 'جيرب العروس المخملي', '6956e2e24e7b1.webp', 1200, 1450, 'wedding', 'jerb', ['red', 'white'], ['wedding']),
    P(39, 'pure-grace', 'Pure Grace', 'نعمة نقية', '6956d1468164f.webp', 850, null, 'wedding', 'jerb', ['white'], ['wedding'])
  ];

  /* New Year campaign picks: statement reds for partners, golds and pastels for family and hosts.
     Tagged with the 'newyear' occasion so shop.html?occasion=newyear filters them. */
  const newYearPicks = { love: [104, 92, 53, 102, 119, 121, 87, 99], family: [108, 109, 100, 56, 70, 64, 60, 123] };
  [...newYearPicks.love, ...newYearPicks.family].forEach((id) => { const p = products.find((x) => x.id === id); if (p) p.occasions.push('newyear'); });

  const categories = [
    { key: 'bouquets', en: 'Bouquets', ar: 'بوكيهات', img: IMG + '695f05e98a9b7.webp' },
    { key: 'boxes', en: 'Flower Boxes', ar: 'بوكسات ورد', img: IMG + '6961178d0f6fc.webp' },
    { key: 'wedding', en: 'Wedding Jerbs', ar: 'جيرب الفرح', img: IMG + '695c2ea5a85e9.webp' },
    { key: 'ramadan', en: 'Ramadan & Eid', ar: 'رمضان والعيد', img: IMG + '697ce4da3be31.webp' }
  ];

  const occasions = [
    { key: 'newyear', en: 'New Year', ar: 'رأس السنة', icon: 'star', season: true },
    { key: 'love', en: 'Love & Romance', ar: 'حب ورومانسية', icon: 'heart' },
    { key: 'anniversary', en: 'Anniversary', ar: 'ذكرى سنوية', icon: 'rings' },
    { key: 'birthday', en: 'Birthday', ar: 'عيد ميلاد', icon: 'cake' },
    { key: 'mothers', en: "Mother's Day", ar: 'عيد الأم', icon: 'flower' },
    { key: 'wedding', en: 'Wedding & Engagement', ar: 'أفراح وخطوبة', icon: 'veil' },
    { key: 'congrats', en: 'Congratulations', ar: 'تهنئة ونجاح', icon: 'star' },
    { key: 'newborn', en: 'New Baby', ar: 'مولود جديد', icon: 'baby' },
    { key: 'ramadan', en: 'Ramadan & Eid', ar: 'رمضان والعيد', icon: 'moon' },
    { key: 'sorry', en: "I'm Sorry", ar: 'اعتذار', icon: 'sorry' }
  ];

  const colors = [
    { key: 'red', en: 'Red', ar: 'أحمر', hex: '#B91C1C' },
    { key: 'pink', en: 'Pink', ar: 'وردي', hex: '#F472B6' },
    { key: 'white', en: 'White', ar: 'أبيض', hex: '#F5F0E8' },
    { key: 'purple', en: 'Purple', ar: 'بنفسجي', hex: '#7C3AED' },
    { key: 'blue', en: 'Blue', ar: 'أزرق', hex: '#2563EB' },
    { key: 'mixed', en: 'Mixed', ar: 'مشكّل', hex: 'conic-gradient(#B91C1C,#F472B6,#F5F0E8,#7C3AED,#B91C1C)' }
  ];

  const budgets = [
    { key: 'u1500', en: 'Under 1,500', ar: 'أقل من ١٬٥٠٠', min: 0, max: 1499 },
    { key: '1500-2500', en: '1,500 – 2,500', ar: '١٬٥٠٠ – ٢٬٥٠٠', min: 1500, max: 2500 },
    { key: '2500-5000', en: '2,500 – 5,000', ar: '٢٬٥٠٠ – ٥٬٠٠٠', min: 2501, max: 5000 },
    { key: '5000+', en: '5,000 +', ar: '٥٬٠٠٠ فأكثر', min: 5001, max: Infinity }
  ];

  const types = [
    { key: 'bouquet', en: 'Bouquet', ar: 'بوكيه' },
    { key: 'box', en: 'Box', ar: 'بوكس' },
    { key: 'jerb', en: 'Wedding jerb', ar: 'جيرب' }
  ];

  /* Real delivery zones and fees from the live checkout */
  const zones = [
    { key: 'cairo', en: 'Cairo (central)', ar: 'القاهرة', fee: 130 },
    { key: 'giza', en: 'Giza', ar: 'الجيزة', fee: 130 },
    { key: 'new-cairo', en: 'New Cairo', ar: 'القاهرة الجديدة', fee: 180 },
    { key: 'shorouk', en: 'El Shorouk', ar: 'الشروق', fee: 220 },
    { key: 'madinaty', en: 'Madinaty', ar: 'مدينتي', fee: 220 },
    { key: 'obour', en: 'Obour City', ar: 'العبور', fee: 180 },
    { key: 'mostakbal', en: 'Mostakbal City', ar: 'مدينة المستقبل', fee: 180 },
    { key: 'october', en: '6th of October', ar: '٦ أكتوبر', fee: 150 },
    { key: 'zayed', en: 'Sheikh Zayed', ar: 'الشيخ زايد', fee: 150 },
    { key: 'helwan', en: 'Helwan', ar: 'حلوان', fee: 180 },
    { key: '15may', en: '15th of May City', ar: 'مدينة ١٥ مايو', fee: 180 }
  ];

  const slots = [
    { start: 10, end: 12 }, { start: 12, end: 14 }, { start: 14, end: 16 },
    { start: 16, end: 18 }, { start: 18, end: 20 }, { start: 20, end: 22 }
  ];

  const addOns = [
    { key: 'choc', en: 'Luxury chocolates (16 pcs)', ar: 'شوكولاتة فاخرة (١٦ قطعة)', price: 450, icon: 'gift' },
    { key: 'balloon', en: 'Heart balloon', ar: 'بالون قلب', price: 250, icon: 'balloon' },
    { key: 'vase', en: 'Glass vase', ar: 'فازة زجاج', price: 350, icon: 'vase' },
    { key: 'teddy', en: 'Teddy bear', ar: 'دبدوب', price: 400, icon: 'teddy' },
    { key: 'card', en: 'Premium gold card', ar: 'كارت ذهبي فاخر', price: 75, icon: 'card' }
  ];

  /* Single source of truth for site facts (see ERD: settings) */
  const settings = {
    brand: 'Rolls Rose',
    whatsapp: '201066951606',
    phone: '01066951606',
    email: 'rollsrose7@gmail.com',
    hoursEn: 'Daily, 10 AM – 10 PM', hoursAr: 'يومياً من ١٠ صباحاً حتى ١٠ مساءً',
    cutoffHour: 18,
    /* seasonal theme for the whole site: 'newyear' turns on the New Year look, banners and copy; null turns it off */
    season: 'newyear',
    depositPercent: 50,
    cancelWindowMinutes: 60,
    instagram: 'https://instagram.com/rolls_rose7',
    facebook: 'https://www.facebook.com/Rolls.rose.official'
  };

  /* Sample reviews for the design (replace with verified reviews, US-15) */
  const reviews = [
    { name: 'Nada M.', area: 'New Cairo', date: '2026-11-14', rating: 5, en: 'The roses were stunning and arrived exactly in the time slot I picked. The photo before dispatch made me relax.', ar: 'الورد كان تحفة ووصل في نفس الميعاد اللي اخترته بالظبط. الصورة قبل الشحن طمنتني جداً.', product: 104 },
    { name: 'Ahmed S.', area: 'Sheikh Zayed', date: '2026-10-30', rating: 5, en: 'Ordered from Dubai for my mother. Separate sender and recipient details, and she got the card message perfectly printed.', ar: 'طلبت من دبي لوالدتي. فصل بيانات المرسل والمستلم سهّل كل حاجة، والكارت وصل مطبوع بشكل رائع.', product: 123 },
    { name: 'Mariam K.', area: 'Heliopolis', date: '2026-10-21', rating: 5, en: 'Our wedding jerbs matched the dress colors exactly. Booking the date with a deposit was easy.', ar: 'جيرب الفرح كان مطابق لألوان الفستان بالظبط. حجز الميعاد بالعربون كان سهل جداً.', product: 62 },
    { name: 'Omar T.', area: 'Maadi', date: '2026-09-02', rating: 4, en: 'Beautiful box and fast same-day delivery. I loved the "don’t call the recipient" option for the surprise.', ar: 'بوكس جميل وتوصيل في نفس اليوم. عجبني جداً خيار "متتصلوش بالمستلم" عشان المفاجأة.', product: 102 }
  ];

  const faqs = [
    { cat: 'delivery', season: 'newyear', qEn: 'Do you deliver on New Year’s Eve?', qAr: 'بتوصلوا ليلة رأس السنة؟',
      aEn: 'Yes. On December 31 we deliver in 2-hour slots from 10 AM, and the last slot is 8 to 10 PM so your flowers arrive before the countdown. Evening slots fill first, so you can hold one now on our New Year page and choose the bouquet later.',
      aAr: 'أيوه. يوم ٣١ ديسمبر بنوصل في فترات ساعتين من ١٠ الصبح، وآخر فترة من ٨ لـ ١٠ بالليل علشان الورد يوصل قبل العد التنازلي. مواعيد بالليل بتخلص الأول، فتقدر تحجز ميعادك دلوقتي من صفحة رأس السنة وتختار البوكيه بعدين.' },
    { cat: 'payment', season: 'newyear', qEn: 'Is there a New Year offer?', qAr: 'فيه عرض لرأس السنة؟',
      aEn: 'Yes. Use the code NEWYEAR27 at checkout for free delivery anywhere in Cairo and Giza until January 7.',
      aAr: 'أيوه. استخدم الكود NEWYEAR27 في صفحة الدفع وخد توصيل مجاني في أي حتة في القاهرة والجيزة لحد ٧ يناير.' },
    { cat: 'delivery', qEn: 'Where do you deliver and how much does it cost?', qAr: 'بتوصلوا فين وبكام؟',
      aEn: 'We deliver across Greater Cairo and Giza, daily from 10 AM to 10 PM. Delivery costs 130 EGP in central Cairo and Giza, 150 EGP in 6th of October and Sheikh Zayed, 180 EGP in New Cairo, Obour, Mostakbal and Helwan, and 220 EGP in El Shorouk and Madinaty.',
      aAr: 'بنوصل في القاهرة الكبرى والجيزة يومياً من ١٠ صباحاً لـ ١٠ مساءً. التوصيل ١٣٠ جنيه في القاهرة والجيزة، و١٥٠ في ٦ أكتوبر والشيخ زايد، و١٨٠ في التجمع والعبور والمستقبل وحلوان، و٢٢٠ في الشروق ومدينتي.' },
    { cat: 'delivery', qEn: 'Can I get same-day delivery?', qAr: 'ينفع التوصيل في نفس اليوم؟',
      aEn: 'Yes. Orders placed before 6 PM Cairo time can be delivered the same day, subject to slot availability. Pick a 2-hour delivery slot at checkout, or choose an exact time as a paid upgrade.',
      aAr: 'أيوه. الطلبات قبل الساعة ٦ مساءً بتوقيت القاهرة ممكن توصل في نفس اليوم حسب المواعيد المتاحة. بتختار فترة توصيل ساعتين في صفحة الدفع، أو ميعاد محدد مقابل رسوم إضافية.' },
    { cat: 'delivery', qEn: 'Can the delivery be a surprise?', qAr: 'ينفع التوصيل يكون مفاجأة؟',
      aEn: 'Yes. At checkout choose “Don’t call the recipient before delivery” or “Call me instead”. Our courier follows your instruction and we send you a photo of the bouquet before it leaves.',
      aAr: 'أيوه. في صفحة الدفع اختار "متتصلوش بالمستلم قبل التوصيل" أو "اتصلوا بيا أنا". المندوب هيلتزم بتعليماتك وهنبعتلك صورة البوكيه قبل ما يخرج.' },
    { cat: 'flowers', qEn: 'Where do your roses come from?', qAr: 'الورد بتاعكم منين؟',
      aEn: 'Our premium collections use imported Dutch roses, and some designs use top-grade local Explorer roses. Each product page lists the flower types, rose count and size.',
      aAr: 'مجموعاتنا الفاخرة من الورد الهولندي المستورد، وبعض التصميمات من ورد إكسبلورر المحلي درجة أولى. كل صفحة منتج فيها نوع الورد وعدده ومقاسه.' },
    { cat: 'flowers', qEn: 'How long will the roses last?', qAr: 'الورد بيعيش قد إيه؟',
      aEn: 'With fresh water and a cool spot away from direct sun, our roses usually last 5 to 7 days. Trim the stems at an angle every two days and change the water.',
      aAr: 'لو اتحط في ميه نضيفة ومكان بارد بعيد عن الشمس، الورد بيعيش من ٥ لـ ٧ أيام. قص السيقان بشكل مائل كل يومين وغيّر الميه.' },
    { cat: 'payment', qEn: 'Which payment methods do you accept?', qAr: 'إيه طرق الدفع المتاحة؟',
      aEn: 'Card, mobile wallets and InstaPay online. You can also pay cash on delivery with a 50% deposit paid online, because every arrangement is prepared especially for you.',
      aAr: 'كارت، ومحافظ إلكترونية، وإنستاباي أونلاين. وممكن الدفع عند الاستلام مع عربون ٥٠٪ أونلاين، لأن كل تنسيق بيتعمل مخصوص ليك.' },
    { cat: 'payment', qEn: 'Can I cancel or change my order?', qAr: 'ينفع ألغي أو أعدّل الطلب؟',
      aEn: 'Yes, within one hour of placing the order, by phone or WhatsApp. After that the flowers are already being prepared, so we can’t cancel or refund. If anything arrives damaged, tell the courier on the spot and we’ll make it right.',
      aAr: 'أيوه، خلال ساعة من تأكيد الطلب عن طريق التليفون أو الواتساب. بعد كده الورد بيكون بيتجهز فمينفعش إلغاء أو استرداد. ولو حاجة وصلت تالفة بلّغ المندوب في نفس اللحظة وهنعوضك.' },
    { cat: 'custom', qEn: 'Do you make custom wedding jerbs and bouquets?', qAr: 'بتعملوا جيرب وبوكيهات فرح حسب الطلب؟',
      aEn: 'Yes. Send us your date, colors and a reference photo through the wedding request form. We reply with a quote, and a deposit reserves your date.',
      aAr: 'أيوه. ابعتلنا الميعاد والألوان وصورة مرجعية من فورم طلبات الأفراح، وهنرد عليك بعرض سعر، والعربون بيحجز ميعادك.' }
  ];

  window.RR_DATA = { newYearPicks, products, categories, occasions, colors, budgets, types, zones, slots, addOns, settings, reviews, faqs, IMG };
})();
