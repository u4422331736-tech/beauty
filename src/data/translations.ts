import { Category, Lang, ProductBadge } from '../types';

export interface RoutineStepTranslation {
  stepNumber: string;
  title: string;
  desc: string;
  productId: string;
}

export interface TranslationSchema {
  brandName: string;
  nav: {
    reviews: string;
    face: string;
    body: string;
    hair: string;
    about: string;
    searchPlaceholder: string;
    searchOpen: string;
    admin: string;
    bag: string;
  };
  dupes: {
    eyebrow: string;
    title: string;
    subtitle: string;
    luxeTag: string;
    budgetTag: string;
    savingsBadge: (pct: number) => string;
    similarityLabel: string;
    sharedActivesLabel: string;
    verdictLabel: string;
    openDupeBtn: string;
  };
  videos: {
    eyebrow: string;
    title: string;
    subtitle: string;
    watchBtn: string;
    watchOn: (platform: string) => string;
    linkedProductLabel: string;
    openProductBtn: string;
    closeModal: string;
    platformLabels: Record<'instagram' | 'tiktok' | 'youtube', string>;
    externalHint: string;
  };
  hero: {
    issueLine: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    captionTitle: string;
    captionMeta: string;
    scrollHint: string;
  };
  sections: {
    freshReviewsEyebrow: string;
    freshReviewsTitle: string;
    freshReviewsSubtitle: string;
    catalogEyebrow: string;
    catalogTitle: string;
    catalogSubtitle: string;
    aboutEyebrow: string;
    aboutTitle: string;
    aboutLead: string;
    aboutBody: string;
    aboutPrinciples: { title: string; text: string }[];
    socialEyebrow: string;
    socialTitle: string;
    socialSubtitle: string;
  };
  quiz: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepOf: (cur: number, total: number) => string;
    step1Q: string;
    step2Q: string;
    step3Q: string;
    zoneOptions: { id: Category; label: string; hint: string }[];
    goalOptions: { id: 'hydration' | 'barrier' | 'glow'; label: string; hint: string }[];
    textureOptions: { id: 'light' | 'rich' | 'sos'; label: string; hint: string }[];
    backBtn: string;
    restartBtn: string;
    resultTitle: string;
    resultSubtitle: string;
    recommendedArticleLabel: string;
  };
  routine: {
    eyebrow: string;
    title: string;
    subtitle: string;
    morningTab: string;
    eveningTab: string;
    morningLead: string;
    eveningLead: string;
    viewProductBtn: string;
    morningSteps: RoutineStepTranslation[];
    eveningSteps: RoutineStepTranslation[];
  };
  bag: {
    title: string;
    subtitle: string;
    emptyTitle: string;
    emptyDesc: string;
    browseCatalog: string;
    totalEstimate: string;
    remove: string;
    saveTooltip: string;
    savedTooltip: string;
  };
  filters: {
    all: string;
    face: string;
    body: string;
    hair: string;
    sortNewest: string;
    sortPopular: string;
    resultsCount: (n: number) => string;
    emptySearch: string;
    resetFilters: string;
    showMore: (remaining: number) => string;
    showLess: string;
    showingOf: (shown: number, total: number) => string;
  };
  article: {
    readMin: (n: number) => string;
    readArticle: string;
    backToJournal: string;
    prosTitle: string;
    consTitle: string;
    editorTipTitle: string;
    mentionedProductsTitle: string;
    mentionedProductsSubtitle: string;
    editorialNote: string;
    usefulBtn: string;
    savedArticle: string;
    saveArticle: string;
  };
  product: {
    detailsBtn: string;
    buyAt: (store: string) => string;
    promoCodeLabel: string;
    promoCopyBtn: string;
    promoCopiedBtn: string;
    whereToBuy: string;
    approxPrice: string;
    skinHairTypeLabel: string;
    ingredientsLabel: string;
    fullDescriptionLabel: string;
    affiliateHint: string;
    close: string;
    flipToDetails: string;
    flipBack: string;
    openFullView: string;
    badges: Record<ProductBadge, string>;
  };
  social: {
    instagramDesc: string;
    tiktokDesc: string;
    telegramDesc: string;
    followBtn: string;
  };
  footer: {
    navigation: string;
    followUs: string;
    transparencyTitle: string;
    disclaimer: string;
    rights: string;
    adminLink: string;
  };
  admin: {
    title: string;
    subtitle: string;
    backToSite: string;
    signInTitle: string;
    signInDesc: string;
    signInGoogle: string;
    signOut: string;
    accessDeniedTitle: string;
    accessDeniedDesc: string;
    tabArticles: string;
    tabProducts: string;
    tabDupes: string;
    tabVideos: string;
    tabAnalytics: string;
    tabEarnings: string;
    tabUtmPromos: string;
    tabSettings: string;
    importDemoBtn: string;
    importDemoDone: string;
    importDemoHint: string;
    newArticle: string;
    editArticle: string;
    newProduct: string;
    editProduct: string;
    save: string;
    saving: string;
    cancel: string;
    delete: string;
    confirmDelete: string;
    clicksLabel: string;
    totalClicks: string;
    totalArticles: string;
    totalProducts: string;
    photoUrlTab: string;
    photoGalleryTab: string;
    photoUploadTab: string;
    uploadDropHint: string;
    uploadSuccess: string;
    linkedProductsLabel: string;
    settingsSaved: string;
    fields: {
      title: string;
      excerpt: string;
      content: string;
      pros: string;
      cons: string;
      editorTip: string;
      category: string;
      readTime: string;
      publishedDate: string;
      coverImage: string;
      featured: string;
      productName: string;
      brand: string;
      shortDesc: string;
      fullDesc: string;
      ingredients: string;
      skinHairType: string;
      priceUAH: string;
      pricePLN: string;
      badge: string;
      storeName: string;
      affiliateUrl: string;
      instagramUrl: string;
      tiktokUrl: string;
      telegramUrl: string;
      editorName: string;
      luxeBrand: string;
      luxeName: string;
      luxePriceUAH: string;
      luxePricePLN: string;
      budgetProduct: string;
      sharedActives: string;
      verdict: string;
      similarityPct: string;
      videoPlatform: string;
      videoUrl: string;
      videoDuration: string;
      videoCaption: string;
      linkedProduct: string;
      noLinkedProduct: string;
    };
    newDupe: string;
    editDupe: string;
    newVideo: string;
    editVideo: string;
    analytics: {
      title: string;
      subtitle: string;
      exportCsv: string;
      activeStores: string;
      topStore: string;
      topArticle: string;
      avgClicksPerProduct: string;
      storesTitle: string;
      storesSubtitle: string;
      articlesTitle: string;
      articlesSubtitle: string;
      categoriesTitle: string;
      topProductsTitle: string;
      productsCount: (n: number) => string;
      linkedCount: (n: number) => string;
      clicksUnit: string;
      shareLabel: string;
      topProductInArticle: string;
      noData: string;
    };
    autoTranslateBtn: string;
    autoTranslating: string;
    autoTranslateDone: string;
    autoTranslateHint: string;
    multiPhotoLabel: string;
    multiPhotoHint: string;
    makeMainPhoto: string;
    mainPhotoBadge: string;
    photoSlot: (n: number) => string;
    photosCountBadge: (n: number) => string;
    earnings: {
      title: string;
      subtitle: string;
      howItWorksHint: string;
      kpiConfirmed: string;
      kpiPending: string;
      kpiPaid: string;
      kpiForecast: string;
      forecastHint: (clicks: number, conv: number, comm: number) => string;
      addOrderBtn: string;
      editOrderTitle: string;
      newOrderTitle: string;
      exportOrdersCsv: string;
      statusPending: string;
      statusConfirmed: string;
      statusPaid: string;
      fieldDate: string;
      fieldStore: string;
      fieldProduct: string;
      fieldCustomTitle: string;
      fieldOrderUAH: string;
      fieldOrderPLN: string;
      fieldCommission: string;
      fieldStatus: string;
      fieldNote: string;
      calculatedPayout: string;
      storeTotalsTitle: string;
      ordersListTitle: string;
      emptyOrders: string;
    };
    controls: {
      storefrontTitle: string;
      storefrontSubtitle: string;
      toggleQuiz: string;
      toggleRoutine: string;
      toggleDupes: string;
      toggleVideos: string;
      toggleWinterTheme: string;
      forecastTitle: string;
      defaultCommissionLabel: string;
      estimatedConversionLabel: string;
      backupTitle: string;
      backupSubtitle: string;
      exportJsonBtn: string;
      importJsonBtn: string;
      restoreDemoBtn: string;
      backupExportedMsg: string;
      backupImportedMsg: (a: number, p: number, d: number, v: number, o: number) => string;
    };
    utmPromos: {
      title: string;
      subtitle: string;
      channelStatsTitle: string;
      channelVisits: string;
      channelClicks: string;
      channelOrders: string;
      channelRevenue: string;
      channels: {
        tiktok: string;
        instagram: string;
        telegram: string;
        youtube: string;
        direct: string;
        other: string;
        all: string;
      };
      utmSectionTitle: string;
      newUtmBtn: string;
      editUtmTitle: string;
      newUtmTitle: string;
      utmLabel: string;
      utmSource: string;
      utmMedium: string;
      utmSlug: string;
      utmTarget: string;
      utmLinkedPromo: string;
      utmNoPromo: string;
      utmPreviewUrl: string;
      copyLinkBtn: string;
      copiedMsg: string;
      targets: {
        home: string;
        reviews: string;
        catalog: string;
        quiz: string;
        dupes: string;
        videos: string;
      };
      promoSectionTitle: string;
      newPromoBtn: string;
      editPromoTitle: string;
      newPromoTitle: string;
      promoCodeField: string;
      promoStoreField: string;
      promoDiscountField: string;
      promoChannelField: string;
      promoExpiresField: string;
      promoActiveField: string;
      promoNoteField: string;
      promoCopies: string;
      promoOrders: string;
      promoActiveBadge: string;
      promoPausedBadge: string;
      promoExpiredBadge: string;
      noUtmYet: string;
      noPromoYet: string;
      fieldChannelOrder: string;
      fieldUtmOrder: string;
      fieldPromoOrder: string;
    };
  };
  categories: Record<Category, string>;
}

export const TRANSLATIONS: Record<Lang, TranslationSchema> = {
  ua: {
    brandName: 'СЯЙВО ДОГЛЯДУ',
    nav: {
      reviews: 'Огляди',
      face: 'Обличчя',
      body: 'Тіло',
      hair: 'Волосся',
      about: 'Про проєкт',
      searchPlaceholder: 'Пошук оглядів, брендів, складників...',
      searchOpen: 'Пошук',
      admin: 'Редакція',
      bag: 'Моя косметичка',
    },
    dupes: {
      eyebrow: 'Розумна економія редакції',
      title: 'Люкс vs Бюджет: чесні аналоги',
      subtitle:
        'Порівнюємо культові люксові бестселери з перевіреними доступними формулами за ключовими активами, текстурою та результатом на шкірі.',
      luxeTag: 'Культовий люкс',
      budgetTag: 'Перевірений аналог',
      savingsBadge: (pct) => `Економія ${pct}%`,
      similarityLabel: 'Схожість ефекту',
      sharedActivesLabel: 'Спільні ключові активи',
      verdictLabel: 'Вердикт редакції',
      openDupeBtn: 'Картка аналога',
    },
    videos: {
      eyebrow: 'Відео-свотчі та короткі огляди',
      title: 'Дивіться текстури наживо',
      subtitle:
        'Короткі вертикальні відео з Instagram Reels та TikTok: чесні свотчі при денному світлі, нанесення SPF та блиск волосся без фільтрів.',
      watchBtn: 'Дивитись відео',
      watchOn: (platform) => `Відкрити в ${platform}`,
      linkedProductLabel: 'Засіб із цього відео',
      openProductBtn: 'Про засіб',
      closeModal: 'Закрити',
      platformLabels: {
        instagram: 'Instagram Reels',
        tiktok: 'TikTok',
        youtube: 'YouTube Shorts',
      },
      externalHint: 'Повне відео відкриється у вашому додатку або в новій вкладці.',
    },
    hero: {
      issueLine: 'Авторський б’юті-журнал · Випуск № 14',
      headline: 'Чесні б’юті-огляди та гід по перевіреному догляду',
      subheadline:
        'Глибокий розбір формул, реальний досвід використання тижнями та ніжні кураторські добірки косметики для обличчя, тіла й волосся без рекламного шуму.',
      ctaPrimary: 'Читати свіжі огляди',
      ctaSecondary: 'Підібрати догляд за 30 сек',
      captionTitle: 'Тестування формул у реальному житті',
      captionMeta: '30 днів спостережень · Склад без міфів',
      scrollHint: 'Гортайте до випуску',
    },
    sections: {
      freshReviewsEyebrow: 'Головні матеріали випуску',
      freshReviewsTitle: 'Свіжі б’юті-огляди',
      freshReviewsSubtitle:
        'Кожна стаття — це детальний щоденник тестування: текстури, чесні плюси й мінуси, поради щодо поєднання активів і добірка засобів у фіналі.',
      catalogEyebrow: 'Перевірена косметичка',
      catalogTitle: 'Каталог засобів із оглядів',
      catalogSubtitle:
        'Наведіть курсор на картку (або торкніться на телефоні), щоб вона плавно перевернулась із повним описом і складом.',
      aboutEyebrow: 'Філософія редакції',
      aboutTitle: 'Спершу чесний розбір, і лише потім — рекомендація',
      aboutLead:
        'СЯЙВО ДОГЛЯДУ створено як незалежний онлайн-журнал про усвідомлений догляд. Ми тестуємо кожен флакон мінімум 3–4 тижні перед публікацією.',
      aboutBody:
        'Замість порожніх обіцянок ми дивимося на концентрацію активних компонентів, комфорт на чутливій шкірі та реальне співвідношення ціни й ефекту.',
      aboutPrinciples: [
        {
          title: '01. Прозорий розбір складів',
          text: 'Аналізуємо формули з фокусом на кераміди, пептиди, кислоти та сучасні УФ-фільтри.',
        },
        {
          title: '02. Реальні плюси і мінуси',
          text: 'Навіть у фаворитів бувають нюанси текстури чи аромату — ми завжди говоримо про них відкрито.',
        },
        {
          title: '03. Перевірені магазини',
          text: 'Усі посилання ведуть на офіційних ритейлерів (Makeup, Notino, iHerb), де гарантована оригінальність.',
        },
      ],
      socialEyebrow: 'Короткий формат щодня',
      socialTitle: 'Ще більше коротких оглядів у моїх соцмережах',
      socialSubtitle:
        'Свотчі текстур у макро, порожні баночки місяця, розпаковки та швидкі відповіді на ваші запитання про догляд.',
    },
    quiz: {
      eyebrow: 'Персональний підбір',
      title: 'Підбір догляду за 30 секунд',
      subtitle: 'Відповідайте на 3 короткі запитання — і отримайте готову добірку перевірених засобів та огляд саме під ваш запит.',
      stepOf: (cur, total) => `Крок ${cur} з ${total}`,
      step1Q: 'Для якої зони зараз шукаєте догляд?',
      step2Q: 'Яка головна задача на першому місці?',
      step3Q: 'Яку текстуру ви любите найбільше?',
      zoneOptions: [
        { id: 'face', label: 'Шкіра обличчя та губ', hint: 'Зволоження, бар’єр, SPF і делікатне очищення' },
        { id: 'body', label: 'Шкіра тіла', hint: 'Живлення після душу, комфорт і м’якість' },
        { id: 'hair', label: 'Волосся', hint: 'Дзеркальний блиск, шовковистість і захист кінчиків' },
      ],
      goalOptions: [
        { id: 'hydration', label: 'Сухість і стягнутість', hint: 'Повернути вологу та прибрати лущення' },
        { id: 'barrier', label: 'Заспокоєння і бар’єр', hint: 'Чутливість, вітер, холод або після активів' },
        { id: 'glow', label: 'Сяйво, блиск і SPF', hint: 'Здоровий тон, гладкість і щоденний захист' },
      ],
      textureOptions: [
        { id: 'light', label: 'Легка невагома вуаль', hint: 'Есенції, гелі, невагомі флюїди' },
        { id: 'rich', label: 'Оксамитове живлення', hint: 'Керамідні креми, олії та нічні маски' },
        { id: 'sos', label: 'Швидкий SOS-ефект', hint: 'Концентроване відновлення за 1–2 вечори' },
      ],
      backBtn: 'Назад',
      restartBtn: 'Пройти ще раз',
      resultTitle: 'Ваша персональна добірка СЯЙВО ДОГЛЯДУ',
      resultSubtitle: 'Ці засоби найкраще працюють разом для вашого запиту:',
      recommendedArticleLabel: 'Рекомендований огляд до цієї добірки',
    },
    routine: {
      eyebrow: 'Експертна схема редакції',
      title: 'Ранкова та вечірня рутина',
      subtitle: 'Як правильно поєднувати засоби з оглядів покроково, щоб активи підсилювали один одного без перевантаження шкіри.',
      morningTab: 'Ранок · Захист і сяйво',
      eveningTab: 'Вечір · Відновлення бар’єру',
      morningLead: 'Легке очищення, наповнення вологою та надійний SPF без білого нальоту й жирного блиску.',
      eveningLead: 'Глибоке заспокоєння, кераміди та ліпіди, які відновлюють шкіру, губи й волосся, поки ви спите.',
      viewProductBtn: 'Дивитись засіб',
      morningSteps: [
        {
          stepNumber: '01',
          title: 'Делікатне вмивання (pH 5.5)',
          desc: 'М’яко очищує шкіру після сну, не руйнуючи ліпідний бар’єр.',
          productId: 'cosrx-low-ph-cleanser',
        },
        {
          stepNumber: '02',
          title: 'Зволожувальна есенція на вологе обличчя',
          desc: 'Муцин равлика 96% миттєво дарує пружність та ефект «скляної шкіри».',
          productId: 'cosrx-snail-96',
        },
        {
          stepNumber: '03',
          title: 'Невагомий захист SPF 50+ PA++++',
          desc: 'Екстракт рису та пробіотики замінюють денний крем і слугують ідеальною базою під макіяж.',
          productId: 'boj-relief-sun-spf50',
        },
        {
          stepNumber: '04',
          title: 'Шовковий фініш для кінчиків волосся',
          desc: 'Дві краплі олії камелії захищають пасма від тертя та дарують дзеркальний блиск.',
          productId: 'botanical-silk-hair-oil',
        },
      ],
      eveningSteps: [
        {
          stepNumber: '01',
          title: 'Заспокійливий бустер після очищення',
          desc: 'Знімає почервоніння після вітру, холоду чи кислотного догляду.',
          productId: 'cosrx-snail-96',
        },
        {
          stepNumber: '02',
          title: 'Бар’єрний бальзам із 5% пантенолу',
          desc: 'Закриває вологу тонким шаром і прибирає сухість за одну ніч.',
          productId: 'lrp-cicaplast-b5',
        },
        {
          stepNumber: '03',
          title: 'Нічна маска-вуаль для губ',
          desc: 'Масло ши й ягідний комплекс роблять губи гладенькими до ранку.',
          productId: 'laneige-lip-mask',
        },
        {
          stepNumber: '04',
          title: 'Кераміди для тіла по правилу 3 хвилин',
          desc: 'Наносьте одразу після теплого душу для м’якості на 48 годин.',
          productId: 'cerave-moisturising-cream',
        },
      ],
    },
    bag: {
      title: 'Моя косметичка',
      subtitle: 'Обрані вами засоби зберігаються тут — зручно порівняти ціни й перейти в магазин, коли будете готові.',
      emptyTitle: 'Косметичка поки порожня',
      emptyDesc: 'Натисніть на сердечко на будь-якій картці товару, щоб зберегти засіб у свій особистий список.',
      browseCatalog: 'Перейти до каталогу',
      totalEstimate: 'Орієнтовна сума списку',
      remove: 'Прибрати',
      saveTooltip: 'Додати в «Мою косметичку»',
      savedTooltip: 'У «Моїй косметичці»',
    },
    filters: {
      all: 'Усі засоби',
      face: 'Догляд за обличчям',
      body: 'Догляд за тілом',
      hair: 'Догляд за волоссям',
      sortNewest: 'Редакційний вибір',
      sortPopular: 'Найпопулярніші',
      resultsCount: (n) => `${n} засобів у добірці`,
      emptySearch: 'За вашим запитом нічого не знайдено. Спробуйте змінити фільтр або ключове слово.',
      resetFilters: 'Скинути фільтри',
      showMore: (remaining) => `Показати ще (${remaining})`,
      showLess: 'Згорнути',
      showingOf: (shown, total) => `Показано ${shown} із ${total}`,
    },
    article: {
      readMin: (n) => `${n} хв читання`,
      readArticle: 'Читати огляд',
      backToJournal: 'Повернутися до журналу',
      prosTitle: 'Що сподобалося',
      consTitle: 'Нюанси та мінуси',
      editorTipTitle: 'Порада редакторки',
      mentionedProductsTitle: 'Засоби, згадані в цьому огляді',
      mentionedProductsSubtitle:
        'Усі позиції з тестування — з повними описами та прямими посиланнями на перевірені магазини.',
      editorialNote: 'Авторський огляд · СЯЙВО ДОГЛЯДУ',
      usefulBtn: 'Корисно',
      savedArticle: 'Збережено',
      saveArticle: 'У закладки',
    },
    product: {
      detailsBtn: 'Детальніше',
      buyAt: (store) => `Дивитись на ${store}`,
      promoCodeLabel: 'Промокод магазину',
      promoCopyBtn: 'Скопіювати',
      promoCopiedBtn: 'Скопійовано!',
      whereToBuy: 'Де купити',
      approxPrice: 'Орієнтовна ціна',
      skinHairTypeLabel: 'Тип шкіри / волосся',
      ingredientsLabel: 'Ключові компоненти та склад',
      fullDescriptionLabel: 'Враження редакції',
      affiliateHint:
        'Посилання веде на офіційний сайт магазину-партнера та відкривається у новій вкладці.',
      close: 'Закрити',
      flipToDetails: 'Опис і склад',
      flipBack: 'До фото',
      openFullView: 'Повна картка',
      badges: {
        '': '',
        editor_choice: 'Вибір редакції',
        hit: 'Хіт',
        tested: 'Перевірено',
      },
    },
    social: {
      instagramDesc: 'Естетичні добірки, свотчі текстур та щоденна рутина у Stories.',
      tiktokDesc: 'Короткі відеоогляди за 60 секунд, тести SPF та чесні перші враження.',
      telegramDesc: 'Текстові розбори складів, знижки партнерів та чат із підписницями.',
      followBtn: 'Перейти',
    },
    footer: {
      navigation: 'Розділи журналу',
      followUs: 'Соціальні мережі',
      transparencyTitle: 'Редакційна прозорість',
      disclaimer:
        'СЯЙВО ДОГЛЯДУ — це незалежний авторський б’юті-блог з оглядами косметики. Частина посилань у матеріалах та каталозі є партнерськими: якщо ви перейдете за ними та оформите замовлення на офіційному сайті магазину, редакція може отримати невелику комісію без жодної доплати для вас. Усі покупки, оплата та доставка відбуваються безпосередньо на сайтах офіційних ритейлерів.',
      rights: '© 2026 СЯЙВО ДОГЛЯДУ. Авторські б’юті-огляди.',
      adminLink: 'Вхід для редактора',
    },
    admin: {
      title: 'Редакційна адмін-панель',
      subtitle: 'Керування статтями, каталогом косметики, партнерськими посиланнями та аналітикою кліків.',
      backToSite: 'На сайт',
      signInTitle: 'Вхід у редакцію СЯЙВО ДОГЛЯДУ',
      signInDesc: 'Авторизуйтесь через Google-акаунт адміністратора, щоб редагувати огляди, додавати фото й відстежувати переходи.',
      signInGoogle: 'Увійти через Google',
      signOut: 'Вийти',
      accessDeniedTitle: 'Доступ обмежено',
      accessDeniedDesc: 'Цей Google-акаунт не має прав редактора. Увійдіть під основним email власника блогу.',
      tabArticles: 'Б’юті-огляди',
      tabProducts: 'Товари та кліки',
      tabDupes: 'Люкс vs Бюджет',
      tabVideos: 'Відео-огляди',
      tabAnalytics: 'Аналітика',
      tabEarnings: 'Доходи та замовлення',
      tabUtmPromos: 'UTM та промокоди',
      tabSettings: 'Налаштування і бекап',
      importDemoBtn: 'Завантажити демо-контент у Firebase',
      importDemoDone: 'Демо-статті та товари збережено у Firebase!',
      importDemoHint: 'База Firebase ще порожня — натисніть, щоб перенести 3 демо-огляди та 8 товарів у Firestore для редагування.',
      newArticle: 'Новий огляд',
      editArticle: 'Редагувати огляд',
      newProduct: 'Новий товар',
      editProduct: 'Редагувати товар',
      save: 'Зберегти',
      saving: 'Збереження...',
      cancel: 'Скасувати',
      delete: 'Видалити',
      confirmDelete: 'Ви дійсно хочете видалити цей запис?',
      clicksLabel: 'Кліків «Де купити»',
      totalClicks: 'Усього переходів',
      totalArticles: 'Опубліковано оглядів',
      totalProducts: 'Товарів у каталозі',
      photoUrlTab: 'Посилання URL',
      photoGalleryTab: 'Студійна галерея',
      photoUploadTab: 'Завантажити фото',
      uploadDropHint: 'Оберіть зображення з комп’ютера або телефону (автоматичне оптимізоване стиснення)',
      uploadSuccess: 'Фото завантажено та оптимізовано',
      linkedProductsLabel: 'Прив’язати товари до цієї статті (автоматично покажуться в кінці огляду)',
      settingsSaved: 'Налаштування соцмереж збережено!',
      fields: {
        title: 'Заголовок',
        excerpt: 'Короткий анонс',
        content: 'Повний текст статті (абзаци розділяйте порожнім рядком)',
        pros: 'Плюси (кожен з нового рядка)',
        cons: 'Мінуси / нюанси (кожен з нового рядка)',
        editorTip: 'Порада редакторки',
        category: 'Категорія',
        readTime: 'Час читання (хв)',
        publishedDate: 'Дата публікації',
        coverImage: 'Обкладинка / Фото',
        featured: 'Головний матеріал випуску',
        productName: 'Назва засобу',
        brand: 'Бренд',
        shortDesc: 'Короткий опис на картці',
        fullDesc: 'Повний опис вражень',
        ingredients: 'Склад / ключові активи',
        skinHairType: 'Тип шкіри / волосся',
        priceUAH: 'Ціна (грн / UAH)',
        pricePLN: 'Ціна (zł / PLN)',
        badge: 'Бейдж редакції',
        storeName: 'Магазин (Makeup, Notino, iHerb...)',
        affiliateUrl: 'Партнерське посилання (affiliateUrl)',
        instagramUrl: 'Посилання на Instagram',
        tiktokUrl: 'Посилання на TikTok',
        telegramUrl: 'Посилання на Telegram',
        editorName: 'Назва блогу / авторки',
        luxeBrand: 'Бренд люксу (напр. La Mer)',
        luxeName: 'Назва люксового засобу',
        luxePriceUAH: 'Ціна люксу (грн / UAH)',
        luxePricePLN: 'Ціна люксу (zł / PLN)',
        budgetProduct: 'Бюджетний аналог із каталогу',
        sharedActives: 'Спільні ключові активи (через кому)',
        verdict: 'Короткий вердикт порівняння',
        similarityPct: 'Схожість ефекту (50–100%)',
        videoPlatform: 'Платформа відео',
        videoUrl: 'Посилання на відео (Instagram / TikTok / YouTube)',
        videoDuration: 'Тривалість (напр. 0:38)',
        videoCaption: 'Короткий опис відео',
        linkedProduct: 'Прив’язаний товар із каталогу',
        noLinkedProduct: 'Без прив’язки до товару',
      },
      newDupe: 'Нове порівняння',
      editDupe: 'Редагувати порівняння',
      newVideo: 'Додати відео',
      editVideo: 'Редагувати відео',
      analytics: {
        title: 'Аналітика по магазинах і статтях',
        subtitle: 'Які партнери, б’юті-огляди та категорії приносять найбільше переходів у магазини.',
        exportCsv: 'Експорт CSV (Excel)',
        activeStores: 'Активних магазинів',
        topStore: 'Лідер серед магазинів',
        topArticle: 'Найкраща стаття',
        avgClicksPerProduct: 'Середньо кліків / товар',
        storesTitle: 'Ефективність по магазинах-партнерах',
        storesSubtitle: 'Розподіл переходів за партнерськими посиланнями між ритейлерами.',
        articlesTitle: 'Рейтинг статей за переходами',
        articlesSubtitle: 'Сумарні кліки по товарах, прив’язаних до кожного огляду.',
        categoriesTitle: 'Кліки за категоріями',
        topProductsTitle: 'Топ-5 найпопулярніших засобів',
        productsCount: (n) => `${n} товарів`,
        linkedCount: (n) => `${n} засобів у статті`,
        clicksUnit: 'кліків',
        shareLabel: 'частка',
        topProductInArticle: 'Хіт статті',
        noData: 'Поки немає даних для аналітики.',
      },
      autoTranslateBtn: 'Автопереклад на UA · PL · RU',
      autoTranslating: 'Перекладаємо...',
      autoTranslateDone: 'Готово! Усі поля перекладено на українську, польську та російську.',
      autoTranslateHint: 'Заповніть текст однією мовою та натисніть «Автопереклад», щоб автоматично заповнити інші 2 мови.',
      multiPhotoLabel: 'Галерея фото товару (до 3 фото)',
      multiPhotoHint: 'Перше фото — головна обкладинка на картці. Додайте ще до 2 фото (текстура, свотч, упаковка).',
      makeMainPhoto: 'Зробити головним',
      mainPhotoBadge: 'Головне',
      photoSlot: (n) => `Фото ${n}`,
      photosCountBadge: (n) => `${n} фото`,
      earnings: {
        title: 'Партнерські замовлення та дохід',
        subtitle: 'Контролюйте підтверджені замовлення, комісії та виплати з Makeup, Notino, iHerb та інших партнерів.',
        howItWorksHint: 'Оскільки оплата відбувається на сайті магазину-партнера, цей розділ автоматично рахує прогноз доходу за кліками й дозволяє вести точний облік замовлень і виплат із партнерських кабінетів.',
        kpiConfirmed: 'Підтверджений дохід',
        kpiPending: 'Очікує підтвердження',
        kpiPaid: 'Вже виплачено',
        kpiForecast: 'Прогноз із поточних кліків',
        forecastHint: (clicks, conv, comm) => `${clicks} кліків · ~${conv}% конверсія · ${comm}% комісія`,
        addOrderBtn: 'Додати замовлення / виплату',
        editOrderTitle: 'Редагувати запис про замовлення',
        newOrderTitle: 'Нове партнерське замовлення',
        exportOrdersCsv: 'Експорт замовлень (CSV)',
        statusPending: 'Очікує',
        statusConfirmed: 'Підтверджено',
        statusPaid: 'Виплачено',
        fieldDate: 'Дата замовлення',
        fieldStore: 'Магазин-партнер',
        fieldProduct: 'Товар із каталогу (необов’язково)',
        fieldCustomTitle: 'Опис замовлення / товари',
        fieldOrderUAH: 'Сума замовлення (грн)',
        fieldOrderPLN: 'Сума замовлення (zł)',
        fieldCommission: 'Комісія партнера (%)',
        fieldStatus: 'Статус виплати',
        fieldNote: 'Нотатка (з якої статті, номер звіту)',
        calculatedPayout: 'Ваша комісія',
        storeTotalsTitle: 'Дохід по магазинах',
        ordersListTitle: 'Журнал партнерських замовлень',
        emptyOrders: 'Поки немає доданих замовлень — натисніть «Додати замовлення», щоб почати облік.',
      },
      controls: {
        storefrontTitle: 'Керування блоками вітрини',
        storefrontSubtitle: 'Вмикайте або тимчасово приховуйте розділи на головній сторінці сайту в 1 клік.',
        toggleQuiz: 'Міні-тест «Підбір догляду за 30 секунд»',
        toggleRoutine: 'Блок «Ранкова та вечірня рутина»',
        toggleDupes: 'Рубрика «Люкс vs Бюджет» (Аналоги)',
        toggleVideos: 'Блок «Відео-свотчі та короткі огляди»',
        toggleWinterTheme: 'Новорічний декор (сніжок на літерах і снігопад)',
        forecastTitle: 'Параметри прогнозу партнерського доходу',
        defaultCommissionLabel: 'Середня комісія магазинів (%)',
        estimatedConversionLabel: 'Орієнтовна конверсія з кліку (%)',
        backupTitle: 'Повний перенос бази на інший акаунт (Бекап / Імпорт)',
        backupSubtitle: 'Завантажте файл із усіма статтями, товарами, фото, аналогами, відео, замовленнями та налаштуваннями (включно з демо-версією), щоб у 1 клік перенести все на інший Firebase або акаунт.',
        exportJsonBtn: 'Завантажити повну базу (.json)',
        importJsonBtn: 'Імпортувати базу з файлу (.json)',
        restoreDemoBtn: 'Завантажити демо-контент у Firebase',
        backupExportedMsg: 'Повний бекап бази завантажено на ваш пристрій!',
        backupImportedMsg: (a, p, d, v, o) =>
          `Базу успішно імпортовано! Статей: ${a}, товарів: ${p}, аналогів: ${d}, відео: ${v}, замовлень: ${o}.`,
      },
      utmPromos: {
        title: 'UTM-мітки, канали та промокоди',
        subtitle:
          'Генеруйте унікальні посилання для TikTok, Instagram і Telegram та відстежуйте, який канал приносить більше кліків і замовлень.',
        channelStatsTitle: 'Ефективність каналів трафіку',
        channelVisits: 'Переходи',
        channelClicks: 'Кліки в магазин',
        channelOrders: 'Замовлення',
        channelRevenue: 'Дохід',
        channels: {
          tiktok: 'TikTok',
          instagram: 'Instagram',
          telegram: 'Telegram',
          youtube: 'YouTube',
          direct: 'Прямий / Пошук',
          other: 'Інше',
          all: 'Усі канали',
        },
        utmSectionTitle: 'Конструктор і трекер UTM-посилань',
        newUtmBtn: 'Створити UTM-посилання',
        editUtmTitle: 'Редагувати UTM-посилання',
        newUtmTitle: 'Нове UTM-посилання для соцмереж',
        utmLabel: 'Назва кампанії / відео',
        utmSource: 'Канал (utm_source)',
        utmMedium: 'Формат (utm_medium)',
        utmSlug: 'Код кампанії (utm_campaign)',
        utmTarget: 'Куди веде посилання',
        utmLinkedPromo: 'Прив’язаний промокод',
        utmNoPromo: 'Без промокоду',
        utmPreviewUrl: 'Готове посилання для вставки у біо / пост / сторіз',
        copyLinkBtn: 'Копіювати посилання',
        copiedMsg: 'Скопійовано!',
        targets: {
          home: 'Головна сторінка',
          reviews: 'Свіжі огляди',
          catalog: 'Каталог засобів',
          quiz: 'Тест за 30 секунд',
          dupes: 'Люкс vs Бюджет',
          videos: 'Відео-свотчі',
        },
        promoSectionTitle: 'Облік промокодів партнерів',
        newPromoBtn: 'Додати промокод',
        editPromoTitle: 'Редагувати промокод',
        newPromoTitle: 'Новий промокод магазину',
        promoCodeField: 'Промокод',
        promoStoreField: 'Магазин',
        promoDiscountField: 'Знижка / бонус',
        promoChannelField: 'Основний канал',
        promoExpiresField: 'Діє до (необов’язково)',
        promoActiveField: 'Показувати читачкам у картках товарів цього магазину',
        promoNoteField: 'Коментар (умови акції)',
        promoCopies: 'Копіювань',
        promoOrders: 'Замовлень',
        promoActiveBadge: 'Активний',
        promoPausedBadge: 'Вимкнено',
        promoExpiredBadge: 'Прострочений',
        noUtmYet: 'Ще немає створених UTM-посилань.',
        noPromoYet: 'Ще немає доданих промокодів.',
        fieldChannelOrder: 'Канал (звідки замовлення)',
        fieldUtmOrder: 'UTM-кампанія (необов’язково)',
        fieldPromoOrder: 'Промокод (необов’язково)',
      },
    },
    categories: {
      face: 'Обличчя',
      body: 'Тіло',
      hair: 'Волосся',
    },
  },

  pl: {
    brandName: 'СЯЙВО ДОГЛЯДУ',
    nav: {
      reviews: 'Recenzje',
      face: 'Twarz',
      body: 'Ciało',
      hair: 'Włosy',
      about: 'O projekcie',
      searchPlaceholder: 'Szukaj recenzji, marek, składników...',
      searchOpen: 'Szukaj',
      admin: 'Redakcja',
      bag: 'Moja kosmetyczka',
    },
    dupes: {
      eyebrow: 'Mądre oszczędzanie redakcji',
      title: 'Luksus vs Budżet: sprawdzone zamienniki',
      subtitle:
        'Porównujemy kultowe kosmetyki luksusowe z przystępnymi perełkami z naszego katalogu pod kątem składników aktywnych i realnego efektu.',
      luxeTag: 'Kultowy luksus',
      budgetTag: 'Sprawdzony zamiennik',
      savingsBadge: (pct) => `Oszczędność ${pct}%`,
      similarityLabel: 'Zgodność efektu',
      sharedActivesLabel: 'Wspólne składniki aktywne',
      verdictLabel: 'Werdykt redakcji',
      openDupeBtn: 'Karta zamiennika',
    },
    videos: {
      eyebrow: 'Wideo-swatche i krótkie recenzje',
      title: 'Zobacz konsystencje na żywo',
      subtitle:
        'Krótkie pionowe wideo z Instagram Reels i TikToka: swatche w świetle dziennym, testy SPF i blask włosów bez filtrów.',
      watchBtn: 'Obejrzyj wideo',
      watchOn: (platform) => `Otwórz w ${platform}`,
      linkedProductLabel: 'Kosmetyk z tego wideo',
      openProductBtn: 'Zobacz produkt',
      closeModal: 'Zamknij',
      platformLabels: {
        instagram: 'Instagram Reels',
        tiktok: 'TikTok',
        youtube: 'YouTube Shorts',
      },
      externalHint: 'Pełne wideo otworzy się w aplikacji lub w nowej karcie.',
    },
    hero: {
      issueLine: 'Autorski magazyn beauty · Wydanie nr 14',
      headline: 'Szczere recenzje beauty i przewodnik po sprawdzonej pielęgnacji',
      subheadline:
        'Dogłębna analiza składów, wielotygodniowe testy na żywo i autorskie selekcje kosmetyków do twarzy, ciała i włosów bez reklamowego szumu.',
      ctaPrimary: 'Czytaj najnowsze recenzje',
      ctaSecondary: 'Dobierz pielęgnację w 30 sek',
      captionTitle: 'Testy formuł w codziennej rutynie',
      captionMeta: '30 dni obserwacji · Składy bez mitów',
      scrollHint: 'Przewiń do wydania',
    },
    sections: {
      freshReviewsEyebrow: 'Tematy bieżącego numeru',
      freshReviewsTitle: 'Najnowsze recenzje beauty',
      freshReviewsSubtitle:
        'Każdy artykuł to dziennik realnego testowania: konsystencje, szczere plusy i minusy, wskazówki łączenia składników oraz polecane produkty na końcu.',
      catalogEyebrow: 'Sprawdzona kosmetyczka',
      catalogTitle: 'Katalog produktów z recenzji',
      catalogSubtitle:
        'Najedź kursorem na kartę (lub stuknij na telefonie), aby płynnie się obróciła z pełnym składem i opinią.',
      aboutEyebrow: 'Filozofia redakcji',
      aboutTitle: 'Najpierw uczciwa recenzja, dopiero potem rekomendacja',
      aboutLead:
        'СЯЙВО ДОГЛЯДУ to niezależny magazyn online o świadomej pielęgnacji. Każdy kosmetyk testujemy minimum 3–4 tygodnie przed publikacją.',
      aboutBody:
        'Zamiast pustych obietnic oceniamy stężenia składników aktywnych, komfort na wrażliwej skórze oraz realny stosunek jakości do ceny.',
      aboutPrinciples: [
        {
          title: '01. Przejrzysta analiza INCI',
          text: 'Skupiamy się na ceramidach, peptydach, łagodnych kwasach i nowoczesnych filtrach UV.',
        },
        {
          title: '02. Szczere plusy i minusy',
          text: 'Nawet ulubieńcy mają swoje niuanse — zawsze otwarcie piszemy o konsystencji czy zapachu.',
        },
        {
          title: '03. Zaufane drogerie',
          text: 'Wszystkie linki prowadzą do sprawdzonych sklepów (Makeup, Notino, iHerb) z gwarancją oryginalności.',
        },
      ],
      socialEyebrow: 'Krótkie formy na co dzień',
      socialTitle: 'Jeszcze więcej krótkich recenzji w moich mediach społecznościowych',
      socialSubtitle:
        'Swatche konsystencji w makro, denka miesiąca, testy SPF i szybkie odpowiedzi na pytania o pielęgnację.',
    },
    quiz: {
      eyebrow: 'Dobór indywidualny',
      title: 'Dobierz pielęgnację w 30 sekund',
      subtitle: 'Odpowiedz na 3 krótkie pytania i otrzymaj gotowy zestaw sprawdzonych kosmetyków oraz dopasowaną recenzję.',
      stepOf: (cur, total) => `Krok ${cur} z ${total}`,
      step1Q: 'Dla jakiej strefy szukasz teraz pielęgnacji?',
      step2Q: 'Jaki jest Twój główny cel?',
      step3Q: 'Jaką konsystencję lubisz najbardziej?',
      zoneOptions: [
        { id: 'face', label: 'Skóra twarzy i ust', hint: 'Nawilżenie, bariera, SPF i łagodne mycie' },
        { id: 'body', label: 'Skóra ciała', hint: 'Odżywienie po prysznicu i aksamitna miękkość' },
        { id: 'hair', label: 'Włosy', hint: 'Lustrzany blask, gładkość i ochrona końcówek' },
      ],
      goalOptions: [
        { id: 'hydration', label: 'Suchość i ściągnięcie', hint: 'Głębokie nawodnienie i koniec z łuszczeniem' },
        { id: 'barrier', label: 'Kojenie i bariera', hint: 'Skóra wrażliwa, mróz lub po kwasach' },
        { id: 'glow', label: 'Blask, gładkość i SPF', hint: 'Zdrowy koloryt i codzienna ochrona UV' },
      ],
      textureOptions: [
        { id: 'light', label: 'Lekka mgiełka / żel', hint: 'Esencje, lekkie żele i fluidy' },
        { id: 'rich', label: 'Aksamitne odżywienie', hint: 'Kremy z ceramidami, olejki i maski nocne' },
        { id: 'sos', label: 'Szybki efekt SOS', hint: 'Skoncentrowana regeneracja w 1–2 noce' },
      ],
      backBtn: 'Wstecz',
      restartBtn: 'Powtórz test',
      resultTitle: 'Twoja spersonalizowana selekcja',
      resultSubtitle: 'Te kosmetyki najlepiej współgrają z Twoimi potrzebami:',
      recommendedArticleLabel: 'Polecana recenzja do tego zestawu',
    },
    routine: {
      eyebrow: 'Schemat pielęgnacji redakcji',
      title: 'Poranna i wieczorna rutyna',
      subtitle: 'Jak krok po kroku łączyć polecane kosmetyki, by składniki aktywne wzajemnie się wspierały.',
      morningTab: 'Rano · Ochrona i blask',
      eveningTab: 'Wieczór · Odbudowa bariery',
      morningLead: 'Delikatne oczyszczanie, nawilżająca esencja i lekki filtr SPF50+ pod makijaż.',
      eveningLead: 'Kojenie, ceramidy i bogate lipidy regenerujące skórę, usta i włosy przez całą noc.',
      viewProductBtn: 'Zobacz produkt',
      morningSteps: [
        {
          stepNumber: '01',
          title: 'Łagodne mycie (pH 5.5)',
          desc: 'Oczyszcza cerę po nocy bez naruszania bariery hydrolipidowej.',
          productId: 'cosrx-low-ph-cleanser',
        },
        {
          stepNumber: '02',
          title: 'Esencja na lekko wilgotną skórę',
          desc: '96% śluzu ślimaka natychmiast wygładza i daje efekt „glass skin”.',
          productId: 'cosrx-snail-96',
        },
        {
          stepNumber: '03',
          title: 'Ultralekki krem SPF 50+ PA++++',
          desc: 'Ekstrakt z ryżu i probiotyki zastępują krem dzienny i świetnie trzymają makijaż.',
          productId: 'boj-relief-sun-spf50',
        },
        {
          stepNumber: '04',
          title: 'Jedwabisty finisz na końcówki włosów',
          desc: 'Dwie krople olejku kameliowego chronią pasma i nadają lustrzany blask.',
          productId: 'botanical-silk-hair-oil',
        },
      ],
      eveningSteps: [
        {
          stepNumber: '01',
          title: 'Kojący booster po demakijażu',
          desc: 'Wycisza zaczerwienienia po wietrze, mrozie i aktywnych składnikach.',
          productId: 'cosrx-snail-96',
        },
        {
          stepNumber: '02',
          title: 'Balsam barierowy z 5% pantenolu',
          desc: 'Domyka nawilżenie i przywraca komfort już w jedną noc.',
          productId: 'lrp-cicaplast-b5',
        },
        {
          stepNumber: '03',
          title: 'Nocna maska-welon do ust',
          desc: 'Masło shea i kompleks jagodowy wygładzają usta do rana.',
          productId: 'laneige-lip-mask',
        },
        {
          stepNumber: '04',
          title: 'Ceramidy do ciała w 3 minuty po prysznicu',
          desc: 'Nakładaj na lekko wilgotną skórę dla miękkości na 48 godzin.',
          productId: 'cerave-moisturising-cream',
        },
      ],
    },
    bag: {
      title: 'Moja kosmetyczka',
      subtitle: 'Zapisane produkty czekają tutaj — porównaj orientacyjny koszt i przejdź do drogerii w dowolnej chwili.',
      emptyTitle: 'Kosmetyczka jest jeszcze pusta',
      emptyDesc: 'Kliknij serduszko na dowolnej karcie produktu, aby dodać go do swojej listy.',
      browseCatalog: 'Przejdź do katalogu',
      totalEstimate: 'Orientacyjna suma listy',
      remove: 'Usuń',
      saveTooltip: 'Dodaj do „Mojej kosmetyczki”',
      savedTooltip: 'W „Mojej kosmetyczce”',
    },
    filters: {
      all: 'Wszystkie',
      face: 'Pielęgnacja twarzy',
      body: 'Pielęgnacja ciała',
      hair: 'Pielęgnacja włosów',
      sortNewest: 'Wybór redakcji',
      sortPopular: 'Najpopularniejsze',
      resultsCount: (n) => `${n} produktów w zestawieniu`,
      emptySearch: 'Nie znaleziono wyników dla tego zapytania. Zmień filtr lub słowo kluczowe.',
      resetFilters: 'Resetuj filtry',
      showMore: (remaining) => `Pokaż więcej (${remaining})`,
      showLess: 'Zwiń',
      showingOf: (shown, total) => `Wyświetlono ${shown} z ${total}`,
    },
    article: {
      readMin: (n) => `${n} min czytania`,
      readArticle: 'Czytaj recenzję',
      backToJournal: 'Wróć do magazynu',
      prosTitle: 'Co się sprawdziło',
      consTitle: 'Niuanse i minusy',
      editorTipTitle: 'Wskazówka redaktorki',
      mentionedProductsTitle: 'Kosmetyki opisane w tej recenzji',
      mentionedProductsSubtitle:
        'Wszystkie testowane formuły wraz ze szczegółowym opisem i linkami do zaufanych sklepów.',
      editorialNote: 'Autorska recenzja · СЯЙВО ДОГЛЯДУ',
      usefulBtn: 'Pomocne',
      savedArticle: 'Zapisano',
      saveArticle: 'Zakładka',
    },
    product: {
      detailsBtn: 'Szczegóły',
      buyAt: (store) => `Zobacz na ${store}`,
      promoCodeLabel: 'Kod rabatowy sklepu',
      promoCopyBtn: 'Kopiuj',
      promoCopiedBtn: 'Skopiowano!',
      whereToBuy: 'Gdzie kupić',
      approxPrice: 'Orientacyjna cena',
      skinHairTypeLabel: 'Typ skóry / włosów',
      ingredientsLabel: 'Kluczowe składniki i INCI',
      fullDescriptionLabel: 'Opinia redakcji',
      affiliateHint: 'Link prowadzi do oficjalnego sklepu partnerskiego i otwiera się w nowej karcie.',
      close: 'Zamknij',
      flipToDetails: 'Opis i skład',
      flipBack: 'Do zdjęcia',
      openFullView: 'Pełna karta',
      badges: {
        '': '',
        editor_choice: 'Wybór redakcji',
        hit: 'Hit',
        tested: 'Sprawdzone',
      },
    },
    social: {
      instagramDesc: 'Estetyczne zestawienia, swatche konsystencji i codzienna rutyna w Stories.',
      tiktokDesc: 'Krótkie wideo-recenzje w 60 sekund, testy SPF i pierwsze wrażenia.',
      telegramDesc: 'Rozbiory składów, kody rabatowe partnerów i rozmowy o pielęgnacji.',
      followBtn: 'Przejdź',
    },
    footer: {
      navigation: 'Działy magazynu',
      followUs: 'Media społecznościowe',
      transparencyTitle: 'Przejrzystość redakcyjna',
      disclaimer:
        'СЯЙВО ДОГЛЯДУ to niezależny, autorski blog beauty z recenzjami kosmetyków. Część linków w artykułach i katalogu to linki afiliacyjne — jeśli dokonasz zakupu po kliknięciu, redakcja może otrzymać niewielką prowizję bez dodatkowych kosztów dla Ciebie. Zakup, płatność i dostawa realizowane są bezpośrednio w oficjalnych sklepach partnerskich.',
      rights: '© 2026 СЯЙВО ДОГЛЯДУ. Autorskie recenzje beauty.',
      adminLink: 'Panel redakcji',
    },
    admin: {
      title: 'Panel administracyjny redakcji',
      subtitle: 'Zarządzanie artykułami, katalogiem produktów, linkami afiliacyjnymi i licznikiem kliknięć.',
      backToSite: 'Wróć na stronę',
      signInTitle: 'Logowanie do redakcji СЯЙВО ДОГЛЯДУ',
      signInDesc: 'Zaloguj się kontem Google administratora, aby dodawać recenzje, zdjęcia i sprawdzać statystyki.',
      signInGoogle: 'Zaloguj przez Google',
      signOut: 'Wyloguj',
      accessDeniedTitle: 'Brak dostępu',
      accessDeniedDesc: 'To konto Google nie ma uprawnień redaktora. Zaloguj się na główny adres e-mail właściciela.',
      tabArticles: 'Recenzje',
      tabProducts: 'Produkty i kliknięcia',
      tabDupes: 'Luksus vs Budżet',
      tabVideos: 'Wideo-recenzje',
      tabAnalytics: 'Analityka',
      tabEarnings: 'Zarobki i zamówienia',
      tabUtmPromos: 'UTM i kody rabatowe',
      tabSettings: 'Ustawienia i kopia',
      importDemoBtn: 'Załaduj treści demo do Firebase',
      importDemoDone: 'Artykuły i produkty demo zostały zapisane w Firebase!',
      importDemoHint: 'Baza Firebase jest pusta — kliknij, aby przenieść 3 recenzje i 8 produktów do Firestore.',
      newArticle: 'Nowa recenzja',
      editArticle: 'Edytuj recenzję',
      newProduct: 'Nowy produkt',
      editProduct: 'Edytuj produkt',
      save: 'Zapisz',
      saving: 'Zapisywanie...',
      cancel: 'Anuluj',
      delete: 'Usuń',
      confirmDelete: 'Czy na pewno chcesz usunąć ten wpis?',
      clicksLabel: 'Kliknięcia „Gdzie kupić”',
      totalClicks: 'Łącznie przejść',
      totalArticles: 'Opublikowane recenzje',
      totalProducts: 'Produkty w katalogu',
      photoUrlTab: 'Adres URL zdjęcia',
      photoGalleryTab: 'Galeria studyjna',
      photoUploadTab: 'Wgraj zdjęcie',
      uploadDropHint: 'Wybierz zdjęcie z urządzenia (automatyczna optymalizacja rozmiaru)',
      uploadSuccess: 'Zdjęcie zostało wgrane i zoptymalizowane',
      linkedProductsLabel: 'Powiąż produkty z tym artykułem (wyświetlą się automatycznie pod recenzją)',
      settingsSaved: 'Linki do mediów społecznościowych zapisane!',
      fields: {
        title: 'Tytuł',
        excerpt: 'Krótka zapowiedź',
        content: 'Pełna treść artykułu (akapity oddzielaj pustą linią)',
        pros: 'Plusy (każdy w nowej linii)',
        cons: 'Minusy / niuanse (każdy w nowej linii)',
        editorTip: 'Wskazówka redaktorki',
        category: 'Kategoria',
        readTime: 'Czas czytania (min)',
        publishedDate: 'Data publikacji',
        coverImage: 'Okładka / Zdjęcie',
        featured: 'Artykuł główny wydania',
        productName: 'Nazwa produktu',
        brand: 'Marka',
        shortDesc: 'Krótki opis na karcie',
        fullDesc: 'Pełna opinia redakcji',
        ingredients: 'Skład / kluczowe składniki',
        skinHairType: 'Typ skóry / włosów',
        priceUAH: 'Cena (UAH)',
        pricePLN: 'Cena (PLN)',
        badge: 'Oznaczenie redakcji',
        storeName: 'Sklep (Makeup, Notino, iHerb...)',
        affiliateUrl: 'Link partnerski (affiliateUrl)',
        instagramUrl: 'Link do Instagrama',
        tiktokUrl: 'Link do TikToka',
        telegramUrl: 'Link do Telegrama',
        editorName: 'Nazwa bloga / redakcji',
        luxeBrand: 'Marka luksusowa (np. La Mer)',
        luxeName: 'Nazwa kosmetyku luksusowego',
        luxePriceUAH: 'Cena luksusu (UAH)',
        luxePricePLN: 'Cena luksusu (PLN)',
        budgetProduct: 'Budżetowy zamiennik z katalogu',
        sharedActives: 'Wspólne składniki aktywne',
        verdict: 'Krótki werdykt redakcji',
        similarityPct: 'Zgodność efektu (50–100%)',
        videoPlatform: 'Platforma wideo',
        videoUrl: 'Link do wideo (Instagram / TikTok / YouTube)',
        videoDuration: 'Czas trwania (np. 0:38)',
        videoCaption: 'Krótki opis wideo',
        linkedProduct: 'Powiązany produkt z katalogu',
        noLinkedProduct: 'Bez powiązanego produktu',
      },
      newDupe: 'Nowe porównanie',
      editDupe: 'Edytuj porównanie',
      newVideo: 'Dodaj wideo',
      editVideo: 'Edytuj wideo',
      analytics: {
        title: 'Analityka sklepów i artykułów',
        subtitle: 'Które drogerie partnerskie, recenzje i kategorie generują najwięcej przejść.',
        exportCsv: 'Eksport CSV (Excel)',
        activeStores: 'Aktywne sklepy',
        topStore: 'Lider sklepów',
        topArticle: 'Najlepszy artykuł',
        avgClicksPerProduct: 'Śr. kliknięć / produkt',
        storesTitle: 'Skuteczność sklepów partnerskich',
        storesSubtitle: 'Podział kliknięć linków afiliacyjnych między drogeriami.',
        articlesTitle: 'Ranking artykułów wg kliknięć',
        articlesSubtitle: 'Łączna liczba przejść z produktów przypisanych do danej recenzji.',
        categoriesTitle: 'Kliknięcia wg kategorii',
        topProductsTitle: 'Top 5 najczęściej klikanych produktów',
        productsCount: (n) => `${n} produktów`,
        linkedCount: (n) => `${n} produktów w artykule`,
        clicksUnit: 'kliknięć',
        shareLabel: 'udział',
        topProductInArticle: 'Hit artykułu',
        noData: 'Brak danych do wyświetlenia.',
      },
      autoTranslateBtn: 'Auto-tłumaczenie UA · PL · RU',
      autoTranslating: 'Tłumaczenie...',
      autoTranslateDone: 'Gotowe! Wszystkie pola zostały przetłumaczone na UA, PL i RU.',
      autoTranslateHint: 'Wpisz tekst w jednym języku i kliknij „Auto-tłumaczenie”, aby automatycznie uzupełnić pozostałe 2 języki.',
      multiPhotoLabel: 'Galeria zdjęć produktu (do 3 zdjęć)',
      multiPhotoHint: 'Pierwsze zdjęcie jest okładką na karcie. Dodaj do 2 dodatkowych ujęć (konsystencja, swatch, opakowanie).',
      makeMainPhoto: 'Ustaw jako główne',
      mainPhotoBadge: 'Główne',
      photoSlot: (n) => `Zdjęcie ${n}`,
      photosCountBadge: (n) => `${n} zdj.`,
      earnings: {
        title: 'Zamówienia afiliacyjne i zarobki',
        subtitle: 'Kontroluj potwierdzone zamówienia, prowizje i wypłaty z Makeup, Notino, iHerb oraz innych partnerów.',
        howItWorksHint: 'Ponieważ zakup odbywa się w sklepie partnera, ta zakładka automatycznie prognozuje zarobek z kliknięć i pozwala prowadzić dokładny rejestr zamówień oraz wypłat.',
        kpiConfirmed: 'Potwierdzony dochód',
        kpiPending: 'Oczekuje na potwierdzenie',
        kpiPaid: 'Już wypłacono',
        kpiForecast: 'Prognoza z kliknięć',
        forecastHint: (clicks, conv, comm) => `${clicks} kliknięć · ~${conv}% konwersja · ${comm}% prowizja`,
        addOrderBtn: 'Dodaj zamówienie / wypłatę',
        editOrderTitle: 'Edytuj wpis zamówienia',
        newOrderTitle: 'Nowe zamówienie afiliacyjne',
        exportOrdersCsv: 'Eksport zamówień (CSV)',
        statusPending: 'Oczekuje',
        statusConfirmed: 'Potwierdzone',
        statusPaid: 'Wypłacone',
        fieldDate: 'Data zamówienia',
        fieldStore: 'Sklep partnerski',
        fieldProduct: 'Produkt z katalogu (opcjonalnie)',
        fieldCustomTitle: 'Opis zamówienia / produkty',
        fieldOrderUAH: 'Kwota zamówienia (UAH)',
        fieldOrderPLN: 'Kwota zamówienia (PLN)',
        fieldCommission: 'Prowizja partnera (%)',
        fieldStatus: 'Status wypłaty',
        fieldNote: 'Notatka (źródło, numer raportu)',
        calculatedPayout: 'Twoja prowizja',
        storeTotalsTitle: 'Zarobki wg sklepów',
        ordersListTitle: 'Rejestr zamówień partnerskich',
        emptyOrders: 'Brak zapisanych zamówień — kliknij „Dodaj zamówienie”, aby rozpocząć.',
      },
      controls: {
        storefrontTitle: 'Sterowanie sekcjami strony',
        storefrontSubtitle: 'Włączaj lub ukrywaj bloki na stronie głównej jednym kliknięciem.',
        toggleQuiz: 'Mini-test „Dobierz pielęgnację w 30 sekund”',
        toggleRoutine: 'Sekcja „Poranna i wieczorna rutyna”',
        toggleDupes: 'Rubryka „Luksus vs Budżet” (Zamienniki)',
        toggleVideos: 'Sekcja „Wideo-swatche i krótkie recenzje”',
        toggleWinterTheme: 'Motyw świąteczny (śnieg na literach i płatki śniegu)',
        forecastTitle: 'Parametry prognozy zarobków afiliacyjnych',
        defaultCommissionLabel: 'Średnia prowizja sklepów (%)',
        estimatedConversionLabel: 'Szacowana konwersja z kliknięcia (%)',
        backupTitle: 'Pełny transfer bazy na inne konto (Kopia / Import)',
        backupSubtitle: 'Pobierz plik ze wszystkimi artykułami, produktami, zdjęciami, zamiennikami, wideo, zamówieniami i ustawieniami (łącznie z wersją demo), aby przenieść wszystko 1 kliknięciem.',
        exportJsonBtn: 'Pobierz pełną kopię bazy (.json)',
        importJsonBtn: 'Importuj bazę z pliku (.json)',
        restoreDemoBtn: 'Załaduj treści demo do Firebase',
        backupExportedMsg: 'Pełna kopia bazy danych została pobrana!',
        backupImportedMsg: (a, p, d, v, o) =>
          `Import zakończony! Artykuły: ${a}, produkty: ${p}, zamienniki: ${d}, wideo: ${v}, zamówienia: ${o}.`,
      },
      utmPromos: {
        title: 'Linki UTM, kanały i kody rabatowe',
        subtitle:
          'Twórz unikalne linki dla TikToka, Instagrama i Telegrama oraz sprawdzaj, które źródło przynosi najwięcej kliknięć i zamówień.',
        channelStatsTitle: 'Skuteczność kanałów ruchu',
        channelVisits: 'Wizyty',
        channelClicks: 'Kliknięcia w sklep',
        channelOrders: 'Zamówienia',
        channelRevenue: 'Przychód',
        channels: {
          tiktok: 'TikTok',
          instagram: 'Instagram',
          telegram: 'Telegram',
          youtube: 'YouTube',
          direct: 'Bezpośredni / Google',
          other: 'Inne',
          all: 'Wszystkie kanały',
        },
        utmSectionTitle: 'Kreator i tracker linków UTM',
        newUtmBtn: 'Utwórz link UTM',
        editUtmTitle: 'Edytuj link UTM',
        newUtmTitle: 'Nowy link UTM do social mediów',
        utmLabel: 'Nazwa kampanii / filmu',
        utmSource: 'Kanał (utm_source)',
        utmMedium: 'Format (utm_medium)',
        utmSlug: 'Kod kampanii (utm_campaign)',
        utmTarget: 'Sekcja docelowa',
        utmLinkedPromo: 'Powiązany kod rabatowy',
        utmNoPromo: 'Bez kodu',
        utmPreviewUrl: 'Gotowy link do bio / relacji / posta',
        copyLinkBtn: 'Kopiuj link',
        copiedMsg: 'Skopiowano!',
        targets: {
          home: 'Strona główna',
          reviews: 'Świeże recenzje',
          catalog: 'Katalog kosmetyków',
          quiz: 'Test 30 sekund',
          dupes: 'Luksus vs Budżet',
          videos: 'Wideo-swatche',
        },
        promoSectionTitle: 'Ewidencja kodów rabatowych',
        newPromoBtn: 'Dodaj kod rabatowy',
        editPromoTitle: 'Edytuj kod rabatowy',
        newPromoTitle: 'Nowy kod rabatowy sklepu',
        promoCodeField: 'Kod rabatowy',
        promoStoreField: 'Sklep',
        promoDiscountField: 'Rabat / bonus',
        promoChannelField: 'Główny kanał',
        promoExpiresField: 'Ważny do (opcjonalnie)',
        promoActiveField: 'Pokazuj czytelniczkom w kartach produktów tego sklepu',
        promoNoteField: 'Notatka (warunki promocji)',
        promoCopies: 'Kopiowań',
        promoOrders: 'Zamówień',
        promoActiveBadge: 'Aktywny',
        promoPausedBadge: 'Wyłączony',
        promoExpiredBadge: 'Wygasł',
        noUtmYet: 'Brak zapisanych linków UTM.',
        noPromoYet: 'Brak dodanych kodów rabatowych.',
        fieldChannelOrder: 'Kanał (źródło zamówienia)',
        fieldUtmOrder: 'Kampania UTM (opcjonalnie)',
        fieldPromoOrder: 'Kod rabatowy (opcjonalnie)',
      },
    },
    categories: {
      face: 'Twarz',
      body: 'Ciało',
      hair: 'Włosy',
    },
  },

  ru: {
    brandName: 'СЯЙВО ДОГЛЯДУ',
    nav: {
      reviews: 'Обзоры',
      face: 'Лицо',
      body: 'Тело',
      hair: 'Волосы',
      about: 'О проекте',
      searchPlaceholder: 'Поиск обзоров, брендов, активов...',
      searchOpen: 'Поиск',
      admin: 'Редакция',
      bag: 'Моя косметичка',
    },
    dupes: {
      eyebrow: 'Умная экономия редакции',
      title: 'Люкс vs Бюджет: честные аналоги',
      subtitle:
        'Сравниваем культовые люксовые бестселлеры с проверенными доступными средствами по рабочим активам, текстуре и результату.',
      luxeTag: 'Культовый люкс',
      budgetTag: 'Проверенный аналог',
      savingsBadge: (pct) => `Экономия ${pct}%`,
      similarityLabel: 'Схожесть эффекта',
      sharedActivesLabel: 'Общие рабочие активы',
      verdictLabel: 'Вердикт редакции',
      openDupeBtn: 'Карточка аналога',
    },
    videos: {
      eyebrow: 'Видео-свотчи и короткие обзоры',
      title: 'Смотрите текстуры вживую',
      subtitle:
        'Короткие вертикальные ролики из Instagram Reels и TikTok: свотчи при дневном свете, тест SPF и блеск волос без фильтров.',
      watchBtn: 'Смотреть видео',
      watchOn: (platform) => `Открыть в ${platform}`,
      linkedProductLabel: 'Средство из этого видео',
      openProductBtn: 'О средстве',
      closeModal: 'Закрыть',
      platformLabels: {
        instagram: 'Instagram Reels',
        tiktok: 'TikTok',
        youtube: 'YouTube Shorts',
      },
      externalHint: 'Полное видео откроется в приложении или в новой вкладке.',
    },
    hero: {
      issueLine: 'Авторский бьюти-журнал · Выпуск № 14',
      headline: 'Честные бьюти-обзоры и гид по проверенному уходу',
      subheadline:
        'Глубокий разбор составов, реальный опыт использования неделями и нежные авторские подборки косметики для лица, тела и волос без рекламного шума.',
      ctaPrimary: 'Читать свежие обзоры',
      ctaSecondary: 'Подобрать уход за 30 сек',
      captionTitle: 'Тестирование формул в реальной жизни',
      captionMeta: '30 дней наблюдений · Составы без мифов',
      scrollHint: 'Листайте к выпуску',
    },
    sections: {
      freshReviewsEyebrow: 'Главные материалы выпуска',
      freshReviewsTitle: 'Свежие бьюти-обзоры',
      freshReviewsSubtitle:
        'Каждая статья — это подробный дневник тестирования: текстуры, честные плюсы и минусы, советы по сочетанию активов и подборка средств в конце.',
      catalogEyebrow: 'Проверенная косметичка',
      catalogTitle: 'Каталог средств из обзоров',
      catalogSubtitle:
        'Наведите курсор на карточку (или коснитесь на телефоне), чтобы она плавно перевернулась с описанием и составом.',
      aboutEyebrow: 'Философия редакции',
      aboutTitle: 'Сначала честный разбор, и только потом — рекомендация',
      aboutLead:
        'СЯЙВО ДОГЛЯДУ создан как независимый онлайн-журнал об осознанном уходе. Мы тестируем каждый флакон минимум 3–4 недели до публикации.',
      aboutBody:
        'Вместо громких обещаний мы смотрим на концентрацию рабочих компонентов, комфорт на чувствительной коже и реальное соотношение цены и эффекта.',
      aboutPrinciples: [
        {
          title: '01. Прозрачный разбор составов',
          text: 'Анализируем формулы с акцентом на керамиды, пептиды, мягкие кислоты и современные УФ-фильтры.',
        },
        {
          title: '02. Реальные плюсы и минусы',
          text: 'Даже у фаворитов бывают нюансы текстуры или аромата — мы всегда говорим о них открыто.',
        },
        {
          title: '03. Проверенные магазины',
          text: 'Все ссылки ведут на официальных ритейлеров (Makeup, Notino, iHerb) с гарантией оригинальности.',
        },
      ],
      socialEyebrow: 'Короткий формат каждый день',
      socialTitle: 'Ещё больше коротких обзоров в моих соцсетях',
      socialSubtitle:
        'Свотчи текстур в макро, пустые баночки месяца, распаковки и быстрые ответы на ваши вопросы об уходе.',
    },
    quiz: {
      eyebrow: 'Персональный подбор',
      title: 'Подбор ухода за 30 секунд',
      subtitle: 'Ответьте на 3 коротких вопроса — и получите готовую подборку проверенных средств и нужный обзор.',
      stepOf: (cur, total) => `Шаг ${cur} из ${total}`,
      step1Q: 'Для какой зоны вы сейчас ищете уход?',
      step2Q: 'Какая главная задача на первом месте?',
      step3Q: 'Какая текстура вам ближе всего?',
      zoneOptions: [
        { id: 'face', label: 'Кожа лица и губ', hint: 'Увлажнение, барьер, SPF и мягкое очищение' },
        { id: 'body', label: 'Кожа тела', hint: 'Питание после душа, комфорт и мягкость' },
        { id: 'hair', label: 'Волосы', hint: 'Зеркальный блеск, гладкость и защита кончиков' },
      ],
      goalOptions: [
        { id: 'hydration', label: 'Сухость и стянутость', hint: 'Вернуть влагу и убрать шелушения' },
        { id: 'barrier', label: 'Успокоение и барьер', hint: 'Чувствительность, ветер, холод или после активов' },
        { id: 'glow', label: 'Сияние, блеск и SPF', hint: 'Живой тон, гладкость и ежедневная защита' },
      ],
      textureOptions: [
        { id: 'light', label: 'Лёгкая невесомая вуаль', hint: 'Эссенции, гели, невесомые флюиды' },
        { id: 'rich', label: 'Бархатное питание', hint: 'Керамидные кремы, масла и ночные маски' },
        { id: 'sos', label: 'Быстрый SOS-эффект', hint: 'Интенсивное восстановление за 1–2 вечера' },
      ],
      backBtn: 'Назад',
      restartBtn: 'Пройти ещё раз',
      resultTitle: 'Ваша персональная подборка СЯЙВО ДОГЛЯДУ',
      resultSubtitle: 'Эти средства идеально работают вместе для вашей задачи:',
      recommendedArticleLabel: 'Рекомендованный обзор к этой подборке',
    },
    routine: {
      eyebrow: 'Экспертная схема редакции',
      title: 'Утренняя и вечерняя рутина',
      subtitle: 'Как правильно сочетать средства из обзоров по шагам, чтобы активы усиливали друг друга без перегрузки.',
      morningTab: 'Утро · Защита и сияние',
      eveningTab: 'Вечер · Восстановление барьера',
      morningLead: 'Мягкое умывание, увлажняющая эссенция и невесомый SPF 50+ без белого налёта.',
      eveningLead: 'Успокоение, керамиды и питательные липиды, восстанавливающие кожу, губы и волосы за ночь.',
      viewProductBtn: 'Смотреть средство',
      morningSteps: [
        {
          stepNumber: '01',
          title: 'Деликатное умывание (pH 5.5)',
          desc: 'Мягко очищает кожу после сна, не нарушая защитный барьер.',
          productId: 'cosrx-low-ph-cleanser',
        },
        {
          stepNumber: '02',
          title: 'Эссенция на влажное лицо',
          desc: 'Муцин улитки 96% мгновенно дарит упругость и живое сияние.',
          productId: 'cosrx-snail-96',
        },
        {
          stepNumber: '03',
          title: 'Невесомый крем SPF 50+ PA++++',
          desc: 'Экстракт риса и пробиотики заменяют дневной крем и служат идеальной базой под макияж.',
          productId: 'boj-relief-sun-spf50',
        },
        {
          stepNumber: '04',
          title: 'Шёлковый финиш для кончиков волос',
          desc: 'Две капли масла камелии сглаживают кутикулу и дарят салонный блеск.',
          productId: 'botanical-silk-hair-oil',
        },
      ],
      eveningSteps: [
        {
          stepNumber: '01',
          title: 'Успокаивающий бустер после очищения',
          desc: 'Снимает покраснения после ветра, холода или кислотного ухода.',
          productId: 'cosrx-snail-96',
        },
        {
          stepNumber: '02',
          title: 'Барьерный бальзам с 5% пантенола',
          desc: 'Запечатывает влагу тонким слоем и убирает шелушения за одну ночь.',
          productId: 'lrp-cicaplast-b5',
        },
        {
          stepNumber: '03',
          title: 'Ночная маска-вуаль для губ',
          desc: 'Масло ши и ягодный комплекс делают губы гладкими к утру.',
          productId: 'laneige-lip-mask',
        },
        {
          stepNumber: '04',
          title: 'Керамиды для тела по правилу 3 минут',
          desc: 'Наносите сразу после тёплого душа для бархатистости на 48 часов.',
          productId: 'cerave-moisturising-cream',
        },
      ],
    },
    bag: {
      title: 'Моя косметичка',
      subtitle: 'Сохранённые средства всегда под рукой — удобно оценить бюджет и перейти в магазин в нужный момент.',
      emptyTitle: 'Косметичка пока пуста',
      emptyDesc: 'Нажмите на сердечко на любой карточке средства, чтобы отложить его в свой личный список.',
      browseCatalog: 'Перейти в каталог',
      totalEstimate: 'Ориентировочная сумма списка',
      remove: 'Убрать',
      saveTooltip: 'Добавить в «Мою косметичку»',
      savedTooltip: 'В «Моей косметичке»',
    },
    filters: {
      all: 'Все средства',
      face: 'Уход за лицом',
      body: 'Уход за телом',
      hair: 'Уход за волосами',
      sortNewest: 'Выбор редакции',
      sortPopular: 'Самые популярные',
      resultsCount: (n) => `${n} средств в подборке`,
      emptySearch: 'По вашему запросу ничего не найдено. Попробуйте изменить фильтр или ключевое слово.',
      resetFilters: 'Сбросить фильтры',
      showMore: (remaining) => `Показать ещё (${remaining})`,
      showLess: 'Свернуть',
      showingOf: (shown, total) => `Показано ${shown} из ${total}`,
    },
    article: {
      readMin: (n) => `${n} мин чтения`,
      readArticle: 'Читать обзор',
      backToJournal: 'Вернуться в журнал',
      prosTitle: 'Что понравилось',
      consTitle: 'Нюансы и минусы',
      editorTipTitle: 'Совет редактора',
      mentionedProductsTitle: 'Средства, упомянутые в этом обзоре',
      mentionedProductsSubtitle:
        'Все позиции из тестирования — с подробными описаниями и прямыми ссылками в проверенные магазины.',
      editorialNote: 'Авторский обзор · СЯЙВО ДОГЛЯДУ',
      usefulBtn: 'Полезно',
      savedArticle: 'Сохранено',
      saveArticle: 'В закладки',
    },
    product: {
      detailsBtn: 'Подробнее',
      buyAt: (store) => `Смотреть на ${store}`,
      promoCodeLabel: 'Промокод магазина',
      promoCopyBtn: 'Скопировать',
      promoCopiedBtn: 'Скопировано!',
      whereToBuy: 'Где купить',
      approxPrice: 'Ориентировочная цена',
      skinHairTypeLabel: 'Тип кожи / волос',
      ingredientsLabel: 'Ключевые компоненты и состав',
      fullDescriptionLabel: 'Впечатления редакции',
      affiliateHint:
        'Ссылка ведёт на официальный сайт магазина-партнёра и открывается в новой вкладке.',
      close: 'Закрыть',
      flipToDetails: 'Описание и состав',
      flipBack: 'К фото',
      openFullView: 'Полная карточка',
      badges: {
        '': '',
        editor_choice: 'Выбор редакции',
        hit: 'Хит',
        tested: 'Проверено',
      },
    },
    social: {
      instagramDesc: 'Эстетичные подборки, свотчи текстур и ежедневная рутина в Stories.',
      tiktokDesc: 'Короткие видеообзоры за 60 секунд, тесты SPF и честные первые впечатления.',
      telegramDesc: 'Текстовые разборы составов, скидки партнёров и уютный чат.',
      followBtn: 'Перейти',
    },
    footer: {
      navigation: 'Разделы журнала',
      followUs: 'Социальные сети',
      transparencyTitle: 'Редакционная прозрачность',
      disclaimer:
        'СЯЙВО ДОГЛЯДУ — это независимый авторский бьюти-блог с обзорами косметики. Часть ссылок в статьях и каталоге является партнёрскими: при переходе и оформлении заказа на сайте магазина редакция может получить небольшую комиссию без какой-либо доплаты для вас. Покупка, оплата и доставка происходят исключительно на официальных сайтах магазинов.',
      rights: '© 2026 СЯЙВО ДОГЛЯДУ. Авторские бьюти-обзоры.',
      adminLink: 'Вход для редактора',
    },
    admin: {
      title: 'Редакционная админ-панель',
      subtitle: 'Управление статьями, каталогом косметики, партнёрскими ссылками и счётчиком кликов.',
      backToSite: 'На сайт',
      signInTitle: 'Вход в редакцию СЯЙВО ДОГЛЯДУ',
      signInDesc: 'Авторизуйтесь через Google-аккаунт администратора, чтобы редактировать обзоры, загружать фото и смотреть аналитику.',
      signInGoogle: 'Войти через Google',
      signOut: 'Выйти',
      accessDeniedTitle: 'Доступ ограничен',
      accessDeniedDesc: 'У этого Google-аккаунта нет прав редактора. Войдите под основным email владельца блога.',
      tabArticles: 'Бьюти-обзоры',
      tabProducts: 'Товары и клики',
      tabDupes: 'Люкс vs Бюджет',
      tabVideos: 'Видео-обзоры',
      tabAnalytics: 'Аналитика',
      tabEarnings: 'Доходы и заказы',
      tabUtmPromos: 'UTM и промокоды',
      tabSettings: 'Настройки и бекап',
      importDemoBtn: 'Загрузить демо-контент в Firebase',
      importDemoDone: 'Демо-статьи и товары сохранены в Firebase!',
      importDemoHint: 'База Firebase пока пуста — нажмите, чтобы перенести 3 демо-обзора и 8 товаров в Firestore для редактирования.',
      newArticle: 'Новый обзор',
      editArticle: 'Редактировать обзор',
      newProduct: 'Новый товар',
      editProduct: 'Редактировать товар',
      save: 'Сохранить',
      saving: 'Сохранение...',
      cancel: 'Отмена',
      delete: 'Удалить',
      confirmDelete: 'Вы действительно хотите удалить эту запись?',
      clicksLabel: 'Кликов «Где купить»',
      totalClicks: 'Всего переходов',
      totalArticles: 'Опубликовано обзоров',
      totalProducts: 'Товаров в каталоге',
      photoUrlTab: 'Ссылка URL',
      photoGalleryTab: 'Студийная галерея',
      photoUploadTab: 'Загрузить фото',
      uploadDropHint: 'Выберите фото с компьютера или телефона (автоматическое сжатие без потери чёткости)',
      uploadSuccess: 'Фотография загружена и оптимизирована',
      linkedProductsLabel: 'Привязать товары к статье (автоматически отобразятся в конце обзора)',
      settingsSaved: 'Ссылки на соцсети сохранены!',
      fields: {
        title: 'Заголовок',
        excerpt: 'Краткий анонс',
        content: 'Полный текст статьи (разделяйте абзацы пустой строкой)',
        pros: 'Плюсы (каждый с новой строки)',
        cons: 'Минусы / нюансы (каждый с новой строки)',
        editorTip: 'Совет редактора',
        category: 'Категория',
        readTime: 'Время чтения (мин)',
        publishedDate: 'Дата публикации',
        coverImage: 'Обложка / Фото',
        featured: 'Главный материал выпуска',
        productName: 'Название средства',
        brand: 'Бренд',
        shortDesc: 'Краткое описание на карточке',
        fullDesc: 'Полное описание впечатлений',
        ingredients: 'Состав / ключевые активы',
        skinHairType: 'Тип кожи / волос',
        priceUAH: 'Цена (грн / UAH)',
        pricePLN: 'Цена (zł / PLN)',
        badge: 'Бейдж редакции',
        storeName: 'Магазин (Makeup, Notino, iHerb...)',
        affiliateUrl: 'Партнёрская ссылка (affiliateUrl)',
        instagramUrl: 'Ссылка на Instagram',
        tiktokUrl: 'Ссылка на TikTok',
        telegramUrl: 'Ссылка на Telegram',
        editorName: 'Название блога / автора',
        luxeBrand: 'Бренд люкса (напр. La Mer)',
        luxeName: 'Название люксового средства',
        luxePriceUAH: 'Цена люкса (грн / UAH)',
        luxePricePLN: 'Цена люкса (zł / PLN)',
        budgetProduct: 'Бюджетный аналог из каталога',
        sharedActives: 'Общие ключевые активы (через запятую)',
        verdict: 'Краткий вердикт сравнения',
        similarityPct: 'Схожесть эффекта (50–100%)',
        videoPlatform: 'Платформа видео',
        videoUrl: 'Ссылка на видео (Instagram / TikTok / YouTube)',
        videoDuration: 'Длительность (напр. 0:38)',
        videoCaption: 'Краткое описание видео',
        linkedProduct: 'Привязанный товар из каталога',
        noLinkedProduct: 'Без привязки к товару',
      },
      newDupe: 'Новое сравнение',
      editDupe: 'Редактировать сравнение',
      newVideo: 'Добавить видео',
      editVideo: 'Редактировать видео',
      analytics: {
        title: 'Аналитика по магазинам и статьям',
        subtitle: 'Какие магазины-партнёры, обзоры и категории приносят больше всего переходов.',
        exportCsv: 'Экспорт CSV (Excel)',
        activeStores: 'Активных магазинов',
        topStore: 'Лидер среди магазинов',
        topArticle: 'Лучшая статья',
        avgClicksPerProduct: 'Среднее кликов / товар',
        storesTitle: 'Эффективность по магазинам-партнёрам',
        storesSubtitle: 'Распределение переходов по партнёрским ссылкам между магазинами.',
        articlesTitle: 'Рейтинг статей по переходам',
        articlesSubtitle: 'Суммарные клики по товарам, привязанным к каждому обзору.',
        categoriesTitle: 'Клики по категориям',
        topProductsTitle: 'Топ-5 самых кликабельных средств',
        productsCount: (n) => `${n} товаров`,
        linkedCount: (n) => `${n} средств в статье`,
        clicksUnit: 'кликов',
        shareLabel: 'доля',
        topProductInArticle: 'Хит статьи',
        noData: 'Пока нет данных для аналитики.',
      },
      autoTranslateBtn: 'Автоперевод на UA · PL · RU',
      autoTranslating: 'Переводим...',
      autoTranslateDone: 'Готово! Все поля переведены на украинский, польский и русский языки.',
      autoTranslateHint: 'Напишите текст на одном языке и нажмите «Автоперевод», чтобы автоматически заполнить остальные 2 языка.',
      multiPhotoLabel: 'Галерея фото товара (до 3 фото)',
      multiPhotoHint: 'Первое фото — главная обложка карточки. Добавьте ещё до 2 фото (текстура, свотч, флакон).',
      makeMainPhoto: 'Сделать главным',
      mainPhotoBadge: 'Главное',
      photoSlot: (n) => `Фото ${n}`,
      photosCountBadge: (n) => `${n} фото`,
      earnings: {
        title: 'Партнёрские заказы и заработок',
        subtitle: 'Контролируйте подтверждённые заказы, комиссии и выплаты с Makeup, Notino, iHerb и других партнёров.',
        howItWorksHint: 'Поскольку оформление покупки происходит на сайте магазина-партнёра, этот раздел автоматически рассчитывает прогноз дохода по кликам и позволяет вести точный учёт заказов и выплат из партнёрских кабинетов.',
        kpiConfirmed: 'Подтверждённый доход',
        kpiPending: 'Ожидает подтверждения',
        kpiPaid: 'Уже выплачено',
        kpiForecast: 'Прогноз по текущим кликам',
        forecastHint: (clicks, conv, comm) => `${clicks} кликов · ~${conv}% конверсия · ${comm}% комиссия`,
        addOrderBtn: 'Добавить заказ / выплату',
        editOrderTitle: 'Редактировать запись о заказе',
        newOrderTitle: 'Новый партнёрский заказ',
        exportOrdersCsv: 'Экспорт заказов (CSV)',
        statusPending: 'Ожидает',
        statusConfirmed: 'Подтверждён',
        statusPaid: 'Выплачен',
        fieldDate: 'Дата заказа',
        fieldStore: 'Магазин-партнёр',
        fieldProduct: 'Товар из каталога (необязательно)',
        fieldCustomTitle: 'Описание заказа / товары',
        fieldOrderUAH: 'Сумма заказа (грн)',
        fieldOrderPLN: 'Сумма заказа (zł)',
        fieldCommission: 'Комиссия партнёра (%)',
        fieldStatus: 'Статус выплаты',
        fieldNote: 'Заметка (из какой статьи, номер отчёта)',
        calculatedPayout: 'Ваша комиссия',
        storeTotalsTitle: 'Доход по магазинам',
        ordersListTitle: 'Журнал партнёрских заказов',
        emptyOrders: 'Пока нет добавленных заказов — нажмите «Добавить заказ», чтобы начать учёт.',
      },
      controls: {
        storefrontTitle: 'Управление блоками витрины',
        storefrontSubtitle: 'Включайте или временно скрывайте разделы на главной странице сайта в 1 клик.',
        toggleQuiz: 'Мини-тест «Подбор ухода за 30 секунд»',
        toggleRoutine: 'Блок «Утренняя и вечерняя рутина»',
        toggleDupes: 'Рубрика «Люкс vs Бюджет» (Аналоги)',
        toggleVideos: 'Блок «Видео-свотчи и короткие обзоры»',
        toggleWinterTheme: 'Новогодний декор (снежок на буквах и снегопад)',
        forecastTitle: 'Параметры прогноза партнёрского дохода',
        defaultCommissionLabel: 'Средняя комиссия магазинов (%)',
        estimatedConversionLabel: 'Ориентировочная конверсия из клика (%)',
        backupTitle: 'Полный перенос базы на другой аккаунт (Бекап / Импорт)',
        backupSubtitle: 'Скачайте файл со всеми статьями, товарами, фото, аналогами, видео, заказами и настройками (включая демо-версию), чтобы в 1 клик перенести всё на новый Firebase или другой аккаунт.',
        exportJsonBtn: 'Скачать полную базу (.json)',
        importJsonBtn: 'Импортировать базу из файла (.json)',
        restoreDemoBtn: 'Загрузить демо-контент в Firebase',
        backupExportedMsg: 'Полный бекап базы скачан на ваше устройство!',
        backupImportedMsg: (a, p, d, v, o) =>
          `База успешно импортирована! Статей: ${a}, товаров: ${p}, аналогов: ${d}, видео: ${v}, заказов: ${o}.`,
      },
      utmPromos: {
        title: 'UTM-метки, каналы и промокоды',
        subtitle:
          'Создавайте отдельные ссылки для TikTok, Instagram и Telegram и отслеживайте, какой канал приносит больше кликов и заказов.',
        channelStatsTitle: 'Эффективность каналов трафика',
        channelVisits: 'Переходы',
        channelClicks: 'Клики в магазин',
        channelOrders: 'Заказы',
        channelRevenue: 'Доход',
        channels: {
          tiktok: 'TikTok',
          instagram: 'Instagram',
          telegram: 'Telegram',
          youtube: 'YouTube',
          direct: 'Прямой / Поиск',
          other: 'Другое',
          all: 'Все каналы',
        },
        utmSectionTitle: 'Конструктор и трекер UTM-ссылок',
        newUtmBtn: 'Создать UTM-ссылку',
        editUtmTitle: 'Редактировать UTM-ссылку',
        newUtmTitle: 'Новая UTM-ссылка для соцсетей',
        utmLabel: 'Название кампании / ролика',
        utmSource: 'Канал (utm_source)',
        utmMedium: 'Формат (utm_medium)',
        utmSlug: 'Код кампании (utm_campaign)',
        utmTarget: 'Куда ведёт ссылка',
        utmLinkedPromo: 'Привязанный промокод',
        utmNoPromo: 'Без промокода',
        utmPreviewUrl: 'Готовая ссылка для вставки в шапку / пост / сторис',
        copyLinkBtn: 'Копировать ссылку',
        copiedMsg: 'Скопировано!',
        targets: {
          home: 'Главная страница',
          reviews: 'Свежие обзоры',
          catalog: 'Каталог средств',
          quiz: 'Тест за 30 секунд',
          dupes: 'Люкс vs Бюджет',
          videos: 'Видео-свотчи',
        },
        promoSectionTitle: 'Учёт промокодов партнёров',
        newPromoBtn: 'Добавить промокод',
        editPromoTitle: 'Редактировать промокод',
        newPromoTitle: 'Новый промокод магазина',
        promoCodeField: 'Промокод',
        promoStoreField: 'Магазин',
        promoDiscountField: 'Скидка / бонус',
        promoChannelField: 'Основной канал',
        promoExpiresField: 'Действует до (необязательно)',
        promoActiveField: 'Показывать читательницам в карточках товаров этого магазина',
        promoNoteField: 'Комментарий (условия акции)',
        promoCopies: 'Копирований',
        promoOrders: 'Заказов',
        promoActiveBadge: 'Активен',
        promoPausedBadge: 'Выключен',
        promoExpiredBadge: 'Истёк',
        noUtmYet: 'Ещё нет созданных UTM-ссылок.',
        noPromoYet: 'Ещё нет добавленных промокодов.',
        fieldChannelOrder: 'Канал (откуда заказ)',
        fieldUtmOrder: 'UTM-кампания (необязательно)',
        fieldPromoOrder: 'Промокод (необязательно)',
      },
    },
    categories: {
      face: 'Лицо',
      body: 'Тело',
      hair: 'Волосы',
    },
  },
};

export function formatPrice(priceUAH: number, pricePLN: number, lang: Lang): string {
  if (lang === 'pl') {
    return `${Math.round(pricePLN).toLocaleString('pl-PL')} zł`;
  }
  return `${Math.round(priceUAH).toLocaleString('uk-UA')} грн`;
}
