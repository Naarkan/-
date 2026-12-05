import { LanguageCode } from '../types/cms';

export interface LanguageOption {
  code: LanguageCode;
  short: string;
  nativeName: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'ru', short: 'RU', nativeName: 'Русский' },
  { code: 'ky', short: 'KY', nativeName: 'Кыргызча' },
  { code: 'tr', short: 'TR', nativeName: 'Türkçe' },
  { code: 'uz', short: 'UZ', nativeName: "O'zbekcha" },
  { code: 'kk', short: 'KK', nativeName: 'Қазақша' },
  { code: 'en', short: 'EN', nativeName: 'English' },
];

export interface TranslationDict {
  nav: {
    home: string;
    catalog: string;
    marketing: string;
    academy: string;
    contacts: string;
    partnerCta: string;
    travel: string;
    autobonus: string;
    socials: string;
    studio: string;
    bag: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryBtn: string;
    secondaryBtn: string;
    statFounded: string;
    statCampus: string;
    statInvestment: string;
    statLicense: string;
  };
  home: {
    missionLabel: string;
    historyTitle: string;
    rdTitle: string;
    modelTitle: string;
    regionsTitle: string;
    certificatesLabel: string;
    assortmentLabel: string;
    partnerCountriesTitle: string;
    officialCountSuffix: string;
    videoKicker: string;
    videoTitle: string;
    videoDesc: string;
    watchYoutube: string;
    coverageKicker: string;
    coverageTitle: string;
    countrySearchPlaceholder: string;
    familyKicker: string;
    familyTitle: string;
    familySubtitle: string;
    featuredProductsTitle: string;
    featuredProductsSub: string;
    viewAllCatalog: string;
    newsTitle: string;
    newsSub: string;
    quickLinksTitle: string;
    ecoMarketingDesc: string;
    ecoTravelDesc: string;
    ecoAutobonusDesc: string;
    ecoAcademyDesc: string;
    ecoSocialsDesc: string;
    ecoContactsDesc: string;
  };
  marketing: {
    title: string;
    subtitle: string;
    pillarsTitle: string;
    activeIncome: string;
    activeIncomeDesc: string;
    passiveIncome: string;
    passiveIncomeDesc: string;
    hybridModel: string;
    hybridModelDesc: string;
    starterKicker: string;
    starterEntryLabel: string;
    starterVoucherLabel: string;
    starterDiscountLabel: string;
    starterCashbackLabel: string;
    highlightsTitle: string;
    highlightsMeta: string;
    levelsTitle: string;
    colLevel: string;
    colQualification: string;
    colDepthRate: string;
    colIncomeType: string;
    colNotes: string;
    qualificationsTitle: string;
    calcTitle: string;
    calcSub: string;
    calcPersonalPv: string;
    calcMinorBranchPv: string;
    calcActivePartners: string;
    calcEstimatedIncome: string;
    calcEstimatedAnnual: string;
    calcDisclaimer: string;
    typeActive: string;
    typePassive: string;
    typeHybrid: string;
  };
  catalog: {
    title: string;
    subtitle: string;
    originSummary: string;
    certificatesLabel: string;
    searchPlaceholder: string;
    allCategories: string;
    inStock: string;
    outOfStock: string;
    detailsBtn: string;
    addToBagBtn: string;
    ingredientsLabel: string;
    usageLabel: string;
    unitLabel: string;
    bagTitle: string;
    bagEmpty: string;
    bagTotal: string;
    bagSendOrder: string;
    close: string;
  };
  travel: {
    title: string;
    subtitle: string;
    conditionsLabel: string;
    destinationLabel: string;
    periodLabel: string;
    typeTravel: string;
    typePromo: string;
    applyBtn: string;
  };
  autobonus: {
    title: string;
    subtitle: string;
    requirementsTitle: string;
    tiersTitle: string;
    tierCol: string;
    vehicleCol: string;
    reqCol: string;
    extraCol: string;
    ctaTitle: string;
    ctaBtn: string;
  };
  socials: {
    title: string;
    subtitle: string;
    visitChannel: string;
    copyHandle: string;
    copied: string;
  };
  academy: {
    title: string;
    subtitle: string;
    allTopics: string;
    topicMarketing: string;
    topicProduct: string;
    topicSales: string;
    topicPsychology: string;
    topicLeadership: string;
    watchLesson: string;
    openYoutube: string;
    markDone: string;
    completed: string;
    takeawaysLabel: string;
    instructorLabel: string;
    progressLabel: string;
  };
  contacts: {
    title: string;
    subtitle: string;
    directTitle: string;
    phoneLabel: string;
    whatsappLabel: string;
    emailLabel: string;
    hqLabel: string;
    chatWhatsapp: string;
    centersTitle: string;
    allCountries: string;
    hoursLabel: string;
  };
  register: {
    title: string;
    subtitle: string;
    benefitsTitle: string;
    benefit1: string;
    benefit2: string;
    benefit3: string;
    benefit4: string;
    defaultCountry: string;
    fullName: string;
    country: string;
    city: string;
    phone: string;
    email: string;
    preferredLang: string;
    sponsorCode: string;
    goal: string;
    submitBtn: string;
    submitting: string;
    successTitle: string;
    successBody: string;
    refCode: string;
    whatsappFollowup: string;
    newApplication: string;
    validationError: string;
  };
  studio: {
    title: string;
    subtitle: string;
    saveAll: string;
    saving: string;
    saved: string;
    resetDefaults: string;
    tabCorporate: string;
    tabProducts: string;
    tabPromos: string;
    tabNews: string;
    tabAcademy: string;
    tabContacts: string;
    tabPartners: string;
    addNew: string;
    deleteItem: string;
    uploadPhoto: string;
    photoUrl: string;
    noPartnersYet: string;
    fieldName: string;
    fieldBrand: string;
    fieldCategory: string;
    fieldPriceUsd: string;
    fieldPv: string;
    fieldUnit: string;
    fieldDescription: string;
    fieldIngredients: string;
    fieldUsage: string;
    promoTypeTravel: string;
    promoTypePromo: string;
    placeholderDestination: string;
    placeholderPeriod: string;
    placeholderConditions: string;
    placeholderVideoUrl: string;
    corpMission: string;
    corpTenet: string;
    corpHistory: string;
    corpVideoUrl: string;
    corpAutoBonus: string;
    contactAuthor: string;
    socialsHeading: string;
    centersHeading: string;
    placeholderCountry: string;
    placeholderCity: string;
    placeholderPhone: string;
    placeholderCenterName: string;
    placeholderAddress: string;
    statusCol: string;
    statusNew: string;
    statusContacted: string;
    statusOnboarded: string;
    brandOptSealuxe: string;
    brandOptCarich: string;
    brandOptIlife: string;
    brandOptNilrich: string;
    brandOptKardli: string;
    brandOptChaneri: string;
    brandOptMarvisia: string;
    brandOptCabevin: string;
  };
  chatbot: {
    title: string;
    subtitle: string;
    openLabel: string;
    closeLabel: string;
    clearChat: string;
    placeholder: string;
    send: string;
    sending: string;
    greeting: string;
    quickQuestions: [string, string, string];
    errorGeneric: string;
  };
  footer: {
    rights: string;
    authorLabel: string;
    manageSite: string;
    verifiedNote: string;
    copyrightSuffix: string;
  };
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDict> = {
  ru: {
    nav: {
      home: 'Главная',
      catalog: 'Продукция',
      marketing: 'Маркетинг',
      academy: 'Обучение',
      contacts: 'Контакты',
      partnerCta: 'Стать партнёром',
      travel: 'Путешествия и акции',
      autobonus: 'Автобонусы',
      socials: 'Соцсети',
      studio: 'Управление сайтом',
      bag: 'Корзина',
    },
    hero: {
      kicker: 'БИЗНЕС ПОД КЛЮЧ · Suzhou Greenleaf Daily Commodity Co., Ltd. · F2C2C',
      title: 'Экологичная продукция и международная платформа партнёрства GreenLeaf',
      subtitle:
        'Высокотехнологичное производство в Сучжоу, коллаборации с европейскими научными центрами Intercos и CRB, 12-уровневый маркетинг-план, автопрограмма и глобальные путешествия.',
      primaryBtn: 'Регистрация партнёра',
      secondaryBtn: 'Каталог продукции',
      statFounded: 'Научная база с 1998 г.',
      statCampus: '106 800 м² индустриальный парк',
      statInvestment: '$68M инвестиций в производство',
      statLicense: 'Лицензия прямых продаж 2016',
    },
    home: {
      missionLabel: 'Миссия и философия корпорации',
      historyTitle: 'История, производство и международная деятельность',
      rdTitle: 'Наука и контроль качества',
      modelTitle: 'Бизнес-модель F2C2C',
      regionsTitle: 'Международное присутствие',
      certificatesLabel: 'Мировые сертификаты качества',
      assortmentLabel: 'Ассортимент корпорации',
      partnerCountriesTitle: '20+ лет сотрудничества с международными заказчиками',
      officialCountSuffix: 'официально {count} стран мира',
      videoKicker: 'Видеопрезентация корпорации GreenLeaf',
      videoTitle: 'Знакомство с производством, продукцией и возможностями бизнеса',
      videoDesc:
        'Посмотрите обзорную видеопрезентацию о масштабе корпорации GreenLeaf, экологичной продукции и преимуществах партнёрской модели.',
      watchYoutube: 'Смотреть на YouTube',
      coverageKicker: 'Международный масштаб · Официальное присутствие',
      coverageTitle: 'Корпорация GreenLeaf официально работает в {count} странах мира',
      countrySearchPlaceholder: 'Поиск страны...',
      familyKicker: 'GreenLeaf Family · БИЗНЕС ПОД КЛЮЧ · Прямое производство без посредников',
      familyTitle: 'Продукция 6 стран мира и более 20 брендов',
      familySubtitle:
        'Товары премиального качества по цене производителя в экологичной биоразлагаемой упаковке.',
      featuredProductsTitle: 'Ключевые линейки продукции',
      featuredProductsSub:
        'Сертифицированные товары повседневного спроса по стандартам ISO9001, GMP и Халяль.',
      viewAllCatalog: 'Открыть весь каталог',
      newsTitle: 'Новости и обновления',
      newsSub: 'Актуальные события корпорации, запуски линеек и региональные новости.',
      quickLinksTitle: 'Экосистема возможностей GreenLeaf',
      ecoMarketingDesc: '12 уровней · F2C2C · калькулятор',
      ecoTravelDesc: 'Сучжоу · Анталья · промоушены',
      ecoAutobonusDesc: 'Условия · директорские награды',
      ecoAcademyDesc: 'Маркетинг · продажи · лидерство',
      ecoSocialsDesc: 'Instagram · TikTok · Telegram · YouTube',
      ecoContactsDesc: 'Бишкек · Алматы · Ташкент · Анталья',
    },
    marketing: {
      title: 'Маркетинг-план GreenLeaf',
      subtitle:
        'Гибридная бинарно-линейная система с накопительным товарооборотом без сгорания, активными бонусами и пассивным доходом на глубину до 12 уровней.',
      pillarsTitle: 'Механика вознаграждений',
      activeIncome: 'Активный доход',
      activeIncomeDesc:
        'Вознаграждение за личные рекомендации, подключение новых партнёров F2C2C, стартовые пакеты и розничную маржу с продукции.',
      passiveIncome: 'Пассивный доход (12 уровней)',
      passiveIncomeDesc:
        'Регулярный процент от повторных покупок товаров повседневного спроса (Sealuxe, Carich, iLife) на глубину 12 уровней структуры.',
      hybridModel: 'Накопительный бинар',
      hybridModelDesc:
        'Бинар + Классика, комбинированный, паутинный маркетинг-план. Товарооборот в ветках не сгорает и накапливается, позволяя расти без обнулений.',
      starterKicker: 'БИЗНЕС ПОД КЛЮЧ · Старт бизнеса · Окупаемость и ваучерная программа',
      starterEntryLabel: 'Вход',
      starterVoucherLabel: 'Ваучер',
      starterDiscountLabel: 'Скидка на продукцию по ваучеру',
      starterCashbackLabel: 'Дополнительный кэшбэк',
      highlightsTitle: 'Преимущества маркетинг-плана GreenLeaf',
      highlightsMeta: '10 видов дохода · 3 ежедневно · до 50 уровня PV',
      levelsTitle: '12-уровневая структура глубинных выплат',
      colLevel: 'Уровень',
      colQualification: 'Квалификация',
      colDepthRate: 'Ставка',
      colIncomeType: 'Вид дохода',
      colNotes: 'Особенности начисления',
      qualificationsTitle: 'Квалификации и статусы партнёров',
      calcTitle: 'Калькулятор дохода партнёра (оценка)',
      calcSub:
        'Смоделируйте потенциальное вознаграждение на основе личного объёма PV, товарооборота малой ветки и числа активных партнёров.',
      calcPersonalPv: 'Личный объём покупок (PV / мес)',
      calcMinorBranchPv: 'Оборот малой ветки бинара (PV / мес)',
      calcActivePartners: 'Активных партнёров в 12 уровнях',
      calcEstimatedIncome: 'Расчётный ежемесячный бонус',
      calcEstimatedAnnual: 'Прогноз за 12 месяцев',
      calcDisclaimer:
        'Расчёт носит ориентировочный иллюстративный характер. Точные коэффициенты PV и правила выплат определяются актуальным регламентом GreenLeaf вашего региона.',
      typeActive: 'Активный',
      typePassive: 'Пассивный',
      typeHybrid: 'Смешанный',
    },
    catalog: {
      title: 'Каталог продукции корпорации GreenLeaf',
      subtitle:
        'Премиальная уходовая косметика Sealuxe, органический уход Carich, биоразлагаемая бытовая химия iLife и товары для здоровья.',
      originSummary:
        'Продукция шести стран мира: Швейцария, Япония, Италия, Франция, Китай, Германия · Более 20 брендов',
      certificatesLabel: 'Сертификаты',
      searchPlaceholder: 'Поиск по названию, бренду или составу...',
      allCategories: 'Все категории',
      inStock: 'В наличии',
      outOfStock: 'Под заказ',
      detailsBtn: 'Состав и применение',
      addToBagBtn: 'В заявку',
      ingredientsLabel: 'Состав и активные компоненты',
      usageLabel: 'Способ применения',
      unitLabel: 'Фасовка / объём',
      bagTitle: 'Заявка на продукцию',
      bagEmpty:
        'Добавьте товары из каталога для расчёта PV и оформления заказа через сервисный центр.',
      bagTotal: 'Итого по заявке',
      bagSendOrder: 'Оформить заявку в WhatsApp',
      close: 'Закрыть',
    },
    travel: {
      title: 'Путешествия и промоакции',
      subtitle:
        'Квалификационные поездки в штаб-квартиру в Сучжоу, международные конференции и действующие промоушены для партнёров.',
      conditionsLabel: 'Условия участия',
      destinationLabel: 'Направление',
      periodLabel: 'Период',
      typeTravel: 'Корпоративное путешествие',
      typePromo: 'Действующая промоакция',
      applyBtn: 'Подать заявку на участие',
    },
    autobonus: {
      title: 'Автобонусы и лидерские награды',
      subtitle:
        'Долгосрочная автомобильная программа GreenLeaf для менеджеров и директоров, строящих устойчивые международные структуры.',
      requirementsTitle: 'Официальные условия получения автобонуса',
      tiersTitle: 'Уровни автопрограммы и дополнительные вознаграждения',
      tierCol: 'Квалификация',
      vehicleCol: 'Класс вознаграждения',
      reqCol: 'Условие квалификации',
      extraCol: 'Дополнительный бонус',
      ctaTitle: 'Готовы построить путь к автобонусу?',
      ctaBtn: 'Зарегистрироваться в программе',
    },
    socials: {
      title: 'Официальные социальные сети и сообщества',
      subtitle:
        'Следите за новинками продукции, разборами маркетинг-плана, отчётами с поездок и прямыми эфирами на всех шести платформах.',
      visitChannel: 'Перейти на канал',
      copyHandle: 'Копировать',
      copied: 'Скопировано',
    },
    academy: {
      title: 'Академия обучения GreenLeaf',
      subtitle:
        'Системная база знаний для новичков и лидеров: видеоуроки, маркетинг, экспертиза продукции, продажи, психология бизнеса и лидерство.',
      allTopics: 'Все модули',
      topicMarketing: 'Маркетинг',
      topicProduct: 'Продукция',
      topicSales: 'Продажи',
      topicPsychology: 'Психология',
      topicLeadership: 'Лидерство',
      watchLesson: 'Открыть урок',
      openYoutube: 'Открыть видео на YouTube',
      markDone: 'Отметить изученным',
      completed: 'Изучено',
      takeawaysLabel: 'Ключевые выводы урока',
      instructorLabel: 'Спикер',
      progressLabel: 'Прогресс обучения',
    },
    contacts: {
      title: 'Контакты и сервисные центры',
      subtitle:
        'Прямая связь с кураторами, WhatsApp-поддержка и адреса региональных сервисных центров в Кыргызстане, Казахстане, Узбекистане, Турции и России.',
      directTitle: 'Прямые контакты',
      phoneLabel: 'Телефон',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Электронная почта',
      hqLabel: 'Штаб-квартира корпорации',
      chatWhatsapp: 'Написать в WhatsApp',
      centersTitle: 'Сервисные центры по странам',
      allCountries: 'Все страны',
      hoursLabel: 'График работы',
    },
    register: {
      title: 'Регистрация партнёров GreenLeaf',
      subtitle:
        'Оставьте заявку, чтобы получить персональный ID, доступ к партнёрским ценам F2C2C, обучение в академии и сопровождение наставника.',
      benefitsTitle: 'Преимущества партнёра F2C2C',
      benefit1: '01. Персональный международный ID партнёра GreenLeaf',
      benefit2: '02. Партнёрские цены напрямую от производителя в Сучжоу',
      benefit3: '03. Доступ к 12-уровневой системе вознаграждений и автобонусу',
      benefit4:
        '04. Обучение в академии на русском, кыргызском, турецком, узбекском, казахском и английском',
      defaultCountry: 'Кыргызстан',
      fullName: 'Имя и фамилия',
      country: 'Страна',
      city: 'Город',
      phone: 'Телефон / WhatsApp',
      email: 'Электронная почта',
      preferredLang: 'Предпочитаемый язык обучения',
      sponsorCode: 'ID наставника или промокод (если есть)',
      goal: 'Ваша цель (покупка для семьи, дополнительный доход, развитие структуры)',
      submitBtn: 'Отправить заявку партнёра',
      submitting: 'Отправка заявки...',
      successTitle: 'Заявка успешно зарегистрирована',
      successBody:
        'Ваши данные сохранены в системе портала. Региональный куратор свяжется с вами для активации партнёрского номера и стартового обучения.',
      refCode: 'Номер заявки',
      whatsappFollowup: 'Подтвердить заявку в WhatsApp',
      newApplication: 'Отправить ещё одну заявку',
      validationError: 'Пожалуйста, заполните имя, страну и номер телефона/WhatsApp.',
    },
    studio: {
      title: 'Студия управления контентом',
      subtitle:
        'Самостоятельно обновляйте информацию о компании, добавляйте фотографии, товары, цены, акции, новости, уроки и контакты.',
      saveAll: 'Сохранить изменения',
      saving: 'Сохранение...',
      saved: 'Изменения сохранены на сервере',
      resetDefaults: 'Сбросить к исходным',
      tabCorporate: 'О компании и автобонус',
      tabProducts: 'Товары и цены',
      tabPromos: 'Путешествия и акции',
      tabNews: 'Новости',
      tabAcademy: 'Обучение',
      tabContacts: 'Контакты и соцсети',
      tabPartners: 'Заявки партнёров',
      addNew: 'Добавить запись',
      deleteItem: 'Удалить',
      uploadPhoto: 'Загрузить фото',
      photoUrl: 'Или ссылка на фото',
      noPartnersYet: 'Пока нет отправленных заявок партнёров.',
      fieldName: 'Название',
      fieldBrand: 'Бренд',
      fieldCategory: 'Категория',
      fieldPriceUsd: 'Цена (сом)',
      fieldPv: 'PV',
      fieldUnit: 'Фасовка / объём',
      fieldDescription: 'Описание',
      fieldIngredients: 'Состав',
      fieldUsage: 'Применение',
      promoTypeTravel: 'Путешествие',
      promoTypePromo: 'Промоакция',
      placeholderDestination: 'Направление',
      placeholderPeriod: 'Период',
      placeholderConditions: 'Условия участия',
      placeholderVideoUrl: 'Ссылка на YouTube (https://youtu.be/...)',
      corpMission: 'Миссия корпорации',
      corpTenet: 'Девиз',
      corpHistory: 'История и производство',
      corpVideoUrl: 'Ссылка на видеопрезентацию (YouTube)',
      corpAutoBonus: 'Описание программы Автобонус',
      contactAuthor: 'Автор проекта',
      socialsHeading: 'Социальные сети',
      centersHeading: 'Сервисные центры',
      placeholderCountry: 'Страна',
      placeholderCity: 'Город',
      placeholderPhone: 'Телефон',
      placeholderCenterName: 'Название центра',
      placeholderAddress: 'Адрес',
      statusCol: 'Статус',
      statusNew: 'Новая',
      statusContacted: 'Связались',
      statusOnboarded: 'Активирован',
      brandOptSealuxe: 'Sealuxe (Швейцария)',
      brandOptCarich: 'Carich (Япония)',
      brandOptIlife: 'iLife (Китай)',
      brandOptNilrich: 'Nilrich (Германия)',
      brandOptKardli: 'Kardli (Япония)',
      brandOptChaneri: 'Chaneri (Франция)',
      brandOptMarvisia: 'Marvisia (Италия)',
      brandOptCabevin: 'Cabevin (Франция)',
    },
    chatbot: {
      title: 'Консультант GreenLeaf',
      subtitle: 'Продукция · Маркетинг · Партнёрство',
      openLabel: 'Онлайн-помощник',
      closeLabel: 'Закрыть чат',
      clearChat: 'Новый диалог',
      placeholder: 'Спросите о продукции, маркетинг-плане или регистрации...',
      send: 'Отправить',
      sending: 'Формирую ответ...',
      greeting:
        'Здравствуйте! Я консультант портала GreenLeaf. Помогу с выбором продукции, условиями старта ($400 и ваучер $1,500), 12-уровневым маркетинг-планом, автопрограммой и контактами сервисных центров.',
      quickQuestions: [
        'Какие условия старта на пакет $400 и ваучер $1,500?',
        'Из каких стран продукция и какие бренды есть в каталоге?',
        'Как стать партнёром и где находятся сервисные центры?',
      ],
      errorGeneric: 'Не удалось получить ответ от сервера. Попробуйте ещё раз.',
    },
    footer: {
      rights: 'Международный информационно-партнёрский портал GreenLeaf.',
      authorLabel: 'Автор проекта',
      manageSite: 'Редактировать контент сайта',
      verifiedNote: 'На основе официальной информации Suzhou Greenleaf Daily Commodity Co., Ltd.',
      copyrightSuffix: 'Международный портал GreenLeaf',
    },
  },
  ky: {
    nav: {
      home: 'Башкы бет',
      catalog: 'Продукция',
      marketing: 'Маркетинг',
      academy: 'Окутуу',
      contacts: 'Байланыш',
      partnerCta: 'Өнөктөш болуу',
      travel: 'Саякат жана акциялар',
      autobonus: 'Автобонустар',
      socials: 'Соцтармактар',
      studio: 'Контентти башкаруу',
      bag: 'Себет',
    },
    hero: {
      kicker: 'БИЗНЕС ПОД КЛЮЧ (Даяр бизнес) · Suzhou Greenleaf Daily Commodity Co., Ltd. · F2C2C',
      title: 'Экологиялык продукция жана GreenLeaf эл аралык өнөктөштүк платформасы',
      subtitle:
        'Сучжоудагы жогорку технологиялык өндүрүш, Европалык Intercos жана CRB илимий борборлору менен кызматташуу, 12 деңгээлдүү маркетинг-план, автопрограмма жана дүйнөлүк саякаттар.',
      primaryBtn: 'Өнөктөш болуп катталуу',
      secondaryBtn: 'Продукция каталогу',
      statFounded: '1998-жылдан бери илимий база',
      statCampus: '106 800 м² индустриалдык парк',
      statInvestment: '$68M өндүрүш инвестициясы',
      statLicense: '2016-ж. түз сатуу лицензиясы',
    },
    home: {
      missionLabel: 'Корпорациянын миссиясы жана философиясы',
      historyTitle: 'Тарыхы, өндүрүшү жана эл аралык ишмердүүлүгү',
      rdTitle: 'Илим жана сапатты көзөмөлдөө',
      modelTitle: 'F2C2C бизнес-модели',
      regionsTitle: 'Эл аралык география',
      certificatesLabel: 'Дүйнөлүк сапат сертификаттары',
      assortmentLabel: 'Корпорациянын ассортименти',
      partnerCountriesTitle: 'Эл аралык буйрутмачылар менен 20+ жылдык кызматташтык',
      officialCountSuffix: 'расмий түрдө дүйнөнүн {count} өлкөсү',
      videoKicker: 'GreenLeaf корпорациясынын видеопрезентациясы',
      videoTitle: 'Өндүрүш, продукция жана бизнес мүмкүнчүлүктөрү менен таанышуу',
      videoDesc:
        'GreenLeaf корпорациясынын масштабы, экологиялык продукциясы жана өнөктөштүк моделинин артыкчылыктары тууралуу видеопрезентацияны көрүңүз.',
      watchYoutube: 'YouTube аркылуу көрүү',
      coverageKicker: 'Эл аралык масштаб · Расмий катышуу',
      coverageTitle: 'GreenLeaf корпорациясы расмий түрдө дүйнөнүн {count} өлкөсүндө иштейт',
      countrySearchPlaceholder: 'Өлкөнү издөө...',
      familyKicker: 'GreenLeaf Family · БИЗНЕС ПОД КЛЮЧ · Ортомчусуз түз өндүрүш',
      familyTitle: 'Дүйнөнүн 6 өлкөсүнүн продукциясы жана 20дан ашык бренд',
      familySubtitle:
        'Өндүрүүчүнүн баасындагы премиум сапаттагы товарлар экологиялык биоажыроочу таңгакта.',
      featuredProductsTitle: 'Негизги продукция багыттары',
      featuredProductsSub:
        'ISO9001, GMP жана Халал стандарттары боюнча тастыкталган күнүмдүк эко-товарлар.',
      viewAllCatalog: 'Бардык каталогду ачуу',
      newsTitle: 'Жаңылыктар жана жаңыртуулар',
      newsSub: 'Корпорациянын маанилүү окуялары, жаңы товарлар жана аймактык жаңылыктар.',
      quickLinksTitle: 'GreenLeaf мүмкүнчүлүктөр экосистемасы',
      ecoMarketingDesc: '12 деңгээл · F2C2C · калькулятор',
      ecoTravelDesc: 'Сучжоу · Анталья · промоакциялар',
      ecoAutobonusDesc: 'Шарттар · директордук сыйлыктар',
      ecoAcademyDesc: 'Маркетинг · сатуу · лидерлик',
      ecoSocialsDesc: 'Instagram · TikTok · Telegram · YouTube',
      ecoContactsDesc: 'Бишкек · Алматы · Ташкент · Анталья',
    },
    marketing: {
      title: 'GreenLeaf маркетинг-планы',
      subtitle:
        'Ай сайын күйүп кетпей топтолуучу бинардык-сызыктуу гибриддик система, активдүү бонустар жана 12 деңгээлге чейинки пассивдүү киреше.',
      pillarsTitle: 'Сый акы механикасы',
      activeIncome: 'Активдүү киреше',
      activeIncomeDesc:
        'Жеке сунуштоолор, F2C2C жаңы өнөктөштөрүн кошуу, старттык топтомдор жана продукциядан түшкөн чекене маржа үчүн сый акы.',
      passiveIncome: 'Пассивдүү киреше (12 деңгээл)',
      passiveIncomeDesc:
        'Күнүмдүк суроо-талапка ээ товарлардын (Sealuxe, Carich, iLife) кайра сатып алууларынан структуранын 12 деңгээлине чейинки туруктуу пайыз.',
      hybridModel: 'Топтолуучу бинар',
      hybridModelDesc:
        'Бинар + Классика, айкалышкан, жөргөмүш маркетинг-план. Бутактардагы товар жүгүртүү күйүп кетпейт жана нөлдөн баштабай өсүүгө мүмкүндүк берет.',
      starterKicker: 'БИЗНЕС ПОД КЛЮЧ · Бизнести баштоо · Акталгычтык жана ваучер программасы',
      starterEntryLabel: 'Кирүү',
      starterVoucherLabel: 'Ваучер',
      starterDiscountLabel: 'Ваучер боюнча продукцияга арзандатуу',
      starterCashbackLabel: 'Кошумча кэшбэк',
      highlightsTitle: 'GreenLeaf маркетинг-планынын артыкчылыктары',
      highlightsMeta: 'Кирешенин 10 түрү · 3 күн сайын · PV боюнча 50-деңгээлге чейин',
      levelsTitle: '12 деңгээлдүү терең төлөмдөр түзүмү',
      colLevel: 'Деңгээл',
      colQualification: 'Квалификация',
      colDepthRate: 'Чен',
      colIncomeType: 'Киреше түрү',
      colNotes: 'Эсептөө өзгөчөлүктөрү',
      qualificationsTitle: 'Өнөктөштөрдүн квалификациялары жана статустары',
      calcTitle: 'Өнөктөштүн киреше калькулятору (болжол)',
      calcSub:
        'Жеке PV көлөмү, кичи бутактын жүгүртүүсү жана активдүү өнөктөштөр саны боюнча кирешени эсептеңиз.',
      calcPersonalPv: 'Жеке сатып алуу көлөмү (PV / ай)',
      calcMinorBranchPv: 'Кичи бутактын жүгүртүүсү (PV / ай)',
      calcActivePartners: '12 деңгээлдеги активдүү өнөктөштөр',
      calcEstimatedIncome: 'Айлык болжолдуу бонус',
      calcEstimatedAnnual: '12 айлык болжол',
      calcDisclaimer:
        'Эсептөө маалыматтык мүнөзгө ээ. Так PV коэффициенттери сиздин аймактагы расмий GreenLeaf регламенти менен аныкталат.',
      typeActive: 'Активдүү',
      typePassive: 'Пассивдүү',
      typeHybrid: 'Аралаш',
    },
    catalog: {
      title: 'GreenLeaf корпорациясынын продукция каталогу',
      subtitle:
        'Sealuxe премиум косметикасы, Carich органикалык кам көрүү, iLife биоажыроочу үй каражаттары жана ден соолук азыктары.',
      originSummary:
        'Дүйнөнүн алты өлкөсүнүн продукциясы: Швейцария, Япония, Италия, Франция, Кытай, Германия · 20дан ашык бренд',
      certificatesLabel: 'Сертификаттар',
      searchPlaceholder: 'Аталышы, бренди же курамы боюнча издөө...',
      allCategories: 'Бардык категориялар',
      inStock: 'Бар',
      outOfStock: 'Буйрутма менен',
      detailsBtn: 'Курамы жана колдонуу',
      addToBagBtn: 'Тандоо',
      ingredientsLabel: 'Курамы жана активдүү заттар',
      usageLabel: 'Колдонуу тартиби',
      unitLabel: 'Көлөмү / таңгагы',
      bagTitle: 'Продукцияга өтүнмө',
      bagEmpty:
        'PV эсептөө жана тейлөө борбору аркылуу буйрутма берүү үчүн товар кошуңуз.',
      bagTotal: 'Жалпы сумма',
      bagSendOrder: 'WhatsApp аркылуу жөнөтүү',
      close: 'Жабуу',
    },
    travel: {
      title: 'Саякаттар жана промоакциялар',
      subtitle:
        'Сучжоудагы башкы кеңсеге квалификациялык сапарлар, эл аралык форумдар жана активдүү акциялар.',
      conditionsLabel: 'Катышуу шарттары',
      destinationLabel: 'Багыт',
      periodLabel: 'Мөөнөт',
      typeTravel: 'Корпоративдик саякат',
      typePromo: 'Активдүү промоакция',
      applyBtn: 'Катышууга өтүнмө берүү',
    },
    autobonus: {
      title: 'Автобонустар жана лидердик сыйлыктар',
      subtitle:
        'Туруктуу эл аралык команда курган менеджерлер жана директорлор үчүн GreenLeaf унаа программасы.',
      requirementsTitle: 'Автобонус алуунун расмий шарттары',
      tiersTitle: 'Автопрограмма деңгээлдери жана кошумча бонустар',
      tierCol: 'Квалификация',
      vehicleCol: 'Сыйлык классы',
      reqCol: 'Квалификация шарты',
      extraCol: 'Кошумча сыйлык',
      ctaTitle: 'Автобонуска жол баштоого даярсызбы?',
      ctaBtn: 'Программага катталуу',
    },
    socials: {
      title: 'Расмий социалдык тармактар',
      subtitle:
        'Продукция жаңылыктары, маркетинг-план сабактары, саякат репортаждары жана түз эфирлер.',
      visitChannel: 'Каналга өтүү',
      copyHandle: 'Көчүрүү',
      copied: 'Көчүрүлдү',
    },
    academy: {
      title: 'GreenLeaf окутуу академиясы',
      subtitle:
        'Жаңы өнөктөштөр жана лидерлер үчүн системалуу билим: маркетинг, продукция, сатуу, психология жана лидерлик.',
      allTopics: 'Бардык модулдар',
      topicMarketing: 'Маркетинг',
      topicProduct: 'Продукция',
      topicSales: 'Сатуу',
      topicPsychology: 'Психология',
      topicLeadership: 'Лидерлик',
      watchLesson: 'Сабакты ачуу',
      openYoutube: 'Видеону YouTube аркылуу ачуу',
      markDone: 'Окулду деп белгилөө',
      completed: 'Окулду',
      takeawaysLabel: 'Сабактын негизги тыянактары',
      instructorLabel: 'Спикер',
      progressLabel: 'Окуу прогресси',
    },
    contacts: {
      title: 'Байланыш жана тейлөө борборлору',
      subtitle:
        'Кыргызстан, Казакстан, Өзбекстан, Түркия жана Россиядагы аймактык борборлордун даректери жана WhatsApp колдоосу.',
      directTitle: 'Түз байланыш',
      phoneLabel: 'Телефон',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Электрондук почта',
      hqLabel: 'Корпорациянын башкы кеңсеси',
      chatWhatsapp: 'WhatsApp аркылуу жазуу',
      centersTitle: 'Өлкөлөр боюнча тейлөө борборлору',
      allCountries: 'Бардык өлкөлөр',
      hoursLabel: 'Иш убактысы',
    },
    register: {
      title: 'GreenLeaf өнөктөшүн каттоо',
      subtitle:
        'Жеке ID алуу, F2C2C бааларына жетүү, академияда окуу жана насаатчынын колдоосу үчүн өтүнмө калтырыңыз.',
      benefitsTitle: 'F2C2C өнөктөшүнүн артыкчылыктары',
      benefit1: '01. GreenLeaf өнөктөшүнүн жеке эл аралык ID номери',
      benefit2: '02. Сучжоудагы өндүрүүчүдөн түз өнөктөштүк баалар',
      benefit3: '03. 12 деңгээлдүү сый акы системасына жана автобонуска жетүү',
      benefit4:
        '04. Орус, кыргыз, түрк, өзбек, казак жана англис тилдеринде академияда окуу',
      defaultCountry: 'Кыргызстан',
      fullName: 'Аты-жөнү',
      country: 'Өлкө',
      city: 'Шаар',
      phone: 'Телефон / WhatsApp',
      email: 'Электрондук почта',
      preferredLang: 'Окуу тили',
      sponsorCode: 'Насаатчынын ID номери (бар болсо)',
      goal: 'Максатыңыз (үй-бүлө үчүн сатып алуу, кошумча киреше, команда куруу)',
      submitBtn: 'Өнөктөш өтүнмөсүн жөнөтүү',
      submitting: 'Жөнөтүлүүдө...',
      successTitle: 'Өтүнмө ийгиликтүү кабыл алынды',
      successBody:
        'Маалыматыңыз сакталды. Аймактык куратор сиз менен байланышып, өнөктөштүк номерди активдештирет.',
      refCode: 'Өтүнмө номери',
      whatsappFollowup: 'WhatsApp аркылуу ырастоо',
      newApplication: 'Дагы өтүнмө жөнөтүү',
      validationError: 'Аты-жөнүңүздү, өлкөнү жана телефон/WhatsApp номерин толтуруңуз.',
    },
    studio: {
      title: 'Контентти башкаруу студиясы',
      subtitle:
        'Компания маалыматын, сүрөттөрдү, товарларды, бааларды, акцияларды, жаңылыктарды жана байланыштарды өз алдынча жаңыртыңыз.',
      saveAll: 'Өзгөртүүлөрдү сактоо',
      saving: 'Сакталууда...',
      saved: 'Өзгөртүүлөр сакталды',
      resetDefaults: 'Баштапкы абалга келтирүү',
      tabCorporate: 'Компания жана автобонус',
      tabProducts: 'Товарлар жана баалар',
      tabPromos: 'Саякат жана акциялар',
      tabNews: 'Жаңылыктар',
      tabAcademy: 'Окутуу',
      tabContacts: 'Байланыш жана соцтармак',
      tabPartners: 'Өнөктөш өтүнмөлөрү',
      addNew: 'Жаңы кошуу',
      deleteItem: 'Өчүрүү',
      uploadPhoto: 'Сүрөт жүктөө',
      photoUrl: 'Же сүрөт шилтемеси',
      noPartnersYet: 'Азырынча өнөктөш өтүнмөлөрү жок.',
      fieldName: 'Аталышы',
      fieldBrand: 'Бренд',
      fieldCategory: 'Категория',
      fieldPriceUsd: 'Баасы (сом)',
      fieldPv: 'PV',
      fieldUnit: 'Көлөмү / таңгагы',
      fieldDescription: 'Сүрөттөмө',
      fieldIngredients: 'Курамы',
      fieldUsage: 'Колдонуу тартиби',
      promoTypeTravel: 'Саякат',
      promoTypePromo: 'Промоакция',
      placeholderDestination: 'Багыт',
      placeholderPeriod: 'Мөөнөт',
      placeholderConditions: 'Катышуу шарттары',
      placeholderVideoUrl: 'YouTube шилтемеси (https://youtu.be/...)',
      corpMission: 'Корпорация миссиясы',
      corpTenet: 'Ураан',
      corpHistory: 'Тарыхы жана өндүрүшү',
      corpVideoUrl: 'Видеопрезентация шилтемеси (YouTube)',
      corpAutoBonus: 'Автобонус программасынын сүрөттөмөсү',
      contactAuthor: 'Долбоордун автору',
      socialsHeading: 'Социалдык тармактар',
      centersHeading: 'Тейлөө борборлору',
      placeholderCountry: 'Өлкө',
      placeholderCity: 'Шаар',
      placeholderPhone: 'Телефон',
      placeholderCenterName: 'Борбордун аталышы',
      placeholderAddress: 'Дареги',
      statusCol: 'Статус',
      statusNew: 'Жаңы',
      statusContacted: 'Байланышылды',
      statusOnboarded: 'Активдештирилди',
      brandOptSealuxe: 'Sealuxe (Швейцария)',
      brandOptCarich: 'Carich (Япония)',
      brandOptIlife: 'iLife (Кытай)',
      brandOptNilrich: 'Nilrich (Германия)',
      brandOptKardli: 'Kardli (Япония)',
      brandOptChaneri: 'Chaneri (Франция)',
      brandOptMarvisia: 'Marvisia (Италия)',
      brandOptCabevin: 'Cabevin (Франция)',
    },
    chatbot: {
      title: 'GreenLeaf кеңешчиси',
      subtitle: 'Продукция · Маркетинг · Өнөктөштүк',
      openLabel: 'Онлайн жардамчы',
      closeLabel: 'Чатты жабуу',
      clearChat: 'Жаңы маек',
      placeholder: 'Продукция, маркетинг-план же катталуу боюнча сураңыз...',
      send: 'Жөнөтүү',
      sending: 'Жооп даярдалууда...',
      greeting:
        'Саламатсызбы! Мен GreenLeaf порталынын кеңешчисимин. Продукция тандоого, $400 старт пакет жана $1,500 ваучер шарттарына, 12 деңгээлдүү маркетинг-планга жана тейлөө борборлору боюнча жардам берем.',
      quickQuestions: [
        '$400 пакетке кирүү жана $1,500 ваучер шарттары кандай?',
        'Каталогдо кайсы өлкөлөрдүн продукциясы жана бренддери бар?',
        'Өнөктөш болуп кантип катталам жана тейлөө борборлору кайда?',
      ],
      errorGeneric: 'Серверден жооп алуу мүмкүн болгон жок. Кайра аракет кылып көрүңүз.',
    },
    footer: {
      rights: 'GreenLeaf эл аралык маалыматтык-өнөктөштүк порталы.',
      authorLabel: 'Долбоордун автору',
      manageSite: 'Сайт контентин түзөтүү',
      verifiedNote: 'Suzhou Greenleaf Daily Commodity Co., Ltd. расмий маалыматына негизделген.',
      copyrightSuffix: 'GreenLeaf эл аралык порталы',
    },
  },
  tr: {
    nav: {
      home: 'Ana Sayfa',
      catalog: 'Ürünler',
      marketing: 'Pazarlama',
      academy: 'Akademi',
      contacts: 'İletişim',
      partnerCta: 'Ortak Olun',
      travel: 'Seyahat ve Kampanyalar',
      autobonus: 'Oto Bonus',
      socials: 'Sosyal Medya',
      studio: 'İçerik Yönetimi',
      bag: 'Talep Listesi',
    },
    hero: {
      kicker: 'ANAHTAR TESLİM İŞ (БИЗНЕС ПОД КЛЮЧ) · Suzhou Greenleaf Daily Commodity Co., Ltd. · F2C2C',
      title: 'Ekolojik Ürünler ve Küresel GreenLeaf İş Ortaklığı Platformu',
      subtitle:
        'Suzhou yüksek teknoloji üretimi, Intercos ve CRB Avrupa Ar-Ge iş birlikleri, 12 seviyeli pazarlama planı, oto bonus programı ve uluslararası liderlik seyahatleri.',
      primaryBtn: 'İş Ortağı Başvurusu',
      secondaryBtn: 'Ürün Kataloğu',
      statFounded: '1998 yılından beri Ar-Ge kökeni',
      statCampus: '106.800 m² endüstriyel park',
      statInvestment: '$68M üretim yatırımı',
      statLicense: '2016 doğrudan satış lisansı',
    },
    home: {
      missionLabel: 'Kurumsal Misyon ve Felsefe',
      historyTitle: 'Tarihçe, Üretim ve Uluslararası Faaliyetler',
      rdTitle: 'Bilim ve Kalite Kontrol',
      modelTitle: 'F2C2C İş Modeli',
      regionsTitle: 'Küresel Varlık',
      certificatesLabel: 'Küresel Kalite Sertifikaları',
      assortmentLabel: 'Kurumsal Ürün Yelpazesi',
      partnerCountriesTitle: 'Uluslararası İş Ortaklarıyla 20+ Yıllık İş Birliği',
      officialCountSuffix: 'resmî olarak dünyanın {count} ülkesi',
      videoKicker: 'GreenLeaf Kurumsal Video Sunumu',
      videoTitle: 'Üretim, Ürünler ve İş Fırsatlarıyla Tanışın',
      videoDesc:
        'GreenLeaf şirketinin ölçeğini, ekolojik ürünlerini ve iş ortaklığı modelinin avantajlarını tanıtan sunum videosunu izleyin.',
      watchYoutube: 'YouTube’da İzle',
      coverageKicker: 'Küresel Ölçek · Resmî Faaliyet',
      coverageTitle: 'GreenLeaf Şirketi Resmî Olarak Dünyanın {count} Ülkesinde Faaliyet Göstermektedir',
      countrySearchPlaceholder: 'Ülke ara...',
      familyKicker: 'GreenLeaf Family · Anahtar Teslim İş Modeli · Aracısız Doğrudan Üretim',
      familyTitle: '6 Ülkenin Ürünleri ve 20’den Fazla Marka',
      familySubtitle:
        'Biyolojik olarak parçalanabilen ekolojik ambalajda üretici fiyatıyla üstün kaliteli ürünler.',
      featuredProductsTitle: 'Öne Çıkan Ürün Serileri',
      featuredProductsSub:
        'ISO9001, GMP ve Helal standartlarında sertifikalı günlük yaşam ürünleri.',
      viewAllCatalog: 'Tüm Kataloğu İncele',
      newsTitle: 'Haberler ve Duyurular',
      newsSub: 'Kurumsal gelişmeler, yeni ürün serileri ve bölgesel güncellemeler.',
      quickLinksTitle: 'GreenLeaf Fırsat Ekosistemi',
      ecoMarketingDesc: '12 seviye · F2C2C · hesaplayıcı',
      ecoTravelDesc: 'Suzhou · Antalya · promosyonlar',
      ecoAutobonusDesc: 'Koşullar · direktör ödülleri',
      ecoAcademyDesc: 'Pazarlama · satış · liderlik',
      ecoSocialsDesc: 'Instagram · TikTok · Telegram · YouTube',
      ecoContactsDesc: 'Bişkek · Almatı · Taşkent · Antalya',
    },
    marketing: {
      title: 'GreenLeaf Pazarlama Planı',
      subtitle:
        'Sıfırlanmayan birikimli hacme dayalı hibrit ikili ve lineer sistem; aktif primler ve 12 derinlik seviyesine kadar pasif gelir.',
      pillarsTitle: 'Kazanç Mekanizması',
      activeIncome: 'Aktif Gelir',
      activeIncomeDesc:
        'Kişisel tavsiyeler, yeni F2C2C iş ortaklarının kaydı, başlangıç paketleri ve perakende ürün kâr marjı üzerinden kazanç.',
      passiveIncome: 'Pasif Gelir (12 Seviye)',
      passiveIncomeDesc:
        'Günlük tüketim ürünlerinin (Sealuxe, Carich, iLife) tekrar alımlarından organizasyonun 12 derinlik seviyesine kadar düzenli pay.',
      hybridModel: 'Birikimli İkili Sistem',
      hybridModelDesc:
        'Binary + Klasik hibrit ağ pazarlama planı. Kollardaki ciro silinmez ve birikerek sıfırlanmadan büyüme imkânı sunar.',
      starterKicker: 'Anahtar Teslim İş · İş Başlangıcı · Geri Dönüş ve Kupon Programı',
      starterEntryLabel: 'Giriş',
      starterVoucherLabel: 'Kupon',
      starterDiscountLabel: 'Kuponla ürünlerde indirim',
      starterCashbackLabel: 'Ek nakit iade (Cashback)',
      highlightsTitle: 'GreenLeaf Pazarlama Planının Avantajları',
      highlightsMeta: '10 gelir türü · 3 günlük ödeme · 50. PV seviyesine kadar',
      levelsTitle: '12 Seviyeli Derinlik Ödeme Tablosu',
      colLevel: 'Seviye',
      colQualification: 'Kariyer',
      colDepthRate: 'Oran',
      colIncomeType: 'Gelir Türü',
      colNotes: 'Ödeme Detayı',
      qualificationsTitle: 'Kariyer Basamakları ve Ayrıcalıklar',
      calcTitle: 'Ortak Gelir Simülatörü (Tahmini)',
      calcSub:
        'Aylık kişisel PV, kısa kol cirosu ve aktif ortak sayısına göre tahmini geliri hesaplayın.',
      calcPersonalPv: 'Kişisel Alışveriş Hacmi (PV / ay)',
      calcMinorBranchPv: 'Kısa Kol Cirosu (PV / ay)',
      calcActivePartners: '12 Seviyedeki Aktif Ortaklar',
      calcEstimatedIncome: 'Tahmini Aylık Bonus',
      calcEstimatedAnnual: '12 Aylık Öngörü',
      calcDisclaimer:
        'Hesaplama örnek amaçlıdır. Kesin PV katsayıları bulunduğunuz ülkenin güncel GreenLeaf yönetmeliğine göre belirlenir.',
      typeActive: 'Aktif',
      typePassive: 'Pasif',
      typeHybrid: 'Karma',
    },
    catalog: {
      title: 'GreenLeaf Şirketi Ürün Kataloğu',
      subtitle:
        'Sealuxe lüks cilt bakımı, Carich organik bambu ve ağız bakımı, iLife biyolojik olarak parçalanabilen ev temizliği ve sağlık ürünleri.',
      originSummary:
        'Altı ülkenin ürünleri: İsviçre, Japonya, İtalya, Fransa, Çin, Almanya · 20’den fazla marka',
      certificatesLabel: 'Sertifikalar',
      searchPlaceholder: 'Ürün adı, marka veya içerik ara...',
      allCategories: 'Tüm Kategoriler',
      inStock: 'Stokta',
      outOfStock: 'Sipariş Üzerine',
      detailsBtn: 'İçerik ve Kullanım',
      addToBagBtn: 'Listeye Ekle',
      ingredientsLabel: 'İçerik ve Aktif Bileşenler',
      usageLabel: 'Kullanım Şekli',
      unitLabel: 'Birim / Hacim',
      bagTitle: 'Ürün Talep Listesi',
      bagEmpty:
        'PV hesaplamak ve hizmet merkezi üzerinden sipariş oluşturmak için ürün ekleyin.',
      bagTotal: 'Toplam Tutar',
      bagSendOrder: 'WhatsApp ile Talep Gönder',
      close: 'Kapat',
    },
    travel: {
      title: 'Seyahatler ve Kampanyalar',
      subtitle:
        'Suzhou genel merkez ziyaretleri, Akdeniz liderlik kampları ve aktif iş ortağı promosyonları.',
      conditionsLabel: 'Katılım Koşulları',
      destinationLabel: 'Rota',
      periodLabel: 'Dönem',
      typeTravel: 'Kurumsal Seyahat',
      typePromo: 'Aktif Kampanya',
      applyBtn: 'Katılım Başvurusu Yap',
    },
    autobonus: {
      title: 'Oto Bonus ve Liderlik Ödülleri',
      subtitle:
        'Sürdürülebilir uluslararası ekipler kuran yöneticiler ve direktörler için GreenLeaf araç ödül programı.',
      requirementsTitle: 'Oto Bonus Resmi Katılım Şartları',
      tiersTitle: 'Oto Programı Kademeleri ve Ek Ödüller',
      tierCol: 'Kariyer',
      vehicleCol: 'Ödül Sınıfı',
      reqCol: 'Kariyer Şartı',
      extraCol: 'Ek Liderlik Bonusu',
      ctaTitle: 'Oto Bonus yolculuğuna başlamaya hazır mısınız?',
      ctaBtn: 'Programa Kaydol',
    },
    socials: {
      title: 'Resmi Sosyal Medya Kanalları',
      subtitle:
        'Ürün incelemeleri, pazarlama planı eğitimleri, seyahat raporları ve canlı yayınlar için 6 platformda bizi takip edin.',
      visitChannel: 'Kanala Git',
      copyHandle: 'Kopyala',
      copied: 'Kopyalandı',
    },
    academy: {
      title: 'GreenLeaf Eğitim Akademisi',
      subtitle:
        'Yeni ortaklar ve liderler için yapılandırılmış eğitimler: pazarlama, ürün uzmanlığı, satış, psikoloji ve liderlik.',
      allTopics: 'Tüm Modüller',
      topicMarketing: 'Pazarlama',
      topicProduct: 'Ürünler',
      topicSales: 'Satış',
      topicPsychology: 'Psikoloji',
      topicLeadership: 'Liderlik',
      watchLesson: 'Dersi Aç',
      openYoutube: 'Videoyu YouTube’da Aç',
      markDone: 'Tamamlandı İşaretle',
      completed: 'Tamamlandı',
      takeawaysLabel: 'Temel Çıkarımlar',
      instructorLabel: 'Eğitmen',
      progressLabel: 'Eğitim İlerlemesi',
    },
    contacts: {
      title: 'İletişim ve Hizmet Merkezleri',
      subtitle:
        'Antalya Akdeniz Merkezi, Kırgızistan, Kazakistan, Özbekistan ve Rusya bölge merkezleri ile doğrudan WhatsApp desteği.',
      directTitle: 'Doğrudan İletişim',
      phoneLabel: 'Telefon',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'E-posta',
      hqLabel: 'Kurumsal Genel Merkez',
      chatWhatsapp: 'WhatsApp ile Yazın',
      centersTitle: 'Ülkelere Göre Hizmet Merkezleri',
      allCountries: 'Tüm Ülkeler',
      hoursLabel: 'Çalışma Saatleri',
    },
    register: {
      title: 'GreenLeaf İş Ortağı Kaydı',
      subtitle:
        'Kişisel ID almak, F2C2C ortak fiyatlarına erişmek ve akademi eğitimlerine katılmak için başvurunuzu iletin.',
      benefitsTitle: 'F2C2C İş Ortağı Avantajları',
      benefit1: '01. Kişisel uluslararası GreenLeaf iş ortağı kimliği (ID)',
      benefit2: '02. Suzhou’daki üreticiden doğrudan iş ortağı fiyatları',
      benefit3: '03. 12 seviyeli kazanç sistemine ve oto bonus programına erişim',
      benefit4:
        '04. Türkçe, Rusça, Kırgızca, Özbekçe, Kazakça ve İngilizce akademi eğitimleri',
      defaultCountry: 'Türkiye',
      fullName: 'Ad Soyad',
      country: 'Ülke',
      city: 'Şehir',
      phone: 'Telefon / WhatsApp',
      email: 'E-posta',
      preferredLang: 'Tercih Edilen Eğitim Dili',
      sponsorCode: 'Sponsor ID (varsa)',
      goal: 'Hedefiniz (aile alışverişi, ek gelir, uluslararası ekip kurma)',
      submitBtn: 'Ortaklık Başvurusunu Gönder',
      submitting: 'Gönderiliyor...',
      successTitle: 'Başvurunuz Kaydedildi',
      successBody:
        'Bilgileriniz sisteme kaydedildi. Bölge danışmanımız en kısa sürede sizinle iletişime geçecektir.',
      refCode: 'Başvuru Kodu',
      whatsappFollowup: 'WhatsApp ile Onayla',
      newApplication: 'Yeni Başvuru Gönder',
      validationError: 'Lütfen ad soyad, ülke ve telefon/WhatsApp bilgisini doldurun.',
    },
    studio: {
      title: 'İçerik Yönetim Stüdyosu',
      subtitle:
        'Şirket bilgilerini, fotoğrafları, ürünleri, fiyatları, kampanyaları, haberleri ve iletişim bilgilerini kolayca güncelleyin.',
      saveAll: 'Değişiklikleri Kaydet',
      saving: 'Kaydediliyor...',
      saved: 'Değişiklikler sunucuya kaydedildi',
      resetDefaults: 'Varsayılana Sıfırla',
      tabCorporate: 'Kurumsal ve Oto Bonus',
      tabProducts: 'Ürünler ve Fiyatlar',
      tabPromos: 'Seyahat ve Kampanya',
      tabNews: 'Haberler',
      tabAcademy: 'Akademi',
      tabContacts: 'İletişim ve Sosyal',
      tabPartners: 'Ortak Başvuruları',
      addNew: 'Yeni Ekle',
      deleteItem: 'Sil',
      uploadPhoto: 'Fotoğraf Yükle',
      photoUrl: 'Veya Fotoğraf URL',
      noPartnersYet: 'Henüz gönderilmiş ortaklık başvurusu yok.',
      fieldName: 'Ürün Adı',
      fieldBrand: 'Marka',
      fieldCategory: 'Kategori',
      fieldPriceUsd: 'Fiyat (Som / KGS)',
      fieldPv: 'PV',
      fieldUnit: 'Birim / Hacim',
      fieldDescription: 'Açıklama',
      fieldIngredients: 'İçerik',
      fieldUsage: 'Kullanım',
      promoTypeTravel: 'Seyahat',
      promoTypePromo: 'Kampanya',
      placeholderDestination: 'Rota',
      placeholderPeriod: 'Dönem',
      placeholderConditions: 'Katılım Koşulları',
      placeholderVideoUrl: 'YouTube Bağlantısı (https://youtu.be/...)',
      corpMission: 'Kurumsal Misyon',
      corpTenet: 'Slogan',
      corpHistory: 'Tarihçe ve Üretim',
      corpVideoUrl: 'Tanıtım Videosu Bağlantısı (YouTube)',
      corpAutoBonus: 'Oto Bonus Programı Açıklaması',
      contactAuthor: 'Proje Yazarı',
      socialsHeading: 'Sosyal Medya Kanalları',
      centersHeading: 'Hizmet Merkezleri',
      placeholderCountry: 'Ülke',
      placeholderCity: 'Şehir',
      placeholderPhone: 'Telefon',
      placeholderCenterName: 'Merkez Adı',
      placeholderAddress: 'Adres',
      statusCol: 'Durum',
      statusNew: 'Yeni',
      statusContacted: 'İletişime Geçildi',
      statusOnboarded: 'Aktifleştirildi',
      brandOptSealuxe: 'Sealuxe (İsviçre)',
      brandOptCarich: 'Carich (Japonya)',
      brandOptIlife: 'iLife (Çin)',
      brandOptNilrich: 'Nilrich (Almanya)',
      brandOptKardli: 'Kardli (Japonya)',
      brandOptChaneri: 'Chaneri (Fransa)',
      brandOptMarvisia: 'Marvisia (İtalya)',
      brandOptCabevin: 'Cabevin (Fransa)',
    },
    chatbot: {
      title: 'GreenLeaf Danışmanı',
      subtitle: 'Ürünler · Pazarlama · İş Ortaklığı',
      openLabel: 'Canlı Asistan',
      closeLabel: 'Sohbeti kapat',
      clearChat: 'Yeni sohbet',
      placeholder: 'Ürünler, pazarlama planı veya kayıt hakkında sorun...',
      send: 'Gönder',
      sending: 'Yanıt hazırlanıyor...',
      greeting:
        'Merhaba! Ben GreenLeaf portalı danışmanıyım. Ürün seçimi, $400 başlangıç paketi ve $1.500 kupon programı, 12 seviyeli pazarlama planı ve hizmet merkezleri hakkında size yardımcı olabilirim.',
      quickQuestions: [
        '$400 başlangıç paketi ve $1.500 kupon şartları nelerdir?',
        'Katalogda hangi ülkelerin ürünleri ve markaları var?',
        'Nasıl iş ortağı olabilirim ve hizmet merkezleri nerede?',
      ],
      errorGeneric: 'Sunucudan yanıt alınamadı. Lütfen tekrar deneyin.',
    },
    footer: {
      rights: 'GreenLeaf Uluslararası Bilgi ve İş Ortaklığı Portalı.',
      authorLabel: 'Proje Yazarı',
      manageSite: 'Site İçeriğini Düzenle',
      verifiedNote: 'Suzhou Greenleaf Daily Commodity Co., Ltd. resmi verilerine dayanmaktadır.',
      copyrightSuffix: 'GreenLeaf Uluslararası Portalı',
    },
  },
  uz: {
    nav: {
      home: 'Bosh sahifa',
      catalog: 'Mahsulotlar',
      marketing: 'Marketing',
      academy: 'Akademiya',
      contacts: 'Aloqa',
      partnerCta: "Hamkor bo'lish",
      travel: 'Sayohat va aksiyalar',
      autobonus: 'Avtobonuslar',
      socials: 'Ijtimoiy tarmoqlar',
      studio: 'Kontentni boshqarish',
      bag: 'Buyurtma',
    },
    hero: {
      kicker: 'TAYYOR BIZNES (БИЗНЕС ПОД КЛЮЧ) · Suzhou Greenleaf Daily Commodity Co., Ltd. · F2C2C',
      title: 'Ekologik mahsulotlar va xalqaro GreenLeaf hamkorlik platformasi',
      subtitle:
        "Suchjoudagi yuqori texnologiyali ishlab chiqarish, Yevropaning Intercos va CRB ilmiy markazlari bilan hamkorlik, 12 bosqichli marketing rejasi, avtodastur va xalqaro sayohatlar.",
      primaryBtn: "Hamkor bo'lib ro'yxatdan o'tish",
      secondaryBtn: 'Mahsulotlar katalogi',
      statFounded: '1998-yildan beri ilmiy asos',
      statCampus: '106 800 m² sanoat parki',
      statInvestment: '$68M ishlab chiqarish sarmoyasi',
      statLicense: "2016-yil to'g'ridan-to'g'ri savdo litsenziyasi",
    },
    home: {
      missionLabel: 'Korporatsiya missiyasi va falsafasi',
      historyTitle: 'Tarix, ishlab chiqarish va xalqaro faoliyat',
      rdTitle: 'Ilm-fan va sifat nazorati',
      modelTitle: 'F2C2C biznes modeli',
      regionsTitle: 'Xalqaro qamrov',
      certificatesLabel: 'Jahon sifat sertifikatlari',
      assortmentLabel: 'Korporatsiya assortimenti',
      partnerCountriesTitle: 'Xalqaro buyurtmachilar bilan 20+ yillik hamkorlik',
      officialCountSuffix: 'rasman dunyoning {count} mamlakati',
      videoKicker: 'GreenLeaf korporatsiyasi video taqdimoti',
      videoTitle: 'Ishlab chiqarish, mahsulotlar va biznes imkoniyatlari bilan tanishing',
      videoDesc:
        'GreenLeaf korporatsiyasi miqyosi, ekologik mahsulotlari va hamkorlik modelining afzalliklari haqida umumiy video taqdimotni tomosha qiling.',
      watchYoutube: "YouTube'da tomosha qilish",
      coverageKicker: 'Xalqaro miqyos · Rasmiy faoliyat',
      coverageTitle: 'GreenLeaf korporatsiyasi rasman dunyoning {count} mamlakatida faoliyat yuritadi',
      countrySearchPlaceholder: 'Mamlakatni izlash...',
      familyKicker: "GreenLeaf Family · Tayyor biznes (BIZNES POD KLYUCH) · Vositachilarsiz to'g'ridan-to'g'ri ishlab chiqarish",
      familyTitle: 'Dunyoning 6 mamlakati mahsulotlari va 20 dan ortiq brendlar',
      familySubtitle:
        'Ekologik biologik parchalanadigan qadoqda ishlab chiqaruvchi narxidagi premium sifatli mahsulotlar.',
      featuredProductsTitle: 'Asosiy mahsulot yoʻnalishlari',
      featuredProductsSub:
        'ISO9001, GMP va Halol standartlari asosida sertifikatlangan kundalik eko-mahsulotlar.',
      viewAllCatalog: "To'liq katalogni ko'rish",
      newsTitle: 'Yangiliklar va eʼlonlar',
      newsSub: "Korporatsiya voqealari, yangi mahsulotlar va mintaqaviy yangiliklar.",
      quickLinksTitle: 'GreenLeaf imkoniyatlar ekotizimi',
      ecoMarketingDesc: '12 daraja · F2C2C · kalkulyator',
      ecoTravelDesc: 'Suchjou · Antaliya · aksiyalar',
      ecoAutobonusDesc: 'Shartlar · direktorlik mukofotlari',
      ecoAcademyDesc: 'Marketing · savdo · liderlik',
      ecoSocialsDesc: 'Instagram · TikTok · Telegram · YouTube',
      ecoContactsDesc: 'Bishkek · Olmaota · Toshkent · Antaliya',
    },
    marketing: {
      title: 'GreenLeaf marketing rejasi',
      subtitle:
        "Kuyib ketmaydigan jamg'ariluvchi binar va chiziqli gibrid tizim, faol bonuslar hamda 12 chuqurlik darajasigacha passiv daromad.",
      pillarsTitle: 'Mukofotlash mexanizmi',
      activeIncome: 'Faol daromad',
      activeIncomeDesc:
        'Shaxsiy tavsiyalar, yangi F2C2C hamkorlarni ulash, start paketlari va mahsulotlardan chakana marja uchun mukofot.',
      passiveIncome: 'Passiv daromad (12 daraja)',
      passiveIncomeDesc:
        'Kundalik talab mahsulotlarining (Sealuxe, Carich, iLife) qayta xaridlaridan tuzilmaning 12 darajasigacha muntazam foiz.',
      hybridModel: "Jamg'ariluvchi binar",
      hybridModelDesc:
        "Binar + Klassika, kombinatsiyalangan tarmoq marketing rejasi. Tarmoqlardagi aylanma kuyib ketmaydi va noldan boshlamasdan o'sish imkonini beradi.",
      starterKicker: 'Tayyor biznes · Biznesni boshlash · Oʻzini oqlash va vaucher dasturi',
      starterEntryLabel: 'Kirish',
      starterVoucherLabel: 'Vaucher',
      starterDiscountLabel: 'Vaucher boʻyicha mahsulotlarga chegirma',
      starterCashbackLabel: 'Qoʻshimcha keshbek',
      highlightsTitle: 'GreenLeaf marketing rejasining afzalliklari',
      highlightsMeta: '10 xil daromad · 3 tasi har kuni · PV boʻyicha 50-darajagacha',
      levelsTitle: "12 darajali chuqur to'lovlar jadvali",
      colLevel: 'Daraja',
      colQualification: 'Kvalifikatsiya',
      colDepthRate: 'Ulush',
      colIncomeType: 'Daromad turi',
      colNotes: 'Hisoblash xususiyatlari',
      qualificationsTitle: 'Hamkor darajalari va imtiyozlar',
      calcTitle: 'Hamkor daromadi kalkulyatori (taxminiy)',
      calcSub:
        "Shaxsiy PV hajmi, kichik tarmoq aylanmasi va faol hamkorlar soniga ko'ra daromadni hisoblang.",
      calcPersonalPv: 'Shaxsiy xarid hajmi (PV / oy)',
      calcMinorBranchPv: 'Kichik tarmoq aylanmasi (PV / oy)',
      calcActivePartners: '12 darajadagi faol hamkorlar',
      calcEstimatedIncome: 'Taxminiy oylik bonus',
      calcEstimatedAnnual: '12 oylik prognoz',
      calcDisclaimer:
        "Hisob-kitob tanishtiruv xarakteriga ega. Aniq PV koeffitsientlari hududingizdagi rasmiy GreenLeaf nizomi bilan belgilanadi.",
      typeActive: 'Faol',
      typePassive: 'Passiv',
      typeHybrid: 'Aralash',
    },
    catalog: {
      title: 'GreenLeaf korporatsiyasi mahsulotlar katalogi',
      subtitle:
        'Sealuxe premium kosmetikasi, Carich organik bambuk va ogʻiz parvarishi, iLife ekologik uy tozalash vositalari va salomatlik mahsulotlari.',
      originSummary:
        'Dunyoning olti mamlakati mahsulotlari: Shveytsariya, Yaponiya, Italiya, Fransiya, Xitoy, Germaniya · 20 dan ortiq brend',
      certificatesLabel: 'Sertifikatlar',
      searchPlaceholder: 'Nomi, brendi yoki tarkibi boʻyicha qidirish...',
      allCategories: 'Barcha toifalar',
      inStock: 'Mavjud',
      outOfStock: 'Buyurtma asosida',
      detailsBtn: 'Tarkibi va qoʻllash',
      addToBagBtn: 'Tanlash',
      ingredientsLabel: 'Tarkibi va faol moddalar',
      usageLabel: "Qo'llash usuli",
      unitLabel: 'Hajmi / qadogʻi',
      bagTitle: 'Mahsulot buyurtmasi',
      bagEmpty:
        "PV hisoblash va xizmat ko'rsatish markazi orqali buyurtma berish uchun mahsulot qo'shing.",
      bagTotal: 'Jami summa',
      bagSendOrder: 'WhatsApp orqali yuborish',
      close: 'Yopish',
    },
    travel: {
      title: 'Sayohatlar va aksiyalar',
      subtitle:
        "Suchjoudagi bosh ofisga kvalifikatsion safarlar, xalqaro anjumanlar va amaldagi aksiyalar.",
      conditionsLabel: 'Ishtirok etish shartlari',
      destinationLabel: 'Yoʻnalish',
      periodLabel: 'Muddat',
      typeTravel: 'Korporativ sayohat',
      typePromo: 'Amaldagi aksiya',
      applyBtn: 'Ishtirok etish uchun ariza',
    },
    autobonus: {
      title: 'Avtobonuslar va yetakchilik mukofotlari',
      subtitle:
        "Barqaror xalqaro tuzilmalar qurayotgan menejer va direktorlar uchun GreenLeaf avtomobil dasturi.",
      requirementsTitle: 'Avtobonus olishning rasmiy shartlari',
      tiersTitle: "Avtodastur bosqichlari va qo'shimcha bonuslar",
      tierCol: 'Kvalifikatsiya',
      vehicleCol: 'Mukofot toifasi',
      reqCol: 'Kvalifikatsiya sharti',
      extraCol: "Qo'shimcha mukofot",
      ctaTitle: "Avtobonus sari yo'l boshlashga tayyormisiz?",
      ctaBtn: "Dasturga ro'yxatdan o'tish",
    },
    socials: {
      title: 'Rasmiy ijtimoiy tarmoqlar',
      subtitle:
        'Mahsulot sharhlari, marketing darslari, sayohat hisobotlari va jonli efirlar 6 ta platformada.',
      visitChannel: "Kanalga o'tish",
      copyHandle: 'Nusxalash',
      copied: 'Nusxalandi',
    },
    academy: {
      title: "GreenLeaf o'quv akademiyasi",
      subtitle:
        "Yangi hamkorlar va yetakchilar uchun tizimli bilimlar: marketing, mahsulot, savdo, psixologiya va liderlik.",
      allTopics: 'Barcha modullar',
      topicMarketing: 'Marketing',
      topicProduct: 'Mahsulot',
      topicSales: 'Savdo',
      topicPsychology: 'Psixologiya',
      topicLeadership: 'Liderlik',
      watchLesson: 'Darsni ochish',
      openYoutube: "Videoni YouTube'da ochish",
      markDone: 'Bajarildi deb belgilash',
      completed: 'Oʻrganildi',
      takeawaysLabel: 'Asosiy xulosalar',
      instructorLabel: 'Spiker',
      progressLabel: "O'qish jarayoni",
    },
    contacts: {
      title: "Aloqa va xizmat ko'rsatish markazlari",
      subtitle:
        "O'zbekiston, Qirg'iziston, Qozog'iston, Turkiya va Rossiyadagi markazlar manzili hamda WhatsApp yordami.",
      directTitle: "To'g'ridan-to'g'ri aloqa",
      phoneLabel: 'Telefon',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Elektron pochta',
      hqLabel: 'Korporatsiya bosh ofisi',
      chatWhatsapp: 'WhatsAppda yozish',
      centersTitle: "Mamlakatlar bo'yicha xizmat markazlari",
      allCountries: 'Barcha mamlakatlar',
      hoursLabel: 'Ish vaqti',
    },
    register: {
      title: "GreenLeaf hamkorini ro'yxatdan o'tkazish",
      subtitle:
        "Shaxsiy ID olish, F2C2C narxlaridan foydalanish va akademiyada o'qish uchun ariza qoldiring.",
      benefitsTitle: 'F2C2C hamkorining afzalliklari',
      benefit1: '01. GreenLeaf hamkorining shaxsiy xalqaro ID raqami',
      benefit2: "02. Suchjoudagi ishlab chiqaruvchidan to'g'ridan-to'g'ri hamkorlik narxlari",
      benefit3: '03. 12 darajali mukofotlash tizimi va avtobonusga kirish',
      benefit4:
        "04. O'zbek, rus, qirg'iz, turk, qozoq va ingliz tillarida akademiya ta'limi",
      defaultCountry: "O'zbekiston",
      fullName: 'Ism va familiya',
      country: 'Mamlakat',
      city: 'Shahar',
      phone: 'Telefon / WhatsApp',
      email: 'Elektron pochta',
      preferredLang: "Ta'lim tili",
      sponsorCode: 'Ustoz ID raqami (agar mavjud boʻlsa)',
      goal: 'Maqsadingiz (oila uchun xarid, qoʻshimcha daromad, tarmoq qurish)',
      submitBtn: 'Hamkorlik arizasini yuborish',
      submitting: 'Yuborilmoqda...',
      successTitle: 'Arizangiz muvaffaqiyatli qabul qilindi',
      successBody:
        "Ma'lumotlaringiz saqlandi. Mintaqaviy kurator tez orada siz bilan bog'lanadi.",
      refCode: 'Ariza raqami',
      whatsappFollowup: 'WhatsApp orqali tasdiqlash',
      newApplication: 'Yana ariza yuborish',
      validationError: "Iltimos, ism-familiya, mamlakat va telefon/WhatsApp raqamini kiriting.",
    },
    studio: {
      title: 'Kontentni boshqarish studiyasi',
      subtitle:
        "Kompaniya ma'lumotlari, fotosuratlar, mahsulotlar, narxlar, aksiyalar, yangiliklar va aloqalarni mustaqil yangilang.",
      saveAll: "O'zgarishlarni saqlash",
      saving: 'Saqlanmoqda...',
      saved: "O'zgarishlar serverda saqlandi",
      resetDefaults: 'Asl holiga qaytarish',
      tabCorporate: 'Kompaniya va avtobonus',
      tabProducts: 'Mahsulot va narxlar',
      tabPromos: 'Sayohat va aksiyalar',
      tabNews: 'Yangiliklar',
      tabAcademy: 'Akademiya',
      tabContacts: 'Aloqa va tarmoqlar',
      tabPartners: 'Hamkor arizalari',
      addNew: "Yangi qo'shish",
      deleteItem: "O'chirish",
      uploadPhoto: 'Rasm yuklash',
      photoUrl: 'Yoki rasm havolasi',
      noPartnersYet: "Hozircha hamkorlik arizalari yo'q.",
      fieldName: 'Nomi',
      fieldBrand: 'Brend',
      fieldCategory: 'Toifa',
      fieldPriceUsd: 'Narxi (som)',
      fieldPv: 'PV',
      fieldUnit: 'Hajmi / qadoq',
      fieldDescription: 'Tavsif',
      fieldIngredients: 'Tarkibi',
      fieldUsage: "Qo'llanilishi",
      promoTypeTravel: 'Sayohat',
      promoTypePromo: 'Aksiya',
      placeholderDestination: "Yo'nalish",
      placeholderPeriod: 'Muddat',
      placeholderConditions: 'Ishtirok shartlari',
      placeholderVideoUrl: 'YouTube havolasi (https://youtu.be/...)',
      corpMission: 'Korporatsiya missiyasi',
      corpTenet: 'Shior',
      corpHistory: 'Tarix va ishlab chiqarish',
      corpVideoUrl: 'Video taqdimot havolasi (YouTube)',
      corpAutoBonus: 'Avtobonus dasturi tavsifi',
      contactAuthor: 'Loyiha muallifi',
      socialsHeading: 'Ijtimoiy tarmoqlar',
      centersHeading: 'Xizmat markazlari',
      placeholderCountry: 'Mamlakat',
      placeholderCity: 'Shahar',
      placeholderPhone: 'Telefon',
      placeholderCenterName: 'Markaz nomi',
      placeholderAddress: 'Manzil',
      statusCol: 'Holat',
      statusNew: 'Yangi',
      statusContacted: "Bog'lanildi",
      statusOnboarded: 'Faollashtirildi',
      brandOptSealuxe: 'Sealuxe (Shveytsariya)',
      brandOptCarich: 'Carich (Yaponiya)',
      brandOptIlife: 'iLife (Xitoy)',
      brandOptNilrich: 'Nilrich (Germaniya)',
      brandOptKardli: 'Kardli (Yaponiya)',
      brandOptChaneri: 'Chaneri (Fransiya)',
      brandOptMarvisia: 'Marvisia (Italiya)',
      brandOptCabevin: 'Cabevin (Fransiya)',
    },
    chatbot: {
      title: 'GreenLeaf Maslahatchisi',
      subtitle: 'Mahsulotlar · Marketing · Hamkorlik',
      openLabel: 'Onlayn yordamchi',
      closeLabel: 'Chatni yopish',
      clearChat: 'Yangi suhbat',
      placeholder: "Mahsulotlar, marketing reja yoki ro'yxatdan o'tish haqida so'rang...",
      send: 'Yuborish',
      sending: 'Javob tayyorlanmoqda...',
      greeting:
        "Assalomu alaykum! Men GreenLeaf portali maslahatchisiman. Mahsulot tanlash, $400 start paketi va $1,500 vaucher shartlari, 12 darajali marketing rejasi hamda xizmat markazlari bo'yicha yordam beraman.",
      quickQuestions: [
        '$400 paket va $1,500 vaucher dasturi qanday ishlaydi?',
        'Katalogda qaysi davlatlarning mahsulotlari va brendlari bor?',
        "Qanday hamkor bo'lish mumkin va xizmat markazlari qayerda?",
      ],
      errorGeneric: "Serverdan javob olib bo'lmadi. Iltimos, qayta urinib ko'ring.",
    },
    footer: {
      rights: 'GreenLeaf xalqaro axborot va hamkorlik portali.',
      authorLabel: 'Loyiha muallifi',
      manageSite: 'Sayt kontentini tahrirlash',
      verifiedNote: "Suzhou Greenleaf Daily Commodity Co., Ltd. rasmiy ma'lumotlari asosida.",
      copyrightSuffix: 'GreenLeaf xalqaro portali',
    },
  },
  kk: {
    nav: {
      home: 'Басты бет',
      catalog: 'Өнімдер',
      marketing: 'Маркетинг',
      academy: 'Оқыту',
      contacts: 'Байланыс',
      partnerCta: 'Серіктес болу',
      travel: 'Саяхат және акциялар',
      autobonus: 'Автобонустар',
      socials: 'Әлеуметтік желі',
      studio: 'Контентті басқару',
      bag: 'Себет',
    },
    hero: {
      kicker: 'ДАЙЫН БИЗНЕС (БИЗНЕС ПОД КЛЮЧ) · Suzhou Greenleaf Daily Commodity Co., Ltd. · F2C2C',
      title: 'Экологиялық өнімдер және GreenLeaf халықаралық серіктестік платформасы',
      subtitle:
        'Сучжоудағы жоғары технологиялық өндіріс, еуропалық Intercos және CRB ғылыми орталықтарымен серіктестік, 12 деңгейлі маркетинг-жоспар, автобағдарлама және әлемдік саяхаттар.',
      primaryBtn: 'Серіктес ретінде тіркелу',
      secondaryBtn: 'Өнімдер каталогы',
      statFounded: '1998 жылдан бергі ғылыми негіз',
      statCampus: '106 800 м² индустриалды парк',
      statInvestment: '$68M өндірістік инвестиция',
      statLicense: '2016 ж. тікелей сату лицензиясы',
    },
    home: {
      missionLabel: 'Корпорация миссиясы мен философиясы',
      historyTitle: 'Тарихы, өндірісі және халықаралық қызметі',
      rdTitle: 'Ғылым және сапа бақылауы',
      modelTitle: 'F2C2C бизнес-моделі',
      regionsTitle: 'Халықаралық қамту',
      certificatesLabel: 'Әлемдік сапа сертификаттары',
      assortmentLabel: 'Корпорация ассортименті',
      partnerCountriesTitle: 'Халықаралық тапсырыс берушілермен 20+ жылдық серіктестік',
      officialCountSuffix: 'ресми түрде әлемнің {count} елі',
      videoKicker: 'GreenLeaf корпорациясының бейнетаныстырылымы',
      videoTitle: 'Өндіріс, өнімдер және бизнес мүмкіндіктерімен танысу',
      videoDesc:
        'GreenLeaf корпорациясының ауқымы, экологиялық өнімдері және серіктестік моделінің артықшылықтары туралы шолу бейнесін қараңыз.',
      watchYoutube: 'YouTube-тан көру',
      coverageKicker: 'Халықаралық ауқым · Ресми қатысу',
      coverageTitle: 'GreenLeaf корпорациясы ресми түрде әлемнің {count} елінде жұмыс істейді',
      countrySearchPlaceholder: 'Елді іздеу...',
      familyKicker: 'GreenLeaf Family · Дайын бизнес-модель (БИЗНЕС ПОД КЛЮЧ) · Делдалсыз тікелей өндіріс',
      familyTitle: 'Әлемнің 6 елінің өнімдері және 20-дан астам бренд',
      familySubtitle:
        'Экологиялық биоыдырайтын қаптамадағы өндіруші бағасымен премиум сапалы тауарлар.',
      featuredProductsTitle: 'Негізгі өнім желілері',
      featuredProductsSub:
        'ISO9001, GMP және Халал стандарттары бойынша сертификатталған күнделікті эко-тауарлар.',
      viewAllCatalog: 'Барлық каталогты ашу',
      newsTitle: 'Жаңалықтар мен жаңартулар',
      newsSub: 'Корпорация оқиғалары, жаңа өнімдер және өңірлік жаңалықтар.',
      quickLinksTitle: 'GreenLeaf мүмкіндіктер экожүйесі',
      ecoMarketingDesc: '12 деңгей · F2C2C · калькулятор',
      ecoTravelDesc: 'Сучжоу · Анталья · промоакциялар',
      ecoAutobonusDesc: 'Шарттар · директорлық марапаттар',
      ecoAcademyDesc: 'Маркетинг · сату · көшбасшылық',
      ecoSocialsDesc: 'Instagram · TikTok · Telegram · YouTube',
      ecoContactsDesc: 'Бішкек · Алматы · Ташкент · Анталья',
    },
    marketing: {
      title: 'GreenLeaf маркетинг-жоспары',
      subtitle:
        'Ай сайын жойылмай жинақталатын бинарлық-сызықтық гибридті жүйе, белсенді бонустар және 12 деңгей тереңдікке дейінгі пассивті табыс.',
      pillarsTitle: 'Сыйақы механикасы',
      activeIncome: 'Белсенді табыс',
      passiveIncome: 'Пассивті табыс (12 деңгей)',
      hybridModel: 'Жинақтаушы бинар',
      activeIncomeDesc:
        'Жеке ұсыныстар, жаңа F2C2C серіктестерін қосу, бастапқы топтамалар және өнімдерден түсетін бөлшек маржа үшін сыйақы.',
      passiveIncomeDesc:
        'Күнделікті сұраныстағы тауарларды (Sealuxe, Carich, iLife) қайта сатып алудан құрылымның 12 деңгейіне дейінгі тұрақты пайыз.',
      hybridModelDesc:
        'Бинар + Классика, біріктірілген өрмекші маркетинг-жоспар. Тармақтардағы тауар айналымы жойылмайды және нөлден бастамай өсуге мүмкіндік береді.',
      starterKicker: 'Дайын бизнес · Бизнесті бастау · Өтелімділік және ваучерлік бағдарлама',
      starterEntryLabel: 'Кіру',
      starterVoucherLabel: 'Ваучер',
      starterDiscountLabel: 'Ваучер бойынша өнімге жеңілдік',
      starterCashbackLabel: 'Қосымша кэшбэк',
      highlightsTitle: 'GreenLeaf маркетинг-жоспарының артықшылықтары',
      highlightsMeta: 'Табыстың 10 түрі · 3 күн сайын · PV бойынша 50-деңгейге дейін',
      levelsTitle: '12 деңгейлі тереңдік төлемдері кестесі',
      colLevel: 'Деңгей',
      colQualification: 'Біліктілік',
      colDepthRate: 'Мөлшерлеме',
      colIncomeType: 'Табыс түрі',
      colNotes: 'Есептеу ерекшеліктері',
      qualificationsTitle: 'Серіктес біліктіліктері мен мәртебелері',
      calcTitle: 'Серіктес табысының калькуляторы (болжам)',
      calcSub:
        'Жеке PV көлемі, кіші тармақ айналымы және белсенді серіктестер саны бойынша ықтимал сыйақыны есептеңіз.',
      calcPersonalPv: 'Жеке сатып алу көлемі (PV / ай)',
      calcMinorBranchPv: 'Кіші тармақ айналымы (PV / ай)',
      calcActivePartners: '12 деңгейдегі белсенді серіктестер',
      calcEstimatedIncome: 'Болжалды айлық бонус',
      calcEstimatedAnnual: '12 айлық болжам',
      calcDisclaimer:
        'Есептеу ақпараттық сипатқа ие. Нақты PV коэффициенттері сіздің өңіріңіздегі ресми GreenLeaf регламентімен анықталады.',
      typeActive: 'Белсенді',
      typePassive: 'Пассивті',
      typeHybrid: 'Аралас',
    },
    catalog: {
      title: 'GreenLeaf корпорациясының өнімдер каталогы',
      subtitle:
        'Sealuxe премиум косметикасы, Carich органикалық күтімі, iLife биоыдырайтын үй тазалау құралдары және денсаулық өнімдері.',
      originSummary:
        'Әлемнің алты елінің өнімдері: Швейцария, Жапония, Италия, Франция, Қытай, Германия · 20-дан астам бренд',
      certificatesLabel: 'Сертификаттар',
      searchPlaceholder: 'Атауы, бренді немесе құрамы бойынша іздеу...',
      allCategories: 'Барлық санаттар',
      inStock: 'Қоймада бар',
      outOfStock: 'Тапсырыспен',
      detailsBtn: 'Құрамы мен қолданылуы',
      addToBagBtn: 'Таңдау',
      ingredientsLabel: 'Құрамы мен белсенді компоненттері',
      usageLabel: 'Қолдану тәсілі',
      unitLabel: 'Көлемі / қаптамасы',
      bagTitle: 'Өнімге өтінім',
      bagEmpty:
        'PV есептеу және сервис орталығы арқылы тапсырыс беру үшін өнім қосыңыз.',
      bagTotal: 'Жалпы сома',
      bagSendOrder: 'WhatsApp арқылы жіберу',
      close: 'Жабу',
    },
    travel: {
      title: 'Саяхаттар және промоакциялар',
      subtitle:
        'Сучжоудағы бас кеңсеге біліктілік сапарлары, халықаралық конференциялар және қолданыстағы акциялар.',
      conditionsLabel: 'Қатысу шарттары',
      destinationLabel: 'Бағыт',
      periodLabel: 'Кезең',
      typeTravel: 'Корпоративтік саяхат',
      typePromo: 'Белсенді промоакция',
      applyBtn: 'Қатысуға өтінім беру',
    },
    autobonus: {
      title: 'Автобонустар және көшбасшылық марапаттар',
      subtitle:
        'Тұрақты халықаралық құрылым құрған менеджерлер мен директорларға арналған GreenLeaf автобағдарламасы.',
      requirementsTitle: 'Автобонус алудың ресми шарттары',
      tiersTitle: 'Автобағдарлама деңгейлері және қосымша сыйақылар',
      tierCol: 'Біліктілік',
      vehicleCol: 'Сыйақы класы',
      reqCol: 'Біліктілік шарты',
      extraCol: 'Қосымша бонус',
      ctaTitle: 'Автобонусқа жол бастауға дайынсыз ба?',
      ctaBtn: 'Бағдарламаға тіркелу',
    },
    socials: {
      title: 'Ресми әлеуметтік желілер',
      subtitle:
        'Өнім шолулары, маркетинг сабақтары, сапар есептері және тікелей эфирлер барлық 6 платформада.',
      visitChannel: 'Арнаға өту',
      copyHandle: 'Көшіру',
      copied: 'Көшірілді',
    },
    academy: {
      title: 'GreenLeaf оқыту академиясы',
      subtitle:
        'Жаңа серіктестер мен көшбасшыларға арналған жүйелі білім: маркетинг, өнім, сату, психология және көшбасшылық.',
      allTopics: 'Барлық модульдер',
      topicMarketing: 'Маркетинг',
      topicProduct: 'Өнімдер',
      topicSales: 'Сату',
      topicPsychology: 'Психология',
      topicLeadership: 'Көшбасшылық',
      watchLesson: 'Сабақты ашу',
      openYoutube: 'Бейнені YouTube-та ашу',
      markDone: 'Оқылды деп белгілеу',
      completed: 'Оқылды',
      takeawaysLabel: 'Сабақтың негізгі қорытындылары',
      instructorLabel: 'Спикер',
      progressLabel: 'Оқу үлгерімі',
    },
    contacts: {
      title: 'Байланыс және сервис орталықтары',
      subtitle:
        'Қазақстан, Қырғызстан, Өзбекстан, Түркия және Ресейдегі өңірлік орталықтар мен тікелей WhatsApp қолдауы.',
      directTitle: 'Тікелей байланыс',
      phoneLabel: 'Телефон',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Электрондық пошта',
      hqLabel: 'Корпорацияның бас кеңсесі',
      chatWhatsapp: 'WhatsApp-қа жазу',
      centersTitle: 'Елдер бойынша сервис орталықтары',
      allCountries: 'Барлық елдер',
      hoursLabel: 'Жұмыс уақыты',
    },
    register: {
      title: 'GreenLeaf серіктесін тіркеу',
      subtitle:
        'Жеке ID алу, F2C2C бағаларына қол жеткізу және академияда оқу үшін өтінім қалдырыңыз.',
      benefitsTitle: 'F2C2C серіктесінің артықшылықтары',
      benefit1: '01. GreenLeaf серіктесінің жеке халықаралық ID нөмірі',
      benefit2: '02. Сучжоудағы өндірушіден тікелей серіктестік бағалар',
      benefit3: '03. 12 деңгейлі сыйақы жүйесі мен автобонусқа қол жеткізу',
      benefit4:
        '04. Орыс, қырғыз, түрік, өзбек, қазақ және ағылшын тілдерінде академияда оқу',
      defaultCountry: 'Қазақстан',
      fullName: 'Аты-жөні',
      country: 'Ел',
      city: 'Қала',
      phone: 'Телефон / WhatsApp',
      email: 'Электрондық пошта',
      preferredLang: 'Оқу тілі',
      sponsorCode: 'Тәлімгер ID нөмірі (болса)',
      goal: 'Мақсатыңыз (отбасы үшін сатып алу, қосымша табыс, команда құру)',
      submitBtn: 'Серіктес өтінімін жіберу',
      submitting: 'Жіберілуде...',
      successTitle: 'Өтінім сәтті тіркелді',
      successBody:
        'Деректеріңіз сақталды. Өңірлік куратор сізбен байланысып, серіктес нөмірін белсендіреді.',
      refCode: 'Өтінім нөмірі',
      whatsappFollowup: 'WhatsApp арқылы растау',
      newApplication: 'Тағы өтінім жіберу',
      validationError: 'Аты-жөніңізді, елді және телефон/WhatsApp нөмірін толтырыңыз.',
    },
    studio: {
      title: 'Контентті басқару студиясы',
      subtitle:
        'Компания ақпаратын, фотосуреттерді, тауарларды, бағаларды, акцияларды, жаңалықтарды және байланыстарды өзіңіз жаңартыңыз.',
      saveAll: 'Өзгерістерді сақтау',
      saving: 'Сақталуда...',
      saved: 'Өзгерістер серверде сақталды',
      resetDefaults: 'Бастапқы қалпына келтіру',
      tabCorporate: 'Компания және автобонус',
      tabProducts: 'Тауарлар мен бағалар',
      tabPromos: 'Саяхат және акциялар',
      tabNews: 'Жаңалықтар',
      tabAcademy: 'Академия',
      tabContacts: 'Байланыс және желілер',
      tabPartners: 'Серіктес өтінімдері',
      addNew: 'Жаңасын қосу',
      deleteItem: 'Жою',
      uploadPhoto: 'Фото жүктеу',
      photoUrl: 'Немесе фото сілтемесі',
      noPartnersYet: 'Әзірге серіктес өтінімдері жоқ.',
      fieldName: 'Атауы',
      fieldBrand: 'Бренд',
      fieldCategory: 'Санат',
      fieldPriceUsd: 'Бағасы (сом)',
      fieldPv: 'PV',
      fieldUnit: 'Көлемі / қаптамасы',
      fieldDescription: 'Сипаттама',
      fieldIngredients: 'Құрамы',
      fieldUsage: 'Қолданылуы',
      promoTypeTravel: 'Саяхат',
      promoTypePromo: 'Промоакция',
      placeholderDestination: 'Бағыт',
      placeholderPeriod: 'Кезең',
      placeholderConditions: 'Қатысу шарттары',
      placeholderVideoUrl: 'YouTube сілтемесі (https://youtu.be/...)',
      corpMission: 'Корпорация миссиясы',
      corpTenet: 'Ұран',
      corpHistory: 'Тарихы және өндірісі',
      corpVideoUrl: 'Бейнетаныстырылым сілтемесі (YouTube)',
      corpAutoBonus: 'Автобонус бағдарламасының сипаттамасы',
      contactAuthor: 'Жоба авторы',
      socialsHeading: 'Әлеуметтік желілер',
      centersHeading: 'Сервис орталықтары',
      placeholderCountry: 'Ел',
      placeholderCity: 'Қала',
      placeholderPhone: 'Телефон',
      placeholderCenterName: 'Орталық атауы',
      placeholderAddress: 'Мекенжайы',
      statusCol: 'Мәртебе',
      statusNew: 'Жаңа',
      statusContacted: 'Байланыс орнатылды',
      statusOnboarded: 'Белсендірілді',
      brandOptSealuxe: 'Sealuxe (Швейцария)',
      brandOptCarich: 'Carich (Жапония)',
      brandOptIlife: 'iLife (Қытай)',
      brandOptNilrich: 'Nilrich (Германия)',
      brandOptKardli: 'Kardli (Жапония)',
      brandOptChaneri: 'Chaneri (Франция)',
      brandOptMarvisia: 'Marvisia (Италия)',
      brandOptCabevin: 'Cabevin (Франция)',
    },
    chatbot: {
      title: 'GreenLeaf кеңесшісі',
      subtitle: 'Өнімдер · Маркетинг · Серіктестік',
      openLabel: 'Онлайн көмекші',
      closeLabel: 'Чатты жабу',
      clearChat: 'Жаңа диалог',
      placeholder: 'Өнімдер, маркетинг-жоспар немесе тіркелу туралы сұраңыз...',
      send: 'Жіберу',
      sending: 'Жауап дайындалуда...',
      greeting:
        'Сәлеметсіз бе! Мен GreenLeaf порталының кеңесшісімін. Өнім таңдауға, $400 бастапқы пакет пен $1,500 ваучер шарттарына, 12 деңгейлі маркетинг-жоспарға және сервис орталықтары бойынша көмектесемін.',
      quickQuestions: [
        '$400 пакетке кіру және $1,500 ваучер шарттары қандай?',
        'Каталогта қай елдердің өнімдері мен брендтері бар?',
        'Серіктес болып қалай тіркелемін және сервис орталықтары қайда?',
      ],
      errorGeneric: 'Серверден жауап алу мүмкін болмады. Қайталап көріңіз.',
    },
    footer: {
      rights: 'GreenLeaf халықаралық ақпараттық-серіктестік порталы.',
      authorLabel: 'Жоба авторы',
      manageSite: 'Сайт контентін өңдеу',
      verifiedNote: 'Suzhou Greenleaf Daily Commodity Co., Ltd. ресми деректеріне негізделген.',
      copyrightSuffix: 'GreenLeaf халықаралық порталы',
    },
  },
  en: {
    nav: {
      home: 'Home',
      catalog: 'Products',
      marketing: 'Marketing',
      academy: 'Academy',
      contacts: 'Contacts',
      partnerCta: 'Become Partner',
      travel: 'Travel & Promos',
      autobonus: 'Auto Bonus',
      socials: 'Social Media',
      studio: 'Content Studio',
      bag: 'Request Bag',
    },
    hero: {
      kicker: 'TURNKEY BUSINESS · Suzhou Greenleaf Daily Commodity Co., Ltd. · F2C2C',
      title: 'Ecological Products & International Partnership Platform by GreenLeaf',
      subtitle:
        'High-tech Suzhou industrial park, R&D collaborations with Intercos Italy and CRB Switzerland, 12-level hybrid marketing plan, auto reward program, and global leadership travel.',
      primaryBtn: 'Partner Registration',
      secondaryBtn: 'Product Catalog',
      statFounded: 'R&D roots since 1998',
      statCampus: '106,800 m² industrial park',
      statInvestment: '$68M manufacturing investment',
      statLicense: '2016 direct selling license',
    },
    home: {
      missionLabel: 'Corporate Mission & Philosophy',
      historyTitle: 'History, Manufacturing & Global Operations',
      rdTitle: 'Science & Quality Standards',
      modelTitle: 'F2C2C Business Model',
      regionsTitle: 'International Footprint',
      certificatesLabel: 'Global Quality Certifications',
      assortmentLabel: 'Corporate Product Assortment',
      partnerCountriesTitle: '20+ Years of Cooperation with International Clients',
      officialCountSuffix: 'officially {count} countries worldwide',
      videoKicker: 'GreenLeaf Corporate Video Presentation',
      videoTitle: 'Explore Manufacturing, Products, and Business Opportunities',
      videoDesc:
        'Watch an overview presentation on the global scale of GreenLeaf Corporation, eco-friendly products, and partner advantages.',
      watchYoutube: 'Watch on YouTube',
      coverageKicker: 'Global Scale · Official Presence',
      coverageTitle: 'GreenLeaf Corporation Officially Operates in {count} Countries Worldwide',
      countrySearchPlaceholder: 'Search country...',
      familyKicker: 'GreenLeaf Family · Turnkey Business Model · Direct Manufacturing',
      familyTitle: 'Products from 6 Countries and Over 20 Brands',
      familySubtitle:
        'Premium quality essentials at factory-direct pricing in biodegradable eco-packaging.',
      featuredProductsTitle: 'Core Product Collections',
      featuredProductsSub:
        'Daily essentials certified under ISO9001, GMP, and Halal quality standards.',
      viewAllCatalog: 'View Full Catalog',
      newsTitle: 'News & Announcements',
      newsSub: 'Corporate updates, product launches, and regional logistics news.',
      quickLinksTitle: 'GreenLeaf Opportunity Ecosystem',
      ecoMarketingDesc: '12 levels · F2C2C · calculator',
      ecoTravelDesc: 'Suzhou · Antalya · promotions',
      ecoAutobonusDesc: 'Requirements · director rewards',
      ecoAcademyDesc: 'Marketing · sales · leadership',
      ecoSocialsDesc: 'Instagram · TikTok · Telegram · YouTube',
      ecoContactsDesc: 'Bishkek · Almaty · Tashkent · Antalya',
    },
    marketing: {
      title: 'GreenLeaf Marketing Plan',
      subtitle:
        'Hybrid binary and classic linear compensation with non-expiring cumulative volume, active bonuses, and passive depth income across 12 levels.',
      pillarsTitle: 'Compensation Architecture',
      activeIncome: 'Active Income',
      activeIncomeDesc:
        'Rewards for personal referrals, onboarding new F2C2C partners, starter packages, and retail product margins.',
      passiveIncome: 'Passive Income (12 Levels)',
      passiveIncomeDesc:
        'Ongoing percentage from repeat purchases of daily essentials (Sealuxe, Carich, iLife) down to 12 organizational levels.',
      hybridModel: 'Cumulative Binary',
      hybridModelDesc:
        'Binary + Classic combined spiderweb marketing plan. Branch turnover never expires and accumulates for steady growth without resets.',
      starterKicker: 'Turnkey Business · Business Start · Payback & Voucher Program',
      starterEntryLabel: 'Entry',
      starterVoucherLabel: 'Voucher',
      starterDiscountLabel: 'Product discount with voucher',
      starterCashbackLabel: 'Additional cashback',
      highlightsTitle: 'Advantages of the GreenLeaf Marketing Plan',
      highlightsMeta: '10 income streams · 3 paid daily · up to 50 PV levels',
      levelsTitle: '12-Level Depth Payout Structure',
      colLevel: 'Level',
      colQualification: 'Qualification',
      colDepthRate: 'Rate',
      colIncomeType: 'Income Type',
      colNotes: 'Payout Notes',
      qualificationsTitle: 'Partner Qualifications & Ranks',
      calcTitle: 'Partner Income Simulator (Estimate)',
      calcSub:
        'Model projected earnings based on monthly personal PV, minor branch volume, and active partners.',
      calcPersonalPv: 'Personal Purchase Volume (PV / mo)',
      calcMinorBranchPv: 'Minor Binary Branch Volume (PV / mo)',
      calcActivePartners: 'Active Partners Across 12 Levels',
      calcEstimatedIncome: 'Estimated Monthly Bonus',
      calcEstimatedAnnual: '12-Month Projection',
      calcDisclaimer:
        'Estimates are illustrative. Exact PV conversion rates and terms follow your regional GreenLeaf compensation handbook.',
      typeActive: 'Active',
      typePassive: 'Passive',
      typeHybrid: 'Hybrid',
    },
    catalog: {
      title: 'GreenLeaf Corporation Product Catalog',
      subtitle:
        'Sealuxe marine skincare, Carich organic bamboo & oral care, iLife biodegradable home care, and daily wellness essentials.',
      originSummary:
        'Products from six countries: Switzerland, Japan, Italy, France, China, Germany · Over 20 brands',
      certificatesLabel: 'Certifications',
      searchPlaceholder: 'Search by product name, brand, or ingredient...',
      allCategories: 'All Categories',
      inStock: 'In Stock',
      outOfStock: 'On Order',
      detailsBtn: 'Ingredients & Usage',
      addToBagBtn: 'Add to Request',
      ingredientsLabel: 'Ingredients & Active Components',
      usageLabel: 'How to Use',
      unitLabel: 'Size / Unit',
      bagTitle: 'Product Inquiry Bag',
      bagEmpty:
        'Add products from the catalog to calculate PV and submit an order inquiry via a service center.',
      bagTotal: 'Total Estimate',
      bagSendOrder: 'Send Inquiry via WhatsApp',
      close: 'Close',
    },
    travel: {
      title: 'Travel & Promotions',
      subtitle:
        'Qualification trips to Suzhou headquarters, international leadership summits, and active partner promotions.',
      conditionsLabel: 'Qualification Conditions',
      destinationLabel: 'Destination',
      periodLabel: 'Period',
      typeTravel: 'Corporate Travel',
      typePromo: 'Active Promotion',
      applyBtn: 'Apply to Participate',
    },
    autobonus: {
      title: 'Auto Bonus & Executive Rewards',
      subtitle:
        'Long-term vehicle reward program for GreenLeaf managers and directors building sustainable international teams.',
      requirementsTitle: 'Official Auto Bonus Requirements',
      tiersTitle: 'Auto Program Tiers & Additional Rewards',
      tierCol: 'Qualification',
      vehicleCol: 'Reward Class',
      reqCol: 'Qualification Requirement',
      extraCol: 'Additional Bonus',
      ctaTitle: 'Ready to qualify for the Auto Bonus?',
      ctaBtn: 'Register as a Partner',
    },
    socials: {
      title: 'Official Social Media Channels',
      subtitle:
        'Follow product reviews, marketing plan breakdowns, travel dispatches, and live sessions across all six platforms.',
      visitChannel: 'Open Channel',
      copyHandle: 'Copy',
      copied: 'Copied',
    },
    academy: {
      title: 'GreenLeaf Training Academy',
      subtitle:
        'Structured modules for new partners and leaders: marketing, product science, sales, psychology, and leadership.',
      allTopics: 'All Modules',
      topicMarketing: 'Marketing',
      topicProduct: 'Products',
      topicSales: 'Sales',
      topicPsychology: 'Psychology',
      topicLeadership: 'Leadership',
      watchLesson: 'Open Lesson',
      openYoutube: 'Open Video on YouTube',
      markDone: 'Mark Completed',
      completed: 'Completed',
      takeawaysLabel: 'Key Takeaways',
      instructorLabel: 'Instructor',
      progressLabel: 'Learning Progress',
    },
    contacts: {
      title: 'Contacts & Service Centers',
      subtitle:
        'Direct curator support, WhatsApp helpdesk, and regional service centers across Kyrgyzstan, Kazakhstan, Uzbekistan, Turkey, and Russia.',
      directTitle: 'Direct Contact',
      phoneLabel: 'Phone',
      whatsappLabel: 'WhatsApp',
      emailLabel: 'Email',
      hqLabel: 'Corporate Headquarters',
      chatWhatsapp: 'Message on WhatsApp',
      centersTitle: 'Service Centers by Country',
      allCountries: 'All Countries',
      hoursLabel: 'Working Hours',
    },
    register: {
      title: 'GreenLeaf Partner Registration',
      subtitle:
        'Submit your application to receive a personal partner ID, F2C2C pricing access, academy training, and mentor support.',
      benefitsTitle: 'F2C2C Partner Benefits',
      benefit1: '01. Personal international GreenLeaf Partner ID',
      benefit2: '02. Factory-direct partner pricing from Suzhou',
      benefit3: '03. Access to 12-level compensation and Auto Bonus',
      benefit4:
        '04. Academy training in Russian, Kyrgyz, Turkish, Uzbek, Kazakh, and English',
      defaultCountry: 'Kyrgyzstan',
      fullName: 'Full Name',
      country: 'Country',
      city: 'City',
      phone: 'Phone / WhatsApp',
      email: 'Email Address',
      preferredLang: 'Preferred Training Language',
      sponsorCode: 'Sponsor / Mentor ID (optional)',
      goal: 'Your Goal (family shopping, extra income, team leadership)',
      submitBtn: 'Submit Partner Application',
      submitting: 'Submitting...',
      successTitle: 'Application Registered Successfully',
      successBody:
        'Your application has been saved. A regional curator will contact you shortly to activate your partner ID.',
      refCode: 'Reference ID',
      whatsappFollowup: 'Confirm via WhatsApp',
      newApplication: 'Submit Another Application',
      validationError: 'Please fill in your full name, country, and phone/WhatsApp number.',
    },
    studio: {
      title: 'Content Management Studio',
      subtitle:
        'Independently update corporate information, upload photos, edit products, prices, promotions, news, lessons, and contacts.',
      saveAll: 'Save Changes',
      saving: 'Saving...',
      saved: 'Changes saved to server',
      resetDefaults: 'Reset Defaults',
      tabCorporate: 'Corporate & Auto Bonus',
      tabProducts: 'Products & Prices',
      tabPromos: 'Travel & Promos',
      tabNews: 'News',
      tabAcademy: 'Academy',
      tabContacts: 'Contacts & Socials',
      tabPartners: 'Partner Applications',
      addNew: 'Add New',
      deleteItem: 'Delete',
      uploadPhoto: 'Upload Photo',
      photoUrl: 'Or Photo URL',
      noPartnersYet: 'No partner applications submitted yet.',
      fieldName: 'Name',
      fieldBrand: 'Brand',
      fieldCategory: 'Category',
      fieldPriceUsd: 'Price (KGS)',
      fieldPv: 'PV',
      fieldUnit: 'Unit / Volume',
      fieldDescription: 'Description',
      fieldIngredients: 'Ingredients',
      fieldUsage: 'Usage',
      promoTypeTravel: 'Travel',
      promoTypePromo: 'Promotion',
      placeholderDestination: 'Destination',
      placeholderPeriod: 'Period',
      placeholderConditions: 'Participation Conditions',
      placeholderVideoUrl: 'YouTube URL (https://youtu.be/...)',
      corpMission: 'Corporate Mission',
      corpTenet: 'Tenet',
      corpHistory: 'History & Manufacturing',
      corpVideoUrl: 'Presentation Video URL (YouTube)',
      corpAutoBonus: 'Auto Bonus Program Description',
      contactAuthor: 'Project Author',
      socialsHeading: 'Social Channels',
      centersHeading: 'Service Centers',
      placeholderCountry: 'Country',
      placeholderCity: 'City',
      placeholderPhone: 'Phone',
      placeholderCenterName: 'Center Name',
      placeholderAddress: 'Address',
      statusCol: 'Status',
      statusNew: 'New',
      statusContacted: 'Contacted',
      statusOnboarded: 'Onboarded',
      brandOptSealuxe: 'Sealuxe (Switzerland)',
      brandOptCarich: 'Carich (Japan)',
      brandOptIlife: 'iLife (China)',
      brandOptNilrich: 'Nilrich (Germany)',
      brandOptKardli: 'Kardli (Japan)',
      brandOptChaneri: 'Chaneri (France)',
      brandOptMarvisia: 'Marvisia (Italy)',
      brandOptCabevin: 'Cabevin (France)',
    },
    chatbot: {
      title: 'GreenLeaf Advisor',
      subtitle: 'Products · Marketing · Partnership',
      openLabel: 'Online Assistant',
      closeLabel: 'Close chat',
      clearChat: 'New chat',
      placeholder: 'Ask about products, marketing plan, or registration...',
      send: 'Send',
      sending: 'Drafting reply...',
      greeting:
        'Hello! I am the GreenLeaf portal advisor. I can help you explore our eco-product catalog, the $400 starter package & $1,500 voucher, the 12-level marketing plan, Auto Bonus, and service centers.',
      quickQuestions: [
        'How do the $400 starter package and $1,500 voucher work?',
        'Which 6 countries and brands are featured in the catalog?',
        'How do I become a partner and where are the service centers?',
      ],
      errorGeneric: 'Could not reach the assistant service. Please try again.',
    },
    footer: {
      rights: 'GreenLeaf International Information & Partnership Portal.',
      authorLabel: 'Project Author',
      manageSite: 'Edit Site Content',
      verifiedNote:
        'Based on verified corporate information of Suzhou Greenleaf Daily Commodity Co., Ltd.',
      copyrightSuffix: 'GreenLeaf International Portal',
    },
  },
};
