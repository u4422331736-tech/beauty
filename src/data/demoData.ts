import {
  AffiliateOrder,
  Article,
  DupeComparison,
  Product,
  PromoCode,
  SiteSettings,
  StudioPhotoOption,
  UtmLink,
  VideoReel,
} from '../types';

export const EDITORIAL_IMAGES = {
  hero: '/src/assets/images/hero_beauty_editorial_1797848366061.jpg',
  winterHydration: '/src/assets/images/article_winter_hydration_1797848367333.jpg',
  koreanEssence: '/src/assets/images/article_korean_essence_1797848366262.jpg',
  hairShine: '/src/assets/images/article_hair_shine_1797848367818.jpg',
  cleanserSerum: '/src/assets/images/product_cleanser_serum_1797848368536.jpg',
  maskBalm: '/src/assets/images/product_mask_balm_1797848368670.jpg',
} as const;

export const STUDIO_PHOTO_GALLERY: StudioPhotoOption[] = [
  {
    id: 'hero',
    label: { ua: 'Студійна композиція з сироваткою', pl: 'Kompozycja z serum', ru: 'Студийная композиция с сывороткой' },
    url: EDITORIAL_IMAGES.hero,
  },
  {
    id: 'winter',
    label: { ua: 'Кремова текстура та травертин', pl: 'Tekstura kremu i trawertyn', ru: 'Кремовая текстура и травертин' },
    url: EDITORIAL_IMAGES.winterHydration,
  },
  {
    id: 'essence',
    label: { ua: 'Зволожувальна есенція у воді', pl: 'Esencja nawilżająca w wodzie', ru: 'Увлажняющая эссенция в воде' },
    url: EDITORIAL_IMAGES.koreanEssence,
  },
  {
    id: 'hair',
    label: { ua: 'Олія для волосся та шовк', pl: 'Olejek do włosów i jedwab', ru: 'Масло для волос и шёлк' },
    url: EDITORIAL_IMAGES.hairShine,
  },
  {
    id: 'serum',
    label: { ua: 'Тюбик та ампульна сироватка', pl: 'Tubka i serum w pipetce', ru: 'Тюбик и ампульная сыворотка' },
    url: EDITORIAL_IMAGES.cleanserSerum,
  },
  {
    id: 'mask',
    label: { ua: 'Нічна маска та бар’єрний бальзам', pl: 'Maska nocna i balsam barierowy', ru: 'Ночная маска и барьерный бальзам' },
    url: EDITORIAL_IMAGES.maskBalm,
  },
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  instagramUrl: 'https://instagram.com',
  tiktokUrl: 'https://tiktok.com',
  telegramUrl: 'https://t.me',
  editorName: 'СЯЙВО ДОГЛЯДУ',
  showQuiz: true,
  showRoutine: true,
  showDupes: true,
  showVideos: true,
  winterTheme: true,
  defaultCommissionPct: 7,
  estimatedConversionPct: 3.5,
};

export const DEMO_PRODUCTS: Product[] = [
  {
    id: 'cosrx-snail-96',
    name: {
      ua: 'Advanced Snail 96 Mucin Power Essence',
      pl: 'Advanced Snail 96 Mucin Power Essence',
      ru: 'Advanced Snail 96 Mucin Power Essence',
    },
    brand: 'COSRX',
    category: 'face',
    shortDesc: {
      ua: 'Культова есенція з 96% муцину равлика для глибокого відновлення бар’єру та пружного сяйва.',
      pl: 'Kultowa esencja z 96% filtratu ze śluzu ślimaka dla głębokiej regeneracji i blasku.',
      ru: 'Культовая эссенция с 96% муцина улитки для глубокого восстановления барьера и здорового сияния.',
    },
    fullDesc: {
      ua: 'Одна з найнадійніших базових есенцій у корейському догляді. Тягуча, але невагома текстура миттєво прибирає відчуття стягнутості після вмивання, заспокоює почервоніння після ретинолу чи кислот і робить шкіру візуально більш наповненою вже через два тижні регулярного нанесення на вологе обличчя.',
      pl: 'Jedna z najbardziej niezawodnych esencji w koreańskiej pielęgnacji. Lekko żelowa formuła natychmiast usuwa uczucie ściągnięcia po myciu, koi zaczerwienienia po retinolu lub kwasach i wyraźnie wygładza skórę już po dwóch tygodniach stosowania na lekko wilgotną cerę.',
      ru: 'Одна из самых надёжных базовых эссенций корейского ухода. Тягучая, но невесомая текстура мгновенно снимает стянутость после умывания, успокаивает покраснения после ретинола или кислот и делает кожу визуально более напитанной уже через две недели нанесения на влажное лицо.',
    },
    ingredients: 'Snail Secretion Filtrate (96.3%), Betaine, Butylene Glycol, Sodium Hyaluronate, Panthenol, Arginine, Allantoin',
    skinHairType: {
      ua: 'Зневоднена, чутлива, нормальна та комбінована шкіра',
      pl: 'Skóra odwodniona, wrażliwa, normalna i mieszana',
      ru: 'Обезвоженная, чувствительная, нормальная и комбинированная кожа',
    },
    priceUAH: 640,
    pricePLN: 68,
    imageUrl: EDITORIAL_IMAGES.koreanEssence,
    galleryImages: [
      EDITORIAL_IMAGES.koreanEssence,
      EDITORIAL_IMAGES.hero,
      EDITORIAL_IMAGES.cleanserSerum,
    ],
    badge: 'hit',
    storeName: 'Makeup',
    affiliateUrl: 'https://makeup.com.ua/product/342685/',
    clicks: 42,
  },
  {
    id: 'cerave-moisturising-cream',
    name: {
      ua: 'Moisturising Cream з 3 керамідами',
      pl: 'Nawilżający Krem z 3 ceramidami',
      ru: 'Увлажняющий крем с 3 керамидами',
    },
    brand: 'CeraVe',
    category: 'body',
    shortDesc: {
      ua: 'Щільний, але нежирний крем для тіла та обличчя з технологією поступового зволоження MVE.',
      pl: 'Bogaty, lecz nietłusty krem do ciała i twarzy z technologią stopniowego nawilżania MVE.',
      ru: 'Плотный, но нежирный крем для тела и лица с технологией постепенного увлажнения MVE.',
    },
    fullDesc: {
      ua: 'Справжня зимова класика для сухої та подразненої шкіри тіла. Завдяки трьом ідентичним шкірі керамідам (1, 3, 6-II) і гіалуроновій кислоті крем відновлює ліпідний бар’єр за кілька вечорів. Без ароматизаторів, залишає оксамитовий матовий фініш — можна одягатися вже за хвилину.',
      pl: 'Zimowy klasyk dla suchej i podrażnionej skóry ciała. Dzięki trzem kluczowym ceramidom (1, 3, 6-II) i kwasowi hialuronowemu szybko odbudowuje barierę lipidową. Bezzapachowy, pozostawia aksamitne wykończenie bez lepkości.',
      ru: 'Настоящая зимняя классика для сухой и раздражённой кожи тела. Благодаря трём родственным коже керамидам (1, 3, 6-II) и гиалуроновой кислоте крем восстанавливает липидный барьер за пару вечеров. Без отдушек, даёт бархатный матовый финиш без липкости.',
    },
    ingredients: 'Ceramide NP, Ceramide AP, Ceramide EOP, Hyaluronic Acid, Glycerin, Cholesterol, Phytosphingosine',
    skinHairType: {
      ua: 'Суха, дуже суха та схильна до атопії шкіра',
      pl: 'Skóra sucha, bardzo sucha i skłonna do atopii',
      ru: 'Сухая, очень сухая и склонная к атопии кожа',
    },
    priceUAH: 590,
    pricePLN: 62,
    imageUrl: EDITORIAL_IMAGES.winterHydration,
    galleryImages: [
      EDITORIAL_IMAGES.winterHydration,
      EDITORIAL_IMAGES.maskBalm,
      EDITORIAL_IMAGES.hero,
    ],
    badge: 'editor_choice',
    storeName: 'Notino',
    affiliateUrl: 'https://www.notino.pl/cerave/moisturizers-krem-nawilzajacy/',
    clicks: 38,
  },
  {
    id: 'lrp-cicaplast-b5',
    name: {
      ua: 'Cicaplast Baume B5+ відновлювальний бальзам',
      pl: 'Cicaplast Baume B5+ balsam regenerujący',
      ru: 'Cicaplast Baume B5+ восстанавливающий бальзам',
    },
    brand: 'La Roche-Posay',
    category: 'face',
    shortDesc: {
      ua: 'SOS-бальзам із 5% пантенолу, мадекасосидом і пребіотиком Tribioma для обвітреної шкіри.',
      pl: 'Balsam SOS z 5% pantenolu, madekasozydem i prebiotykiem Tribioma dla podrażnionej cery.',
      ru: 'SOS-бальзам с 5% пантенола, мадекассосидом и пребиотиком Tribioma для обветренной кожи.',
    },
    fullDesc: {
      ua: 'Оновлена версія B5+ стала ще м’якшою у розподілі. Ідеально працює як «зимова ковдра» поверх базової сироватки після прогулянок на морозі або як нічна відновлювальна маска, коли шкіра лущиться через сухе повітря батарей.',
      pl: 'Odświeżona formuła B5+ jeszcze łatwiej się rozprowadza. Świetnie sprawdza się jako kojący opatrunek po mrozie lub jako nocna maska regenerująca przy przesuszeniu od ogrzewania.',
      ru: 'Обновлённая версия B5+ стала ещё мягче в распределении. Идеально работает как защитный слой поверх сыворотки после мороза или как ночная восстанавливающая маска при шелушениях от сухого воздуха.',
    },
    ingredients: 'Panthenol (5%), Madecassoside, Tribioma Prebiotic Complex, Shea Butter, Zinc Gluconate, Manganese',
    skinHairType: {
      ua: 'Подразнена, чутлива, суха та пошкоджена шкіра',
      pl: 'Skóra podrażniona, wrażliwa, sucha i uszkodzona',
      ru: 'Раздражённая, чувствительная, сухая и повреждённая кожа',
    },
    priceUAH: 620,
    pricePLN: 64,
    imageUrl: EDITORIAL_IMAGES.maskBalm,
    galleryImages: [
      EDITORIAL_IMAGES.maskBalm,
      EDITORIAL_IMAGES.winterHydration,
    ],
    badge: 'editor_choice',
    storeName: 'Makeup',
    affiliateUrl: 'https://makeup.com.ua/product/125059/',
    clicks: 51,
  },
  {
    id: 'laneige-lip-mask',
    name: {
      ua: 'Lip Sleeping Mask Berry нічна маска для губ',
      pl: 'Lip Sleeping Mask Berry maska na noc do ust',
      ru: 'Lip Sleeping Mask Berry ночная маска для губ',
    },
    brand: 'Laneige',
    category: 'face',
    shortDesc: {
      ua: 'Танучий бальзам-маска з ягідним комплексом і маслом ши, що прибирає тріщинки за одну ніч.',
      pl: 'Otulająca maska z kompleksem jagodowym i masłem shea, wygładzająca usta w jedną noc.',
      ru: 'Тающая маска с ягодным комплексом и маслом ши, убирающая шелушения за одну ночь.',
    },
    fullDesc: {
      ua: 'На відміну від звичайних гігієнічних помад, Laneige не зникає через годину, а тримається м’якою вуаллю до ранку. Уранці губи гладенькі, без сухих лусочок — матові помади та олівці лягають ідеально. Баночки 20 г вистачає майже на рік.',
      pl: 'W przeciwieństwie do zwykłych balsamów, Laneige utrzymuje się na ustach do samego rana. O poranku usta są gładkie i miękkie, a słoiczek 20 g wystarcza nawet na rok codziennego stosowania.',
      ru: 'В отличие от обычных бальзамов, Laneige держится мягкой вуалью до самого утра. Наутро губы гладкие, без корочек — любые помады ложатся безупречно. Баночки 20 г хватает почти на год.',
    },
    ingredients: 'Berry Fruit Complex, Vitamin C, Shea Butter, Murumuru Seed Butter, Coconut Oil, Hyaluronic Acid',
    skinHairType: {
      ua: 'Сухі, обвітрені губи в будь-який сезон',
      pl: 'Suche, spierzchnięte usta o każdej porze roku',
      ru: 'Сухие, обветренные губы в любой сезон',
    },
    priceUAH: 790,
    pricePLN: 89,
    imageUrl: EDITORIAL_IMAGES.maskBalm,
    badge: 'hit',
    storeName: 'Notino',
    affiliateUrl: 'https://www.notino.pl/laneige/lip-sleeping-mask-berry/',
    clicks: 64,
  },
  {
    id: 'boj-relief-sun-spf50',
    name: {
      ua: 'Relief Sun: Rice + Probiotics SPF50+ PA++++',
      pl: 'Relief Sun: Rice + Probiotics SPF50+ PA++++',
      ru: 'Relief Sun: Rice + Probiotics SPF50+ PA++++',
    },
    brand: 'Beauty of Joseon',
    category: 'face',
    shortDesc: {
      ua: 'Невагомий сонцезахисний крем із 30% екстракту рису та пробіотиками без білого нальоту.',
      pl: 'Ultralekki krem z filtrem SPF50+ z 30% ekstraktu z ryżu i probiotykami bez bielenia.',
      ru: 'Невесомый солнцезащитный крем с 30% экстракта риса и пробиотиками без белого налёта.',
    },
    fullDesc: {
      ua: 'Крем, який змусив полюбити щоденний SPF навіть тих, хто уникав сонцезахисту. За відчуттями це делікатний зволожувальний лосьйон із натуральним сатиновим фінішем. Не скочується під тональним кремом і не подразнює чутливу зону навколо очей.',
      pl: 'Krem, który przekonuje do codziennego SPF nawet sceptyków. W dotyku przypomina lekki krem nawilżający o naturalnym satynowym wykończeniu. Nie roluje się pod makijażem i nie szczypie w oczy.',
      ru: 'Крем, который заставил полюбить ежедневный SPF даже тех, кто избегал санскринов. По ощущениям это нежный увлажняющий лосьон с сатиновым финишем. Не скатывается под макияжем и не щиплет глаза.',
    },
    ingredients: 'Oryza Sativa (Rice) Extract 30%, Grain Ferment Extracts, Niacinamide, Uvinul A Plus, Uvinul T 150, Tinosorb M',
    skinHairType: {
      ua: 'Усі типи шкіри, особливо суха, нормальна та чутлива',
      pl: 'Wszystkie typy cery, szczególnie sucha, normalna i wrażliwa',
      ru: 'Все типы кожи, особенно сухая, нормальная и чувствительная',
    },
    priceUAH: 675,
    pricePLN: 72,
    imageUrl: EDITORIAL_IMAGES.cleanserSerum,
    galleryImages: [
      EDITORIAL_IMAGES.cleanserSerum,
      EDITORIAL_IMAGES.koreanEssence,
      EDITORIAL_IMAGES.hero,
    ],
    badge: 'editor_choice',
    storeName: 'iHerb',
    affiliateUrl: 'https://www.iherb.com/pr/beauty-of-joseon-relief-sun-rice-probiotics-spf-50-pa-50-ml/112702',
    clicks: 57,
  },
  {
    id: 'cosrx-low-ph-cleanser',
    name: {
      ua: 'Low pH Good Morning Gel Cleanser',
      pl: 'Low pH Good Morning Gel Cleanser',
      ru: 'Low pH Good Morning Gel Cleanser',
    },
    brand: 'COSRX',
    category: 'face',
    shortDesc: {
      ua: 'Делікатний гель для вмивання зі слабокислим pH 5.5, олією чайного дерева та м’яким BHA.',
      pl: 'Delikatny żel myjący o niskim pH 5.5 z olejkiem z drzewa herbacianego i łagodnym BHA.',
      ru: 'Деликатный гель для умывания со слабокислым pH 5.5, маслом чайного дерева и мягким BHA.',
    },
    fullDesc: {
      ua: 'Надійний ранковий гель для нормальної, комбінованої та схильної до висипань шкіри. Підтримує здоровий кислотний баланс, чисто змиває залишки нічного догляду та освіжає. Якщо шкіра дуже суха взимку, краще використовувати його лише ввечері як другий етап після гідрофільної олії.',
      pl: 'Sprawdzony poranny żel dla skóry normalnej, mieszanej i z niedoskonałościami. Utrzymuje fizjologiczne pH, skutecznie oczyszcza i odświeża. Przy bardzo suchej skórze zimą lepiej sprawdzi się wieczorem.',
      ru: 'Надёжный гель для нормальной, комбинированной и склонной к высыпаниям кожи. Поддерживает здоровый pH, чисто смывает остатки ухода и освежает. Для очень сухой кожи зимой лучше оставить его на вечер.',
    },
    ingredients: 'Tea Tree Leaf Oil, Betaine Salicylate (0.5%), Saccharomyces Ferment, Evening Primrose Extract',
    skinHairType: {
      ua: 'Комбінована, жирна, нормальна та проблемна шкіра',
      pl: 'Skóra mieszana, tłusta, normalna i problematyczna',
      ru: 'Комбинированная, жирная, нормальная и проблемная кожа',
    },
    priceUAH: 430,
    pricePLN: 46,
    imageUrl: EDITORIAL_IMAGES.cleanserSerum,
    badge: 'tested',
    storeName: 'Makeup',
    affiliateUrl: 'https://makeup.com.ua/product/342693/',
    clicks: 29,
  },
  {
    id: 'lrp-lipikar-baume',
    name: {
      ua: 'Lipikar Baume AP+M ліпідовідновлювальний бальзам',
      pl: 'Lipikar Baume AP+M balsam uzupełniający lipidy',
      ru: 'Lipikar Baume AP+M липидовосполняющий бальзам',
    },
    brand: 'La Roche-Posay',
    category: 'body',
    shortDesc: {
      ua: 'Поживний бальзам для тіла з 20% масла ши та ніацинамідом, що миттєво знімає свербіж і сухість.',
      pl: 'Odżywczy balsam do ciała z 20% masła shea i niacynamidem, natychmiast kojący suchość.',
      ru: 'Питательный бальзам для тела с 20% масла ши и ниацинамидом, мгновенно снимающий сухость.',
    },
    fullDesc: {
      ua: 'Порятунок після гарячого душу в опалювальний сезон. Комплекс AP+M балансує мікробіом шкіри, а висока концентрація масла ши повертає еластичність ліктям, гомілкам і рукам. Економічний флакон із помпою зручно тримати просто у ванній.',
      pl: 'Ratunek po gorącym prysznicu w sezonie grzewczym. Kompleks AP+M wspiera mikrobiom skóry, a wysokie stężenie masła shea przywraca miękkość łokciom i dłoniom.',
      ru: 'Спасение после горячего душа в отопительный сезон. Комплекс AP+M поддерживает микробиом кожи, а 20% масла ши возвращают мягкость и комфорт на 48 часов.',
    },
    ingredients: 'Butyrospermum Parkii Butter (20%), Niacinamide, Aqua Posae Filiformis, Microresyl, Thermal Spring Water',
    skinHairType: {
      ua: 'Дуже суха, чутлива шкіра тіла, підходить для всієї родини',
      pl: 'Bardzo sucha i wrażliwa skóra ciała, dla całej rodziny',
      ru: 'Очень сухая, чувствительная кожа тела, подходит для всей семьи',
    },
    priceUAH: 890,
    pricePLN: 86,
    imageUrl: EDITORIAL_IMAGES.hero,
    badge: 'tested',
    storeName: 'Notino',
    affiliateUrl: 'https://www.notino.pl/la-roche-posay/lipikar-baume-apm/',
    clicks: 24,
  },
  {
    id: 'botanical-silk-hair-oil',
    name: {
      ua: 'Camellia & Squalane Botanical Gloss Hair Oil',
      pl: 'Camellia & Squalane Botanical Gloss Hair Oil',
      ru: 'Camellia & Squalane Botanical Gloss Hair Oil',
    },
    brand: 'Beauty of Joseon · Hair Edit',
    category: 'hair',
    shortDesc: {
      ua: 'Легка ботанічна олія з камелією та скваланом для дзеркального блиску і захисту кінчиків без обтяження.',
      pl: 'Lekki olejek botaniczny z kamelią i skwalanem dla lustrzanego blasku bez obciążania.',
      ru: 'Лёгкое ботаническое масло с камелией и скваланом для зеркального блеска и защиты кончиков без утяжеления.',
    },
    fullDesc: {
      ua: 'Головний секрет гладкого, «шовкового» волосся вдома — мікродозування легких рослинних ліпідів на вологі кінчики перед сушінням феном. Дві краплі цієї олії з японською камелією запечатують кутикулу, прибирають пухнастість у вологу погоду й не крадуть природний об’єм.',
      pl: 'Sekret gładkich, lśniących włosów bez wizyty w salonie to dwie krople lekkich lipidów roślinnych na wilgotne końcówki przed suszeniem. Kamelia i skwalan domykają łuskę włosa i eliminują puszenie.',
      ru: 'Главный секрет гладких, шелковистых волос дома — две капли лёгких растительных липидов на влажные кончики перед сушкой. Масло камелии и сквалан сглаживают кутикулу, убирают пушистость и не крадут объём.',
    },
    ingredients: 'Camellia Japonica Seed Oil, Squalane, Argania Spinosa Kernel Oil, Tocopherol (Vitamin E), Hydrolyzed Silk',
    skinHairType: {
      ua: 'Пористе, тьмяне, фарбоване або сухе по довжині волосся',
      pl: 'Włosy porowate, matowe, farbowane i przesuszone na długości',
      ru: 'Пористые, тусклые, окрашенные или сухие по длине волосы',
    },
    priceUAH: 740,
    pricePLN: 78,
    imageUrl: EDITORIAL_IMAGES.hairShine,
    galleryImages: [
      EDITORIAL_IMAGES.hairShine,
      EDITORIAL_IMAGES.hero,
    ],
    badge: 'editor_choice',
    storeName: 'Makeup',
    affiliateUrl: 'https://makeup.com.ua/categorys/20273/',
    clicks: 33,
  },
];

export const DEMO_ARTICLES: Article[] = [
  {
    id: 'winter-dry-skin-top5',
    title: {
      ua: 'Мій топ-5 засобів від сухості шкіри на зиму',
      pl: 'Moje top 5 kosmetyków na zimową suchość skóry',
      ru: 'Мой топ-5 средств от сухости кожи на зиму',
    },
    excerpt: {
      ua: 'Мороз на вулиці та сухе повітря батарей випробовують ліпідний бар’єр щодня. Зібрала п’ять перевірених формул з керамідами, пантенолом і маслами, які реально рятують обличчя, губи й тіло.',
      pl: 'Mróz na zewnątrz i suche powietrze z kaloryferów codziennie osłabiają barierę hydrolipidową. Zebrałam pięć sprawdzonych formuł z ceramidami i pantenolem, które naprawdę ratują twarz, usta i ciało.',
      ru: 'Мороз на улице и сухой воздух батарей испытывают липидный барьер каждый день. Собрала пять проверенных формул с керамидами, пантенолом и маслами, которые реально спасают лицо, губы и тело.',
    },
    content: {
      ua: `Кожної зими я бачу одну й ту саму помилку: коли шкіра починає стягуватися й лущитися, ми часто купуємо ще один зволожувальний гель із гіалуронкою — і дивуємося, чому стає лише гірше. У холодний сезон шкірі потрібна не просто вода, а ліпіди, які втримають її всередині.

Після шести тижнів тестування у вітряну погоду я залишила на поличці лише п’ять засобів, які працюють у парі як надійний щит. Починаю завжди з м’якого нашарування: на злегка вологу шкіру після вмивання наношу есенцію COSRX з муцином равлика — вона миттєво знімає реактивність і готує шкіру до крему.

Увечері, особливо після довгих прогулянок на морозі, закриваю догляд тонким шаром La Roche-Posay Cicaplast Baume B5+. Він буквально за ніч прибирає почервоніння навколо крил носа та сухі ділянки на щоках. А для губ уже третю зиму поспіль не знайшла кращої альтернативи нічній масці Laneige Berry — вранці губи гладенькі й м’які без жодної тріщинки.

Не забувайте про тіло та щоденний SPF: взимку шкіра гомілок і рук страждає не менше за обличчя. CeraVe Moisturising Cream та Lipikar Baume AP+M, нанесені протягом перших 3 хвилин після теплого душу (правило «вологої шкіри»), за тиждень повністю повертають відчуття шовковистості.`,
      pl: `Każdej zimy widzę ten sam schemat: gdy skóra zaczyna się łuszczyć i piec, sięgamy po kolejny lekki żel z kwasem hialuronowym — i dziwimy się, że uczucie ściągnięcia wraca po godzinie. Zimą skóra potrzebuje nie tylko nawodnienia, ale przede wszystkim lipidów, które zatrzymają wilgoć w naskórku.

Po sześciu tygodniach mroźnych testów na mojej półce została piątka pewniaków. Zaczynam od nakładania warstwowego: na lekko wilgotną cerę po oczyszczaniu wklepuję esencję COSRX ze śluzem ślimaka, która błyskawicznie wycisza zaczerwienienia i przygotowuje skórę na bogatszy krem.

Wieczorem po długim spacerze na wietrze domykam pielęgnację cienką warstwą La Roche-Posay Cicaplast Baume B5+. Przez jedną noc wygładza podrażnienia przy skrzydełkach nosa i suche skórki na policzkach. Do ust od trzech sezonów niezastąpiona pozostaje maska Laneige Berry — rano usta są miękkie jak jedwab.

Pamiętaj też o ciele: krem CeraVe z ceramidami oraz balsam Lipikar AP+M nałożone w ciągu trzech minut po prysznicu na lekko wilgotną skórę potrafią w tydzień odbudować komfort nawet najbardziej przesuszonych dłoni i nóg.`,
      ru: `Каждой зимой я замечаю одну и ту же ошибку: когда кожа начинает стягиваться и шелушиться, мы покупаем ещё один лёгкий гель с гиалуроновой кислотой — и удивляемся, почему комфорт пропадает уже через час. В холодный сезон коже нужна не просто вода, а липиды, которые удержат её внутри.

После шести недель тестирования в морозную и ветреную погоду я оставила на полке только пять средств, которые работают вместе как мягкий защитный щит. Начинаю всегда с деликатного наслаивания: на чуть влажную кожу после умывания наношу эссенцию COSRX с муцином улитки — она мгновенно успокаивает и готовит кожу к крему.

Вечером, особенно после долгих прогулок на холоде, закрываю уход тонким слоем La Roche-Posay Cicaplast Baume B5+. За одну ночь он убирает покраснения у крыльев носа и сухие участки на щеках. А для губ уже третью зиму не нахожу достойной замены ночной маске Laneige Berry — наутро губы абсолютно гладкие и мягкие.

Не забывайте о теле: CeraVe Moisturising Cream и Lipikar Baume AP+M, нанесённые по правилу «трёх минут» сразу после тёплого душа на слегка влажную кожу, за неделю полностью возвращают ощущение бархатистости.`,
    },
    pros: {
      ua: 'Реальне відновлення бар’єру за 5–7 днів\nФормули без різких ароматизаторів, підходять чутливій шкірі\nЛегко комбінуються між собою без скочування',
      pl: 'Widoczna odbudowa bariery w 5–7 dni\nFormuły bez drażniących kompozycji zapachowych\nŚwietnie się łączą bez rolowania pod makijażem',
      ru: 'Реальное восстановление барьера за 5–7 дней\nФормулы без резких отдушек, подходят чувствительной коже\nЛегко наслаиваются без скатывания под макияжем',
    },
    cons: {
      ua: 'Cicaplast B5+ може здаватися щільним під денний макіяж — краще залишити його на вечір\nCeraVe у великій банці потребує шпателя або версії з помпою',
      pl: 'Cicaplast B5+ może być zbyt bogaty pod dzienny makijaż — najlepiej sprawdza się na noc\nCeraVe w słoiczku warto nakładać szpatułką',
      ru: 'Cicaplast B5+ может показаться плотным под дневной макияж — лучше оставить его на вечер\nCeraVe в большой банке удобнее брать в версии с помпой',
    },
    editorTip: {
      ua: 'Наносьте бар’єрні креми на ще вологу шкіру через 60 секунд після вмивання або душу — так кераміди «замикають» вологу всередині вдвічі ефективніше.',
      pl: 'Nakładaj kremy barierowe na lekko wilgotną skórę do 60 sekund po myciu — ceramidy zatrzymają wtedy dwukrotnie więcej wilgoci.',
      ru: 'Наносите барьерные кремы на слегка влажную кожу через 60 секунд после умывания или душа — так керамиды удерживают влагу вдвое эффективнее.',
    },
    category: 'face',
    readTime: 5,
    coverImage: EDITORIAL_IMAGES.winterHydration,
    publishedDate: '2026-12-16',
    featured: true,
    linkedProductIds: ['lrp-cicaplast-b5', 'cerave-moisturising-cream', 'laneige-lip-mask', 'lrp-lipikar-baume'],
  },
  {
    id: 'cosrx-hits-breakdown',
    title: {
      ua: 'Розбір хітів COSRX: чи варто купувати у 2026 році?',
      pl: 'Analiza hitów COSRX: czy wciąż warto je kupić?',
      ru: 'Разбор хитов COSRX: стоит ли покупать?',
    },
    excerpt: {
      ua: 'Муцин равлика та гель із низьким pH роками не зникають із соцмереж. Перевірила, що справді працює в базовій рутині, а кому краще звернути увагу на альтернативи.',
      pl: 'Śluz ślimaka i żel o niskim pH od lat nie znikają z mediów społecznościowych. Sprawdziłam, co faktycznie działa w codziennej rutynie, a komu lepiej poszukać alternatywy.',
      ru: 'Муцин улитки и гель с низким pH годами не исчезают из соцсетей. Проверила, что действительно работает в базовой рутине, а кому лучше выбрать альтернативу.',
    },
    content: {
      ua: `Корейський бренд COSRX побудував репутацію на мінімалістичних, зрозумілих формулах без зайвого декору. Та коли продукт стає вірусним у TikTok, очікування часто перевищують реальність. Я тестувала два головні бестселери бренду протягом двох місяців на комбінованій чутливій шкірі, щоб дати чесну відповідь.

Advanced Snail 96 Mucin Power Essence — це не «чарівна паличка від зморшок», але один із найкращих зволожувальних і заспокійливих бустерів у своєму бюджеті. Вона містить понад 96% фільтрату муцину, пантенол та алантоїн. Якщо ваша шкіра зневоднена, почервоніла після активів або має тьмяний тон — есенція справді дає відчуття наповненої «скляної шкіри». Головна умова: наносьте її на вологе обличчя після тонера і обов’язково закривайте кремом або SPF.

Low pH Good Morning Gel Cleanser — чудовий варіант для комбінованої та жирної шкіри, але власницям сухої шкіри варто бути обережними через олію чайного дерева у складі. Він дає м’яку піну, чудово очищує пори й не порушує кислотну мантію, а в парі з легким сонцезахистом Beauty of Joseon створює бездоганну ранкову рутину за три хвилини.`,
      pl: `Koreańska marka COSRX zbudowała reputację na prostych, funkcjonalnych formułach bez zbędnego marketingu. Kiedy jednak kosmetyk staje się viralem na TikToku, łatwo o wygórowane oczekiwania. Przez dwa miesiące testowałam dwa największe bestsellery marki na cerze mieszanej i wrażliwej.

Advanced Snail 96 Mucin Power Essence nie zastąpi retinolu, ale w swojej cenie jest jednym z najlepszych boosterów nawilżających i kojących. Ponad 96% filtratu ze śluzu ślimaka z pantenolem i alantoiną szybko wycisza skórę po kwasach i daje efekt zdrowego „glass skin”. Klucz do sukcesu: nakładaj ją na lekko wilgotną skórę i zawsze domykaj kremem.

Low pH Good Morning Gel Cleanser świetnie sprawdza się przy skórze normalnej, mieszanej i tłustej. Przy cerze bardzo suchej olejek z drzewa herbacianego może być lekko ściągający, dlatego wtedy polecam zostawić go wyłącznie na wieczorne oczyszczanie, a rano sięgnąć po krem z filtrem Beauty of Joseon.`,
      ru: `Корейский бренд COSRX построил репутацию на минималистичных, понятных формулах без лишнего маркетинга. Но когда продукт становится вирусным в TikTok, ожидания часто обгоняют реальность. Я тестировала два главных бестселлера бренда два месяца на комбинированной чувствительной коже, чтобы дать честный вердикт.

Advanced Snail 96 Mucin Power Essence — это не «волшебный ластик для морщин», но один из лучших увлажняющих и успокаивающих бустеров в своём бюджете. Более 96% фильтрата муцина в связке с пантенолом и аллантоином быстро снимают раздражение после активов и возвращают эффект живого «glass skin». Главное правило: наносите эссенцию на влажное лицо и обязательно закрывайте кремом или SPF.

Low pH Good Morning Gel Cleanser отлично работает для нормальной, комбинированной и жирной кожи, однако очень сухой коже зимой может слегка подсушивать за счёт масла чайного дерева. В паре с невесомым санскрином Beauty of Joseon получается идеальная утренняя рутина за три минуты.`,
    },
    pros: {
      ua: 'Чесні короткі склади з високою концентрацією активів\nЕсенція витрачається надзвичайно економно (100 мл на 5–6 місяців)\nКомфортна ціна порівняно з люксовими аналогами',
      pl: 'Krótkie, przejrzyste składy z wysokim stężeniem składników\nEsencja jest bardzo wydajna (100 ml wystarcza na 5–6 miesięcy)\nŚwietny stosunek jakości do ceny',
      ru: 'Прозрачные составы с высокой концентрацией рабочих компонентов\nЭссенция расходуется очень экономно (100 мл хватает на 5–6 месяцев)\nОтличное соотношение цены и качества',
    },
    cons: {
      ua: 'При алергії на пилових кліщів варто зробити патч-тест перед муцином\nАромат чайного дерева в гелі сподобається не всім',
      pl: 'Przy alergii na roztocza warto wykonać próbę uczuleniową przed użyciem śluzu ślimaka\nZiołowy zapach drzewa herbacianego w żelu nie każdemu przypadnie do gustu',
      ru: 'При аллергии на пылевых клещей стоит сделать патч-тест перед муцином\nТравяной аромат чайного дерева в геле понравится не всем',
    },
    editorTip: {
      ua: 'Спробуйте змішати краплю есенції COSRX із вашим тональним кремом у холодний день — покриття стане живим, сяючим і не підкреслить сухість.',
      pl: 'Wymieszaj kroplę esencji COSRX z podkładem w chłodny dzień — makijaż zyska naturalny blask i nie podkreśli suchych skórek.',
      ru: 'Попробуйте смешать каплю эссенции COSRX с тональным кремом в прохладный день — покрытие станет живым, сияющим и не подчеркнёт шелушения.',
    },
    category: 'face',
    readTime: 4,
    coverImage: EDITORIAL_IMAGES.koreanEssence,
    publishedDate: '2026-12-10',
    featured: false,
    linkedProductIds: ['cosrx-snail-96', 'cosrx-low-ph-cleanser', 'boj-relief-sun-spf50'],
  },
  {
    id: 'hair-shine-without-salon',
    title: {
      ua: 'Догляд за волоссям: як повернути блиск без салону',
      pl: 'Pielęgnacja włosów: jak przywrócić blask bez salonu',
      ru: 'Уход за волосами: как вернуть блеск без салона',
    },
    excerpt: {
      ua: 'Дзеркальна гладкість залежить не від дорогих процедур, а від трьох звичок у митті, температури фена та правильного незмивного фінішу. Ділюся покроковою схемою.',
      pl: 'Lustrzana gładkość nie zależy od drogich zabiegów, lecz od trzech nawyków mycia, temperatury suszenia i dobrze dobranego olejku bez spłukiwania.',
      ru: 'Зеркальная гладкость зависит не от дорогих процедур, а от трёх привычек в мытье, температуры фена и правильного несмываемого финиша. Делюсь пошаговой схемой.',
    },
    content: {
      ua: `Коли волосся стає тьмяним і пористим, перше бажання — записатися на салонне відновлення. Але насправді 80% блиску формує стан зовнішньої кутикули: чим рівніше прилягають лусочки волосся, тим краще вони відбивають світло.

Крок перший — делікатне очищення лише шкіри голови та обов’язкове промакування волосся рушником із мікрофібри або бавовни перед нанесенням маски. Якщо наносити маску на волосся, з якого тече вода, активи просто стікають разом із нею і не встигають спрацювати.

Крок другий — напрямок потоку повітря. Сушіть волосся феном завжди зверху вниз, уздовж росту пасом, на середній температурі, а в кінці закріплюйте результат прохолодним обдувом на 30 секунд.

Крок третій — фінальна герметизація. На ще вологі кінчики (від рівня вух і нижче) я наношу дві краплі легкої олії з японською камелією та скваланом, розтерті в долонях. Волосся залишається розсипчастим, легким, але отримує той самий «глянцевий» перелив, як після укладки у майстра.`,
      pl: `Kiedy włosy tracą blask i stają się szorstkie, pierwszą myślą bywa drogi zabieg w salonie. Tymczasem za 80% połysku odpowiada domknięta łuska włosa — im gładsza powierzchnia, tym lepiej odbija światło.

Krok pierwszy to delikatne mycie samej skóry głowy i dokładne odciśnięcie nadmiaru wody przed nałożeniem maski. Gdy woda spływa po pasmach, składniki odżywcze rozcieńczają się i nie mają szansy zadziałać.

Krok drugi to kierunek nawiewu suszarki. Zawsze kieruj strumień powietrza z góry na dół, zgodnie z kierunkiem wzrostu włosa, w umiarkowanej temperaturze, a na zakończenie użyj chłodnego nawiewu przez 30 sekund.

Krok trzeci to lekkie zabezpieczenie końcówek. Dwie krople botanicznego olejku z kamelią i skwalanem rozgrzane w dłoniach domykają łuskę, redukują puszenie i dają efekt tafli bez obciążenia.`,
      ru: `Когда волосы становятся тусклыми и пористыми, первое желание — записаться на дорогой салонный уход. Но на деле 80% блеска зависит от состояния кутикулы: чем плотнее лежат чешуйки волоса, тем ярче они отражают свет.

Шаг первый — бережное очищение только кожи головы и обязательное промакивание полотенцем из микрофибры перед нанесением маски. Если наносить уход на мокрые волосы, с которых стекает вода, активы просто разбавляются и не успевают подействовать.

Шаг второй — правильный поток воздуха. Сушите волосы феном всегда сверху вниз по направлению роста, на средней температуре, а в финале проходитесь прохладным воздухом 30 секунд для сглаживания кутикулы.

Шаг третий — невесомая финишная защита. Две капли ботанического масла с японской камелией и скваланом, разогретые в ладонях и нанесённые на влажные кончики, убирают пушистость и дарят тот самый журнальный перелив без утяжеления.`,
    },
    pros: {
      ua: 'Працює на будь-якому типі волосся без дорогих процедур\nПомітний блиск і менше сплутування вже після першого сушіння\nЗахист кінчиків від пересихання та тертя об шарфи',
      pl: 'Działa na każdym typie włosów bez wizyty u fryzjera\nWidoczny blask i łatwiejsze rozczesywanie już po pierwszym użyciu\nSkuteczna ochrona końcówek przed ocieraniem o szalik',
      ru: 'Работает на любом типе волос без салонных процедур\nЗаметный блеск и лёгкое расчёсывание уже после первой сушки\nЗащита кончиков от сухости и трения о шарфы',
    },
    cons: {
      ua: 'Головне — не перевищувати дозування олії (2–3 краплі достатньо для середньої довжини)\nПотребує регулярності при кожному митті',
      pl: 'Ważne, by nie przesadzić z ilością olejku (2–3 krople w zupełności wystarczą)\nEfekt wymaga regularności po każdym myciu',
      ru: 'Важно не переборщить с количеством масла (2–3 капли достаточно для средней длины)\nЭффект накапливается при регулярном повторении',
    },
    editorTip: {
      ua: 'Розчісуйте вологе волосся лише гребінцем із широкими зубцями знизу вгору — так ви зменшите ламкість кінчиків удвічі.',
      pl: 'Rozczesuj wilgotne włosy wyłącznie grzebieniem z szeroko rozstawionymi zębami od końcówek ku górze — ograniczysz łamliwość o połowę.',
      ru: 'Расчёсывайте влажные волосы только гребнем с широкими зубьями снизу вверх — так вы сократите ломкость кончиков вдвое.',
    },
    category: 'hair',
    readTime: 4,
    coverImage: EDITORIAL_IMAGES.hairShine,
    publishedDate: '2026-12-03',
    featured: false,
    linkedProductIds: ['botanical-silk-hair-oil', 'cerave-moisturising-cream'],
  },
];

export const DEMO_DUPES: DupeComparison[] = [
  {
    id: 'dupe-lamer-vs-cerave',
    category: 'face',
    luxeBrand: 'La Mer',
    luxeName: {
      ua: 'Crème de la Mer Moisturizing Cream (60 мл)',
      pl: 'Crème de la Mer Moisturizing Cream (60 ml)',
      ru: 'Crème de la Mer Moisturizing Cream (60 мл)',
    },
    luxePriceUAH: 13800,
    luxePricePLN: 1490,
    budgetProductId: 'cerave-moisturising-cream',
    sharedActives: 'Ceramides (NP, AP, EOP), Glycerin, Petrolatum / Occlusive Barrier Lipids, Cholesterol',
    verdict: {
      ua: 'Обидва креми створюють потужний ліпідний щит для сухої шкіри взимку. CeraVe не має фірмового аромату La Mer, але за відновленням бар’єру та відсутністю подразників працює не гірше — при економії понад 90%.',
      pl: 'Oba kremy tworzą solidną tarczę lipidową dla suchej skóry zimą. CeraVe nie ma charakterystycznego zapachu La Mer, ale w odbudowie bariery sprawdza się równie dobrze przy ponad 90% oszczędności.',
      ru: 'Оба крема создают надёжный липидный щит для сухой кожи зимой. У CeraVe нет фирменной отдушки La Mer, но по восстановлению барьера он работает не хуже — при экономии свыше 90%.',
    },
    similarityPct: 89,
  },
  {
    id: 'dupe-estee-vs-cosrx',
    category: 'face',
    luxeBrand: 'Estée Lauder',
    luxeName: {
      ua: 'Advanced Night Repair Synchronized Multi-Recovery Complex (50 мл)',
      pl: 'Advanced Night Repair Synchronized Multi-Recovery Complex (50 ml)',
      ru: 'Advanced Night Repair Synchronized Multi-Recovery Complex (50 мл)',
    },
    luxePriceUAH: 5200,
    luxePricePLN: 540,
    budgetProductId: 'cosrx-snail-96',
    sharedActives: 'Sodium Hyaluronate, Panthenol, Allantoin, Repairing Ferments / Mucin Glycoproteins',
    verdict: {
      ua: 'Якщо ви цінуєте ANR насамперед за ранкову пружність, заспокоєння та ефект наповненої шкіри — есенція COSRX дає майже ідентичний зволожувальний буст у флаконі вдвічі більшого об’єму (100 мл).',
      pl: 'Jeśli cenisz ANR głównie za poranną sprężystość, ukojenie i efekt pełnej blasku cery — esencja COSRX daje niemal identyczne nawilżenie w dwukrotnie większej butelce (100 ml).',
      ru: 'Если вы любите ANR прежде всего за утреннюю упругость, успокоение и эффект напитанной кожи — эссенция COSRX даёт почти идентичный увлажняющий буст во флаконе вдвое большего объёма (100 мл).',
    },
    similarityPct: 92,
  },
  {
    id: 'dupe-kerastase-vs-camellia',
    category: 'hair',
    luxeBrand: 'Kérastase',
    luxeName: {
      ua: 'Elixir Ultime L’Huile Originale (100 мл)',
      pl: 'Elixir Ultime L’Huile Originale (100 ml)',
      ru: 'Elixir Ultime L’Huile Originale (100 мл)',
    },
    luxePriceUAH: 2450,
    luxePricePLN: 249,
    budgetProductId: 'botanical-silk-hair-oil',
    sharedActives: 'Camellia Japonica Seed Oil, Argan Oil, Vitamin E (Tocopherol), Light Smoothing Emollients',
    verdict: {
      ua: 'Обидві олії побудовані навколо японської камелії й дарують дзеркальний блиск без жирності. Бюджетний аналог має легшу текстуру, тож ідеально підходить навіть тонкому волоссю.',
      pl: 'Oba olejki bazują na japońskiej kamelii i zapewniają lustrzany połysk bez obciążenia. Tańsza alternatywa ma jeszcze lżejszą konsystencję — idealną nawet dla cienkich pasm.',
      ru: 'Оба масла построены вокруг японской камелии и дарят зеркальный блеск без жирности. Бюджетный аналог ощущается ещё легче, поэтому отлично подходит даже тонким волосам.',
    },
    similarityPct: 94,
  },
];

export const DEMO_VIDEOS: VideoReel[] = [
  {
    id: 'reel-spf-rice-swatch',
    title: {
      ua: 'Тест SPF 50+ без білого нальоту за 30 секунд',
      pl: 'Test SPF 50+ bez bielenia w 30 sekund',
      ru: 'Тест SPF 50+ без белого налёта за 30 секунд',
    },
    caption: {
      ua: 'Показую макро-текстуру Beauty of Joseon при денному світлі та як на нього лягає тон без скочування.',
      pl: 'Pokazuję makro-konsystencję Beauty of Joseon w świetle dziennym oraz jak wygląda pod makijażem.',
      ru: 'Показываю макро-текстуру Beauty of Joseon при дневном свете и как поверх него ложится тон без скатывания.',
    },
    platform: 'instagram',
    videoUrl: 'https://www.instagram.com/reels/',
    coverImage: EDITORIAL_IMAGES.cleanserSerum,
    duration: '0:34',
    linkedProductId: 'boj-relief-sun-spf50',
    publishedDate: '2026-12-18',
  },
  {
    id: 'reel-snail-glass-skin',
    title: {
      ua: 'Свотч COSRX Snail 96: як отримати «скляну шкіру»',
      pl: 'Swatch COSRX Snail 96: sekret efektu „glass skin”',
      ru: 'Свотч COSRX Snail 96: как получить «стеклянную кожу»',
    },
    caption: {
      ua: 'Головний лайфхак нанесення на вологе обличчя — дивіться різницю сяйва до та через 5 хвилин.',
      pl: 'Najważniejszy trik nakładania na wilgotną skórę — zobacz różnicę blasku po 5 minutach.',
      ru: 'Главный лайфхак нанесения на влажное лицо — смотрите разницу сияния до и через 5 минут.',
    },
    platform: 'tiktok',
    videoUrl: 'https://www.tiktok.com/',
    coverImage: EDITORIAL_IMAGES.koreanEssence,
    duration: '0:42',
    linkedProductId: 'cosrx-snail-96',
    publishedDate: '2026-12-14',
  },
  {
    id: 'reel-hair-mirror-gloss',
    title: {
      ua: '2 краплі олії камелії: дзеркальний блиск волосся вдома',
      pl: '2 krople olejku kameliowego: efekt tafli w domu',
      ru: '2 капли масла камелии: зеркальный блеск волос дома',
    },
    caption: {
      ua: 'Покрокова техніка сушіння феном зверху вниз + незмивний фініш без обтяження кінчиків.',
      pl: 'Technika suszenia z góry na dół oraz lekki olejek wygładzający końcówki bez obciążenia.',
      ru: 'Пошаговая техника сушки феном сверху вниз + невесомый финиш без утяжеления кончиков.',
    },
    platform: 'instagram',
    videoUrl: 'https://www.instagram.com/reels/',
    coverImage: EDITORIAL_IMAGES.hairShine,
    duration: '0:48',
    linkedProductId: 'botanical-silk-hair-oil',
    publishedDate: '2026-12-09',
  },
];

export const DEMO_AFFILIATE_ORDERS: AffiliateOrder[] = [
  {
    id: 'order-makeup-2026-12-18',
    orderDate: '2026-12-18',
    storeName: 'Makeup',
    productId: 'cosrx-snail-96',
    productTitle: 'COSRX Advanced Snail 96 + Cicaplast B5+',
    orderAmountUAH: 1860,
    orderAmountPLN: 195,
    commissionPct: 8,
    earnedUAH: 149,
    earnedPLN: 16,
    status: 'confirmed',
    sourceChannel: 'tiktok',
    utmCampaign: 'tiktok_cosrx_winter',
    promoCode: 'SYAIVO10',
    note: 'Перехід із огляду «Топ-5 від сухості»',
  },
  {
    id: 'order-notino-2026-12-15',
    orderDate: '2026-12-15',
    storeName: 'Notino',
    productId: 'laneige-lip-mask',
    productTitle: 'Laneige Lip Sleeping Mask + CeraVe Cream',
    orderAmountUAH: 2150,
    orderAmountPLN: 228,
    commissionPct: 7,
    earnedUAH: 151,
    earnedPLN: 16,
    status: 'paid',
    sourceChannel: 'instagram',
    utmCampaign: 'ig_reels_lipmask',
    promoCode: 'NOTINO15',
    note: 'Виплачено у грудневому звіті партнера',
  },
  {
    id: 'order-iherb-2026-12-19',
    orderDate: '2026-12-19',
    storeName: 'iHerb',
    productId: 'boj-relief-sun-spf50',
    productTitle: 'Beauty of Joseon Relief Sun SPF50+ (2 шт)',
    orderAmountUAH: 1350,
    orderAmountPLN: 144,
    commissionPct: 5,
    earnedUAH: 68,
    earnedPLN: 7,
    status: 'pending',
    sourceChannel: 'telegram',
    utmCampaign: 'tg_winter_spf',
    promoCode: 'GLOW5',
    note: 'Очікує підтвердження доставки (14 днів)',
  },
];

export const DEMO_PROMO_CODES: PromoCode[] = [
  {
    id: 'promo-syaivo10',
    code: 'SYAIVO10',
    storeName: 'Makeup',
    discountLabel: '-10% від 1000 ₴',
    channel: 'tiktok',
    expiresAt: '2027-01-31',
    active: true,
    copies: 84,
    note: 'Зимовий промокод для підписників TikTok на догляд для обличчя',
  },
  {
    id: 'promo-notino15',
    code: 'NOTINO15',
    storeName: 'Notino',
    discountLabel: '-15% у додатку',
    channel: 'instagram',
    expiresAt: '2027-01-20',
    active: true,
    copies: 112,
    note: 'Святкова знижка для Reels та Stories Instagram',
  },
  {
    id: 'promo-glow5',
    code: 'GLOW5',
    storeName: 'iHerb',
    discountLabel: '-5% на весь кошик',
    channel: 'telegram',
    expiresAt: '2027-03-01',
    active: true,
    copies: 67,
    note: 'Реферальний код для каналу Telegram',
  },
];

export const DEMO_UTM_LINKS: UtmLink[] = [
  {
    id: 'utm-tiktok-cosrx-winter',
    label: 'TikTok · Відео про муцин COSRX 96',
    source: 'tiktok',
    medium: 'video',
    campaignSlug: 'tiktok_cosrx_winter',
    targetSection: 'catalog',
    promoCode: 'SYAIVO10',
    visits: 428,
    affiliateClicks: 134,
  },
  {
    id: 'utm-ig-reels-lipmask',
    label: 'Instagram Reels · Нічна маска Laneige',
    source: 'instagram',
    medium: 'reels',
    campaignSlug: 'ig_reels_lipmask',
    targetSection: 'videos',
    promoCode: 'NOTINO15',
    visits: 315,
    affiliateClicks: 98,
  },
  {
    id: 'utm-tg-winter-spf',
    label: 'Telegram канал · Підбірка зимового SPF',
    source: 'telegram',
    medium: 'channel_post',
    campaignSlug: 'tg_winter_spf',
    targetSection: 'reviews',
    promoCode: 'GLOW5',
    visits: 242,
    affiliateClicks: 81,
  },
  {
    id: 'utm-ig-bio-quiz',
    label: 'Instagram шапка профілю · Тест за 30 сек',
    source: 'instagram',
    medium: 'bio',
    campaignSlug: 'ig_bio_quiz',
    targetSection: 'quiz',
    promoCode: 'SYAIVO10',
    visits: 189,
    affiliateClicks: 62,
  },
];
