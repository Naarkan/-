import type { CmsData, LanguageCode } from '../types/cms.ts';
import { DEFAULT_CMS_DATA } from './defaultCms.ts';

type NonRuLang = Exclude<LanguageCode, 'ru'>;

interface LocalizedCorporate {
  campusArea: string;
  mission: string;
  tenet: string;
  historySummary: string;
  rdPartners: string;
  plantationsAndLabs: string;
  certificates: string[];
  assortmentCount: string;
  mlmPreparationYears: string;
  countryProductLines: { country: string; specialty: string }[];
  brandPortfolio: { country: string; focus: string }[];
  starterPackageSummary: string;
  marketingHighlights: string[];
  internationalRegions: string[];
  autoBonusSummary: string;
  autoBonusRequirements: string[];
  autoBonusRewards: {
    tier: string;
    vehicleClass: string;
    requirement: string;
    extraBonus: string;
  }[];
}

interface LocalizedCmsBundle {
  countries: Record<string, string>;
  corporate: LocalizedCorporate;
  products: Record<
    string,
    {
      name: string;
      brand: string;
      unit: string;
      description: string;
      ingredients: string;
      usage: string;
    }
  >;
  promotions: Record<
    string,
    {
      title: string;
      destination: string;
      dateRange: string;
      conditions: string;
      summary: string;
    }
  >;
  news: Record<
    string,
    {
      title: string;
      category: string;
      summary: string;
      body: string;
    }
  >;
  lessons: Record<
    string,
    {
      title: string;
      duration: string;
      instructor: string;
      summary: string;
      keyTakeaways: string[];
    }
  >;
  serviceCenters: Record<
    string,
    {
      country: string;
      city: string;
      name: string;
      address: string;
      hours: string;
    }
  >;
  socials: Record<
    string,
    {
      handle?: string;
      description: string;
    }
  >;
  marketingLevels: Record<
    number,
    {
      title: string;
      qualification: string;
      depthRate?: string;
      notes: string;
    }
  >;
  qualifications: Record<
    string,
    {
      rank: string;
      requirement: string;
      privileges: string;
    }
  >;
}

const CMS_TRANSLATIONS: Record<NonRuLang, LocalizedCmsBundle> = {
  ky: {
    countries: {
      Китай: 'Кытай',
      Россия: 'Россия',
      Узбекистан: 'Өзбекстан',
      Казахстан: 'Казакстан',
      Кыргызстан: 'Кыргызстан',
      Таджикистан: 'Тажикстан',
      Туркменистан: 'Түркмөнстан',
      Монголия: 'Монголия',
      США: 'АКШ',
      Мексика: 'Мексика',
      Германия: 'Германия',
      Италия: 'Италия',
      Швейцария: 'Швейцария',
      'Южная Корея': 'Түштүк Корея',
      Турция: 'Түркия',
      Чехия: 'Чехия',
      ОАЭ: 'БАЭ',
      Иран: 'Иран',
      Беларусь: 'Беларусь',
      Грузия: 'Грузия',
      Армения: 'Армения',
      Азербайджан: 'Азербайжан',
      Латвия: 'Латвия',
      Литва: 'Литва',
      Малайзия: 'Малайзия',
      Индонезия: 'Индонезия',
      Камбоджа: 'Камбоджа',
      Вьетнам: 'Вьетнам',
      Таиланд: 'Таиланд',
      Филиппины: 'Филиппин',
      Сингапур: 'Сингапур',
      Лаос: 'Лаос',
      Пакистан: 'Пакистан',
      Нигерия: 'Нигерия',
      ЮАР: 'ТАР',
      Камерун: 'Камерун',
      Гана: 'Гана',
      Намибия: 'Намибия',
      Мозамбик: 'Мозамбик',
      Ботсвана: 'Ботсвана',
      "Кот-д'Ивуар": "Кот-д'Ивуар",
      Замбия: 'Замбия',
      Япония: 'Япония',
      Франция: 'Франция',
      'Саудовская Аравия': 'Сауд Арабиясы',
    },
    corporate: {
      campusArea: '106 800 м²',
      mission: 'Дүйнө жүзүндөгү адамдарды дени сак, сулуу, камсыздалган жана бактылуу кылуу.',
      tenet: 'Born for Beauty — Сулуулук жана экологиялык жашоо үчүн жаралган.',
      historySummary:
        '1998-жылы Сучжоуда (Цзянсу провинциясы, Кытай) илимий база менен негизделген GreenLeaf корпорациясы ISO9001, GMP жана Халал стандарттары боюнча тастыкталган Grade 100 000 жана 10 000 таза цехтери бар 106 800 м² аянттагы өздүк индустриалдык паркты курууга $68 миллиондон ашык каражат жумшаган. 2016-жылдын 16-мартында КЭР Соода министрлиги компанияга түз сатууга расмий лицензия берип, КМШ, Борбордук Азия, Түркия жана Түштүк-Чыгыш Азияда эл аралык өнүгүүгө жол ачкан.',
      rdPartners: 'Intercos Group (Италия) жана CRB (Швейцариялык тери изилдөө борбору)',
      plantationsAndLabs:
        'Өздүк бамбук жана алоэ плантациялары, Сучжоудагы өздүк заводдор жана илимий-техникалык лабораториялар — продукция ортомчусуз, түздөн-түз биоажыроочу эко-таңгакта чыгарылат.',
      certificates: ['GMP', 'ISO', 'Халал'],
      assortmentCount: 'Болжол менен 4 000 түр (7 000ге чейин кеңейтүү пландалууда)',
      mlmPreparationYears:
        'МЛМ-сегментин 5 жылдык даярдоо: GreenLeaf адистери дүйнөлүк тармактык компаниялардын тажрыйбасын изилдеп, эң мыкты чечимдерди бириктирип, өсүүгө тоскоолдук кылган чектөөлөрдү жоюшкан.',
      countryProductLines: [
        { country: 'Германия', specialty: 'БАДдар, байытылган азык-түлүк жана тиричилик техникасы' },
        { country: 'Швейцария', specialty: 'Премиум-класстагы эксклюзивдүү косметика' },
        { country: 'Япония', specialty: 'Уникалдуу жеке гигиена буюмдары, тазалоо каражаттары жана балдар товарлары' },
        {
          country: 'Италия',
          specialty: 'Кийим-кече, ич кийим, текстиль, балдар жана чоңдор үчүн нурлануудан коргоочу көз айнек, чемодандар жана аксессуарлар',
        },
        { country: 'Кытай', specialty: 'Жеке гигиена жана үй үчүн эксклюзивдүү эко-товарлар' },
        {
          country: 'Франция',
          specialty: 'Парфюмерия (атырлар), балдар буюмдары, элиталык шараптар, зер буюмдар жана премиум эко-товарлар',
        },
      ],
      brandPortfolio: [
        { country: 'Швейцария', focus: 'Премиум-класстагы косметика жана териге кам көрүү' },
        { country: 'Кытай', focus: 'Үй үчүн эксклюзивдүү эко-товарлар' },
        { country: 'Япония', focus: 'Уникалдуу жеке гигиена буюмдары' },
        { country: 'Германия', focus: 'Байытылган азык-түлүк жана БАДдар' },
        { country: 'Япония', focus: 'Үй үчүн эко-продукция жана балдар товарлары' },
        { country: 'Франция', focus: 'Элиталык шараптар жана парфюмерия (атырлар)' },
        { country: 'Италия', focus: 'Кийим-кече, ич кийим, текстиль жана аксессуарлар' },
        { country: 'Франция', focus: 'Зер буюмдар жана премиум-аксессуарлар' },
      ],
      starterPackageSummary:
        'GreenLeaf Family бизнесин $400 старттык пакетинен баштоого болот: корпорация сизге $1 500 ваучердик белек акча берет, аны менен продукцияны 50% арзандатуу менен сатып алып, 10% кэшбэк ала аласыз. Салымдар старттык топтом жана ваучерлер менен акталат.',
      marketingHighlights: [
        'Айкалышкан система: Бинар + Классика, жөргөмүш маркетинг-план — 10 түрдүү киреше, анын 3 түрү күн сайын төлөнөт.',
        'Этаптар жок, баланс жок, циклдүүлүк жок, кесүү жок жана ашып өтүү жок.',
        'Милдеттүү ай сайын сатып алуу активациясы жана каталог боюнча сатуу жок.',
        'Календардык ай түшүнүгү жок — товар жүгүртүү күйүп кетпейт жана топтолуп, акырындык менен лидерлик даражаларга чыгууга мүмкүндүк берет.',
        'Квалификацияны жана статустарды ырастоо талап кылынбайт; статуска чыгуу үчүн жеке чакырылгандарды ээрчитүү зарыл эмес.',
        'Каптал көлөмдү талап кылбастан PV сатып алуулар боюнча 50-деңгээлге чейин төлөмдөр.',
        'Толук даяр саякаттар, биоажыроочу таңгактагы сапаттуу эко-азыктар жана туруктуу пассивдүү киреше.',
      ],
      internationalRegions: [
        'Кытай (Сучжоу — Башкы кеңсе)',
        'Кыргызстан',
        'Казакстан',
        'Өзбекстан',
        'Россия',
        'Түркия (Анталья)',
        'Түштүк-Чыгыш Азия',
      ],
      autoBonusSummary:
        'GreenLeaf унаа программасы бинардык бутактарда товар жүгүртүүнүн туруктуу өсүшү жана жеке PV активдүүлүгүн сактаган активдүү лидерлерди жана директорлорду сыйлайт. Узак мөөнөттүү автопромоушендердин жыйынтыгы корпорациянын эл аралык конференцияларында чыгарылат.',
      autoBonusRequirements: [
        'Промоушен мөөнөтүндө Менеджер, Директор же андан жогорку квалификацияга жетүү жана ырастоо.',
        'Бинардык түзүмдүн кичи жана чоң бутактарында үзгүлтүксүз туруктуу топтолуучу товар жүгүртүү.',
        'Жеке активдүүлүктү (PV) үзгүлтүксүз аткаруу жана GreenLeaf өнөктөшүнүн этикалык кодексин сактоо.',
        'Жеке жактар (физикалык жактар) үчүн жеткиликтүү (ИП же юридикалык жак ачпастан, өнөктөштүн жеке ID номери жана өздүк документи боюнча катталуу).',
      ],
      autoBonusRewards: [
        {
          tier: 'Менеджер / Улук Менеджер деңгээли',
          vehicleClass: 'Корпоративдик авто-грант (бизнес-седан)',
          requirement: 'Промоушен мезгилинде кичи бутактын максаттуу көлөмүн + жеке PV аткаруу',
          extraBonus: '3 эсептик мезгил бою даражаны сактоо үчүн кошумча сый акы',
        },
        {
          tier: 'Директор / Улук Директор деңгээли',
          vehicleClass: 'Өкүлчүлүктүү седан же премиум-класстагы кроссовер',
          requirement: '2+ квалификациялуу бутакты өнүктүрүү жана тастыкталган лидердик товар жүгүртүү',
          extraBonus: 'Сучжоудагы эл аралык тапшыруу аземине артыкчылыктуу чакыруу',
        },
        {
          tier: 'Директор 1–6 жылдыз деңгээли',
          vehicleClass: 'Флагмандык унаа + турак жай / лидердик фонд',
          requirement: 'Түзүмдүн жогорку эл аралык товар жүгүртүүсү жана директордук командаларга насаатчылык',
          extraBonus: 'Лидердик пулду глобалдык бөлүштүрүүгө жана VIP-саммиттерге катышуу',
        },
      ],
    },
    products: {
      'prod-sealuxe-serum': {
        name: 'Sealuxe Деңиз коллагени кошулган нымдандыруучу сыворотка жана крем',
        brand: 'Sealuxe (Швейцария)',
        unit: '30 мл + 50 мл',
        description:
          'CRB изилдөө борбору (Швейцария) жана Intercos лабораториялары менен биргеликте иштелип чыккан премиум жашартуучу кам көрүү. Теринин гидролипиддик тосмосун калыбына келтирет жана ийкемдүүлүгүн жогорулатат.',
        ingredients:
          'Гидролизделген деңиз коллагени, төмөн молекулалуу гиалурон кислотасы, ниацинамид, күрөң балыр экстракты, сквалан, Е витамини.',
        usage:
          'Эртең менен жана кечинде тазаланган бетке жана моюнга 2–3 тамчы сыворотка сүйкөп, андан соң жеңил чапкылоо кыймылдары менен нымдандыруучу кремди бекитиңиз.',
      },
      'prod-sealuxe-cleanser': {
        name: 'Sealuxe Терең тазалоочу аминокислоталуу көбүк',
        brand: 'Sealuxe (Швейцария)',
        unit: '100 г',
        description:
          'Бейтарап pH деңгээли бар өсүмдүк аминокислоталарынын негизиндеги жумшак тазалоочу каражат. Кургатпастан кирди жана макияжды назик тазалайт.',
        ingredients: 'Натрий кокоил глутаматы, көк чай экстракты, алоэ вера, глицерин, пантенол (В5 провитамини).',
        usage: 'Аз өлчөмдөгү каражатты жылуу суу менен алаканда көбүртүп, бетти 30 секунд укалоо менен жууп салыңыз.',
      },
      'prod-carich-bamboo-kit': {
        name: 'Carich Топтому: агартылбаган бамбук салфеткалары жана ооз көңдөйүнө кам көрүү',
        brand: 'Carich (Япония)',
        unit: 'Топтом (салфетка + паста + щётка)',
        description:
          'Хлор менен агартылбаган 100% табигый бамбук буласынан жасалган экологиялык күнүмдүк топтом жана фтору жок чөп тиш пастасы.',
        ingredients:
          '100% табигый бамбук целлюлозасы; паста: көк чай жалбырагынын экстракты, жалбыз, ксилит, жумшак кремний диоксиди.',
        usage:
          'Бамбук салфеткалары сезгич бет терисине жана балдар үчүн ылайыктуу. Тишиңизди Carich пастасы менен күнүнө 2 жолу 2–3 мүнөттөн жууңуз.',
      },
      'prod-carich-toothpaste': {
        name: 'Carich Көк чай кошулган чөп тиш пастасы (фторсуз)',
        brand: 'Carich (Япония)',
        unit: '120 г',
        description:
          'Бүйлөлөрдү коргоо, демди тазалоо жана тактарды назик кетирүү үчүн көк чай полифенолдору кошулган күнүмдүк профилактикалык паста.',
        ingredients: 'Сорбитол, гидратталган кремнезём, Camellia Sinensis көк чай экстракты, ментол, шилби экстракты.',
        usage: 'Жумшак тиш щёткага буурчактай өлчөмдө паста сыгып, эртең менен жана уктаар алдында тиш тазалаңыз.',
      },
      'prod-ilife-home-care': {
        name: 'iLife Кир жуучу концентратталган эко-гель жана үй тазалоочу каражат',
        brand: 'iLife (Кытай)',
        unit: '1000 мл + 500 мл',
        description:
          'Фосфаттарсыз, зыяндуу боёкторсуз жана өткүр жыттарсыз кылдат жууп-тазалоо үчүн өсүмдүк ПАВдарындагы биоажыроочу формулалар.',
        ingredients: 'Өсүмдүк ионогендик эмес ПАВдары, энзимдер, табигый эвкалипт майы, лимон кислотасы, тазаланган суу.',
        usage:
          'Кир жуу үчүн 5 кг кийимге 20–30 мл концентрат колдонуңуз. Беттерди тазалоо үчүн каражатты чачып, кургак салфетка менен аарчыңыз.',
      },
      'prod-ilife-pods': {
        name: 'iLife Энзимдер кошулган 5-биринде кир жуучу капсулалар',
        brand: 'iLife (Кытай)',
        unit: '30 капсула',
        description:
          'Көп функциялуу сууда эрүүчү капсулалар: терең тазалоо, түстү сактоо, кездемени жумшартуу, антибактериалдык таасир жана жеңил сергитүүчү жыт.',
        ingredients: 'Концентратталган өсүмдүк ПАВдары, протеаза жана амилаза комплекси, глицерин, табигый эфирдик композициялар.',
        usage: 'Кир жуучу машинанын бош барабанына 1 капсула салып, андан соң кирди жүктөп, 30°C дан жогору режимди тандаңыз.',
      },
      'prod-nilrich-wellness': {
        name: 'Nilrich Байытылган ден соолукту чыңдоо комплекси жана функционалдык тамактануу',
        brand: 'Nilrich (Германия)',
        unit: '60 капсула / саше',
        description:
          'Иммунитетти, энергияны жана клеткалык балансты колдоо үчүн функционалдык тамактануунун жана БАДдардын немис рецептурасы.',
        ingredients: 'Табигый спирулина, өнүп чыккан дан экстракттары, витамин-минералдык комплекс, тамак-аш булалары.',
        usage: 'Тамак ичүү учурунда таза суу менен күнүнө 1–2 порциядан кабыл алыңыз.',
      },
      'prod-kardli-kids': {
        name: 'Kardli Үй жана назик балдар кам көрүүсү үчүн эко-топтом',
        brand: 'Kardli (Япония)',
        unit: 'Үй-бүлөлүк топтом',
        description:
          'Жумшактыктын жана коопсуздуктун жапон стандарттары: табигый бамбук буласынан текстиль жана балдар менен үй үчүн гипоаллергендик каражаттар.',
        ingredients: 'Органикалык бамбук жана пахта буласы, боёк жана жыт бергичтери жок жумшак өсүмдүк экстракттары.',
        usage: 'Күнүмдүк балдар кам көрүүсүнө жана сезгич териге ылайыктуу.',
      },
      'prod-chaneri-parfum': {
        name: 'Chaneri Француз парфюмериясы жана элиталык суусундуктар коллекциясы',
        brand: 'Chaneri (Франция)',
        unit: '50 мл Eau de Parfum',
        description:
          'Табигый эфир майлары жана туруктуу шлейфи бар назик француз парфюмердик композициялары, ошондой эле коллекциялык суусундуктар.',
        ingredients: 'Грасс аймагынын табигый гүл жана жыгач эссенциялары, бергамот, ак кедр, мускус ноталары.',
        usage: '15–20 см аралыктан пульс чекиттерине (билек, моюн) сээп колдонуңуз.',
      },
      'prod-marvisia-textile': {
        name: 'Marvisia Италиялык текстиль, ич кийим жана коргоочу көз айнектер',
        brand: 'Marvisia (Италия)',
        unit: 'Жеке серия',
        description:
          'Италиялык дизайн: дем алуучу ич кийим жана текстиль, балдар менен чоңдор үчүн көк нурлануудан коргоочу көз айнек, жол чемодандары жана аксессуарлар.',
        ingredients: 'Модал жана пахта кошулган дем алуучу табигый кездемелер, жаркыроого каршы чыпкасы бар поликарбонат линзалар.',
        usage: 'Экран алдында иштегенде жана күнүмдүк жашоодо көз айнек тагыныңыз; текстилди 30°C де назик жууңуз.',
      },
      'prod-cabevin-jewelry': {
        name: 'Cabevin Зер буюмдардын француз коллекциясы',
        brand: 'Cabevin (Франция)',
        unit: 'Белек кутучасы',
        description:
          'Ишкердик жана салтанаттуу образ үчүн бекем жабуусу бар Cabevin француз линиясынын жарашыктуу зер буюмдары.',
        ingredients: 'Гипоаллергендик зер эритмеси, асыл түстөгү гальваникалык жабуу, кырдуу кристаллдар.',
        usage: 'Жеке баркыт кутучасында сактаңыз, агрессивдүү жуучу каражаттардан алыс кармаңыз.',
      },
    },
    promotions: {
      'promo-suzhou-summit': {
        title: 'Эл аралык бизнес-форум жана Сучжоудагы GreenLeaf заводдоруна экскурсия',
        destination: 'Сучжоу, Кытай (Башкы кеңсе жана индустриалдык парк)',
        dateRange: 'Жаз / Күз 2026',
        conditions:
          'Бинардык бутактар боюнча квалификациялык өсүштү аткаруу, Менеджер/Директор даражасын ырастоо жана эсептик мезгилде жеке PV активдүүлүгү.',
        summary:
          'GreenLeaf жогорку технологиялык таза цехтерине баруу, корпорация жетекчилиги менен жолугушуу, Сучжоу бактарындагы маданий программа жана лидерлердин гала-кечеси.',
      },
      'promo-antalya-retreat': {
        title: 'Антальядагы Жер Ортолук деңиз лидерлик конференциясы',
        destination: 'Анталья, Түркия (Greenleaf Global Akdeniz колдоосу менен)',
        dateRange: 'Октябрь 2026',
        conditions:
          'Промо-мезгилдин 4 айында топтолгон топтук товар жүгүртүү жана кеминде 2 активдүү өнөктөш линиясын өнүктүрүү.',
        summary:
          'Жер Ортолук деңизинин жээгинде беш күндүк билим берүү ретрити: структураны масштабдоо боюнча мастер-класстар, КМШ жана Түркия лидерлеринин нетворкинги.',
      },
      'promo-welcome-pack': {
        title: 'F2C2C жаңы өнөктөштөрү үчүн старттык эко-промоушен',
        destination: 'Бардык аймактык тейлөө борборлору (КМШ, Борбордук Азия, Түркия)',
        dateRange: 'Туруктуу иштейт',
        conditions:
          'Старттык PV чегерүү жана өнөктөштүк бааларга жетүү менен өнөктөштүн старттык пакетин бир жолу каттоо.',
        summary:
          'Sealuxe, Carich жана iLife хиттеринин базалык топтомун арзандатуу менен, GreenLeaf тутумунда жеке ID жана окутуу академиясына мүмкүнчүлүк алыңыз.',
      },
    },
    news: {
      'news-1': {
        title: 'Борбордук Азияда жана Түркияда логистиканы жана тейлөө борборлорун кеңейтүү',
        category: 'Корпоративдик жаңылыктар',
        summary:
          'Бишкек, Алматы, Ташкент жана Антальяга GreenLeaf тастыкталган продукциясын түз жеткирүү бекемделди.',
        body: 'Борбордук Азия өлкөлөрүндөгү жана Түркиядагы өнөктөштөр тездетилген бажы жол-жоболоштуруусун жана Сучжоудагы өндүрүш комплексинен түз Sealuxe, Carich жана iLife жаңыртылган линияларына жеткиликтүүлүктү алышат.',
      },
      'news-2': {
        title: 'Деңиз био-комплекси кошулган жаңыртылган Sealuxe сериясы каталогдо',
        category: 'Продукция жаңылыктары',
        summary:
          'Швейцариялык CRB жана италиялык Intercos лабораториялык формулалары өнөктөштөр үчүн ого бетер жеткиликтүү болду.',
        body: 'Sealuxe премиум териге кам көрүү линиясы жогорку биожеткиликтүүлүктөгү концентратталган сывороткалар жана аминокислоталуу тазалоо каражаттары менен толукталды.',
      },
    },
    lessons: {
      'lesson-1': {
        title: 'F2C2C модели жана GreenLeaf гибриддик маркетинг-планы: старттан 12 деңгээлге чейин',
        duration: '28 мүн',
        instructor: 'Naarkan Nazarova',
        summary:
          'Бинардык бутактардын түзүлүшүн, күйүп кетпей топтолуучу товар жүгүртүүнү талдоо жана 12 деңгээл тереңдиктен пассивдүү кирешени эсептөө.',
        keyTakeaways: [
          '«Бонус-гарант» системасы жана командалык бинардык бонус кантип иштейт',
          'Туруктуу төлөмдөр үчүн чоң жана кичи бутактын балансы',
          'Менеджер жана Директор квалификациясына чыгуу стратегиясы',
        ],
      },
      'lesson-2': {
        title: 'Продукция экспертизасы: Sealuxe, Carich жана iLife практикада',
        duration: '34 мүн',
        instructor: 'GreenLeaf эксперттик кеңеши',
        summary:
          'Курамдарды, GMP / ISO9001 / Халал эл аралык стандарттарын жана бамбук целлюлозасы менен деңиз коллагенинин артыкчылыктарын изилдейбиз.',
        keyTakeaways: [
          'Sealuxe премиум косметикасынын (CRB & Intercos) негизги айырмачылыктары',
          'Презентацияларда iLife тиричилик каражаттарынын экологиялуулугун көрсөтүү',
          'Үй-бүлө үчүн комплекстүү үй кам көрүүсүн туура тандоо',
        ],
      },
      'lesson-3': {
        title: 'Мажбурлабастан эко-продукцияны кеңеш берүү аркылуу сатуу',
        duration: '22 мүн',
        instructor: 'Naarkan Nazarova',
        summary:
          'Кардардын муктаждыгын аныктоо алгоритми, үйдө жана онлайн демонстрацияларды өткөрүү жана туруктуу сатып алуучулар базасын түзүү.',
        keyTakeaways: [
          'Кам көрүү жана ден соолук боюнча алгачкы консультациянын үч кадамы',
          'Бир жолку сатып алуучуну кантип туруктуу F2C2C кардарына айландыруу керек',
          'Баа, сапат жана сертификация тууралуу суроолор менен иштөө',
        ],
      },
      'lesson-4': {
        title: 'Ишкер психологиясы жана тармактык бизнестеги туруктуу мотивация',
        duration: '25 мүн',
        instructor: 'Лидерлик академиясы',
        summary:
          'Алгачкы презентациялардан коркууну жеңүү, жеке чек араларды куруу, 90 күнгө максат коюу жана баш тартуулар менен иштөө.',
        keyTakeaways: [
          'Керектөөчү ой жүгүртүүсүнөн бизнес ээсинин ой жүгүртүүсүнө өтүү',
          'Узак мөөнөттүү натыйжаны калыптандыруучу күнүмдүк адаттар',
          'Талапкерлер менен баарлашуудагы эмоционалдык интеллект',
        ],
      },
      'lesson-5': {
        title: 'Лидерлик жана дупликация: эл аралык команданы куруу',
        duration: '36 мүн',
        instructor: 'Naarkan Nazarova',
        summary:
          'Жаңы өнөктөштү алгачкы 72 саатта ишке киргизүү системасы, аймактык жолугушууларды өткөрүү, Кыргызстан, Казакстан, Өзбекстан жана Түркияда масштабдоо.',
        keyTakeaways: [
          'Алгачкы 3 күндө жаңы өнөктөштү ыңгайлаштыруу чек-листи',
          'Күчтүү лидерлик вертикалды куруу жана насаатчылык',
          'Команданы автобонустарга жана эл аралык сапарларга даярдоо',
        ],
      },
    },
    serviceCenters: {
      'sc-bishkek': {
        country: 'Кыргызстан',
        city: 'Бишкек',
        name: 'GreenLeaf Бишкек тейлөө борбору',
        address: 'Киев көчөсү / Борбордук ишкер квартал (аймактык куратордон такталат)',
        hours: 'Дш–Иш: 10:00 – 19:00',
      },
      'sc-osh': {
        country: 'Кыргызстан',
        city: 'Ош',
        name: 'GreenLeaf Ош маалымат борбору',
        address: 'Курманжан Датка көчөсү, берүү жана окутуу тейлөө пункту',
        hours: 'Дш–Иш: 10:00 – 18:30',
      },
      'sc-almaty': {
        country: 'Казакстан',
        city: 'Алматы',
        name: 'GreenLeaf Алматы аймактык борбору',
        address: 'Алмалы району, өнөктөштөрдү тейлөө жана буйрутма берүү борбору',
        hours: 'Дш–Иш: 10:00 – 19:00',
      },
      'sc-tashkent': {
        country: 'Өзбекстан',
        city: 'Ташкент',
        name: 'Ташкент логистикалык жана тейлөө пункту',
        address: 'Кардарларды жана дистрибьюторлорду колдоо борбордук кеңсеси',
        hours: 'Дш–Иш: 10:00 – 19:00',
      },
      'sc-antalya': {
        country: 'Түркия',
        city: 'Анталья',
        name: 'Greenleaf Global Akdeniz Merkezi',
        address: 'Анталья, Түркия — Расмий көргөзмө жана логистикалык борбор',
        hours: 'Дш–Иш: 09:30 – 18:30',
      },
      'sc-moscow': {
        country: 'Россия',
        city: 'Москва',
        name: 'GreenLeaf Москва берүү жана окутуу борбору',
        address: 'Өнөктөштүк тармагынын борбордук тейлөө борбору',
        hours: 'Дш–Иш: 10:00 – 20:00',
      },
    },
    socials: {
      'soc-ig': {
        description: 'Sealuxe жана Carich жаңылыктарына серептер, саякат фотоотчёттору жана командалык окуялар.',
      },
      'soc-tt': {
        description: 'iLife эко-каражаттары менен кыска видео-эксперименттер жана кам көрүү кеңештери.',
      },
      'soc-fb': {
        description: 'Корпорациянын расмий жарыялары, иш-чаралар жана эл аралык жарыялоолор.',
      },
      'soc-tg': {
        description: 'Күнүмдүк жаңылыктар, баа тизмелери, маркетинг-план презентациялары жана окутуу.',
      },
      'soc-yt': {
        description: 'Толук видеосабактар, маркетинг-план вебинарлары жана Сучжоу заводунан репортаждар.',
      },
      'soc-wa': {
        handle: 'Куратордун түз линиясы',
        description: 'Өнөктөштөрдү каттоо, буйрутмалар жана тейлөө борборлору боюнча ыкчам консультация.',
      },
    },
    marketingLevels: {
      1: {
        title: '1-деңгээл — Жеке сунуштоо',
        qualification: 'Өнөктөш / VIP',
        notes: 'Чакырылган өнөктөштөрдүн биринчи линиясы жана түз кайталануучу буйрутмалар',
      },
      2: {
        title: '2-деңгээл — Команданы дупликациялоо',
        qualification: 'Өнөктөш / VIP',
        notes: 'Айдын жыйынтыгы боюнча күйүп кетпей топтолуучу көлөм',
      },
      3: {
        title: '3-деңгээл — Бутактарды өнүктүрүү',
        qualification: 'Өнөктөш / VIP',
        notes: 'Активдүү рекрутинг менен кайра сатып алуулардын айкалышы',
      },
      4: {
        title: '4-деңгээл — Тереңдеги жүгүртүү',
        qualification: 'Менеджер',
        notes: 'Базалык топтук көлөм топтолгондо ачылат',
      },
      5: {
        title: '5-деңгээл — Керектөө түзүмү',
        qualification: 'Менеджер',
        notes: 'Тиричилик товарларын үзгүлтүксүз сатып алуудан пассивдүү кайтарым',
      },
      6: {
        title: '6-деңгээл — Аймактык өсүш',
        qualification: 'Улук Менеджер',
        notes: 'Кичи бутактын кошумча бинардык балансы',
      },
      7: {
        title: '7-деңгээл — Лидердик тереңдик',
        qualification: 'Улук Менеджер',
        notes: 'Керектөө тармагынын кеңейтилген камтылышы',
      },
      8: {
        title: '8-деңгээл — Директордук катмар',
        qualification: 'Директор',
        notes: 'Саякат промоушендерине катышуу',
      },
      9: {
        title: '9-деңгээл — Масштабдоо',
        qualification: 'Директор',
        notes: 'Аймактагы бардык активдүү түзүмдөрдөн чегерүү',
      },
      10: {
        title: '10-деңгээл — Эл аралык тармак',
        qualification: 'Улук Директор',
        notes: 'Корпоративдик унаа программасына кирүү',
      },
      11: {
        title: '11-деңгээл — Туруктуу пассив',
        qualification: 'Улук Директор',
        notes: 'Кайра керектөөдөн түшкөн жогорку калдык киреше',
      },
      12: {
        title: '12-деңгээл — Лидердик пул',
        qualification: 'Директор 1–6 жылдыз',
        depthRate: '1% + пул',
        notes: 'Базалык 12 деңгээлдүү сетканын максималдуу тереңдиги жана лидердик сыйлыктар',
      },
    },
    qualifications: {
      q1: {
        rank: 'Өнөктөш (VIP)',
        requirement: 'Старттык каттоо жана жеке PV көлөмү',
        privileges: 'F2C2C дүң баалары, бинардык бонус, бонус-гарант жана 1–3 деңгээлдердин төлөмдөрү',
      },
      q2: {
        rank: 'Менеджер',
        requirement: 'Эки бутакта топтолгон топтук товар жүгүртүү',
        privileges: 'Төлөм тереңдигин кеңейтүү, базалык промоушендерге катышуу',
      },
      q3: {
        rank: 'Улук Менеджер',
        requirement: 'Эки бутакта тең квалификациялуу өнөктөштөрдү өнүктүрүү',
        privileges: 'Жогорулатылган командалык чегерүүлөр жана окутууда артыкчылык',
      },
      q4: {
        rank: 'Директор',
        requirement: 'Бинардык бутактардын туруктуу балансы жана жеке активдүүлүк',
        privileges: 'Эл аралык саякаттарга жана автопрограммага квалификация',
      },
      q5: {
        rank: 'Улук Директор',
        requirement: 'Түзүмдө директордук командалардын болушу',
        privileges: 'Премиум-класстагы унаа сыйлыгы жана лидердик сый акылар',
      },
      'q-star-1': {
        rank: 'Директор 1 жылдыз',
        requirement: '1-жылдыздуу директордук бутакты өнүктүрүү жана туруктуу топтук көлөм',
        privileges: 'Лидердик пул, автопрограмма жана толук даяр артыкчылыктуу саякаттар',
      },
      'q-star-2': {
        rank: 'Директор 2 жылдыз',
        requirement: 'Түзүмдүн эки багытында директордук командалардын өсүшү',
        privileges: 'Лидердик сый акынын жогорулатылган пайызы жана VIP-иш-чаралар',
      },
      'q-star-3': {
        rank: 'Директор 3 жылдыз',
        requirement: 'Үч жылдыз деңгээлиндеги туруктуу эл аралык товар жүгүртүү',
        privileges: 'Эл аралык лидердик эс алуулар жана кеңейтилген сыйлык фонду',
      },
      'q-star-4': {
        rank: 'Директор 4 жылдыз',
        requirement: 'Аймактык командаларды жана директордук бутактарды масштабдоо',
        privileges: 'Өкүлчүлүктүү автобонус жана глобалдык лидердик бонустар',
      },
      'q-star-5': {
        rank: 'Директор 5 жылдыз',
        requirement: 'Өнөктөштөрдүн ири эл аралык тармагы жана лидерлерге насаатчылык',
        privileges: 'Корпорациянын глобалдык кирешесин бөлүштүрүүдөгү жогорку үлүш',
      },
      'q-star-6': {
        rank: 'Директор 6 жылдыз',
        requirement: 'GreenLeaf корпоративдик лидерлигинин эң жогорку жылдыздуу статусу',
        privileges: 'Максималдуу артыкчылыктар, глобалдык лидердик пул жана Сучжоудагы саммиттер',
      },
    },
  },
  tr: {
    countries: {
      Китай: 'Çin',
      Россия: 'Rusya',
      Узбекистан: 'Özbekistan',
      Казахстан: 'Kazakistan',
      Кыргызстан: 'Kırgızistan',
      Таджикистан: 'Tacikistan',
      Туркменистан: 'Türkmenistan',
      Монголия: 'Moğolistan',
      США: 'ABD',
      Мексика: 'Meksika',
      Германия: 'Almanya',
      Италия: 'İtalya',
      Швейцария: 'İsviçre',
      'Южная Корея': 'Güney Kore',
      Турция: 'Türkiye',
      Чехия: 'Çekya',
      ОАЭ: 'BAE',
      Иран: 'İran',
      Беларусь: 'Belarus',
      Грузия: 'Gürcistan',
      Армения: 'Ermenistan',
      Азербайджан: 'Azerbaycan',
      Латвия: 'Letonya',
      Литва: 'Litvanya',
      Малайзия: 'Malezya',
      Индонезия: 'Endonezya',
      Камбоджа: 'Kamboçya',
      Вьетнам: 'Vietnam',
      Таиланд: 'Tayland',
      Филиппины: 'Filipinler',
      Сингапур: 'Singapur',
      Лаос: 'Laos',
      Пакистан: 'Pakistan',
      Нигерия: 'Nijerya',
      ЮАР: 'Güney Afrika',
      Камерун: 'Kamerun',
      Гана: 'Gana',
      Намибия: 'Namibya',
      Мозамбик: 'Mozambik',
      Ботсвана: 'Botsvana',
      "Кот-д'Ивуар": 'Fildişi Sahili',
      Замбия: 'Zambiya',
      Япония: 'Japonya',
      Франция: 'Fransa',
      'Саудовская Аравия': 'Suudi Arabistan',
    },
    corporate: {
      campusArea: '106.800 m²',
      mission: 'Dünyanın dört bir yanındaki insanları sağlıklı, güzel, varlıklı ve mutlu kılmak.',
      tenet: 'Born for Beauty — Güzellik ve ekolojik yaşam için doğdu.',
      historySummary:
        '1998 yılında Suzhou’da (Jiangsu eyaleti, Çin) bilimsel Ar-Ge temeliyle kurulan GreenLeaf Corporation, ISO9001, GMP ve Helal sertifikalı Grade 100.000 ve 10.000 temiz üretim tesislerine sahip 106.800 m²’den büyük kendi endüstriyel parkını kurmak için 68 milyon doların üzerinde yatırım yaptı. 16 Mart 2016 tarihinde Çin Ticaret Bakanlığı resmi doğrudan satış lisansını vererek BDT, Orta Asya, Türkiye ve Güneydoğu Asya’da uluslararası büyümenin önünü açtı.',
      rdPartners: 'Intercos Group (İtalya) ve CRB (İsviçre Cilt Araştırma Merkezi)',
      plantationsAndLabs:
        'Kendi bambu ve aloe vera plantasyonları, Suzhou’daki kendi fabrikaları ve Ar-Ge laboratuvarları sayesinde ürünler aracısız, doğrudan biyolojik olarak parçalanabilen eko-ambalajlarda üretilir.',
      certificates: ['GMP', 'ISO', 'Helal'],
      assortmentCount: 'Yaklaşık 4.000 ürün çeşidi (7.000’e çıkarılması planlanıyor)',
      mlmPreparationYears:
        '5 yıllık MLM hazırlığı: GreenLeaf uzmanları küresel ağ pazarlama şirketlerinin deneyimlerini inceleyerek en iyi çözümleri birleştirdi ve büyüme engellerini ortadan kaldırdı.',
      countryProductLines: [
        { country: 'Almanya', specialty: 'Takviye edici gıdalar, zenginleştirilmiş besinler ve ev aletleri' },
        { country: 'İsviçre', specialty: 'Premium sınıf özel kozmetik ürünleri' },
        { country: 'Japonya', specialty: 'Özgün kişisel hijyen ürünleri, temizleyiciler ve bebek ürünleri' },
        {
          country: 'İtalya',
          specialty: 'Giyim, iç giyim, tekstil, çocuklar ve yetişkinler için mavi ışık koruyucu gözlükler, valiz ve aksesuarlar',
        },
        { country: 'Çin', specialty: 'Kişisel bakım ve ev için özel ekolojik ürünler' },
        {
          country: 'Fransa',
          specialty: 'Parfümeri, bebek bakım ürünleri, seçkin içecekler, mücevherler ve lüks eko-ürünler',
        },
      ],
      brandPortfolio: [
        { country: 'İsviçre', focus: 'Premium kozmetik ve cilt bakımı' },
        { country: 'Çin', focus: 'Ev için özel ekolojik ürünler' },
        { country: 'Japonya', focus: 'Özgün kişisel hijyen ürünleri' },
        { country: 'Almanya', focus: 'Zenginleştirilmiş gıdalar ve takviyeler' },
        { country: 'Japonya', focus: 'Ev eko-ürünleri ve çocuk bakım serisi' },
        { country: 'Fransa', focus: 'Seçkin içecekler ve parfümeri' },
        { country: 'İtalya', focus: 'Giyim, iç giyim, tekstil ve aksesuarlar' },
        { country: 'Fransa', focus: 'Mücevher koleksiyonu ve lüks aksesuarlar' },
      ],
      starterPackageSummary:
        'GreenLeaf Family işinizi $400 başlangıç paketiyle kurabilirsiniz: şirket size ürünleri %50 indirimle alabileceğiniz $1.500 değerinde hediye kupon bakiyesi tanımlar ve %10 ek nakit iade (cashback) sunar. Yatırımınız başlangıç seti ve kuponlarla kendini amorti eder.',
      marketingHighlights: [
        'Hibrit sistem: Binary + Klasik ağ pazarlama planı — 10 gelir türü ve bunların 3’ü günlük ödenir.',
        'Basamak yok, denge zorunluluğu yok, döngü yok, kesinti yok ve kariyer geçme yok.',
        'Zorunlu aylık aktiflik alışverişi ve katalogla satış zorunluluğu yoktur.',
        'Takvim ayı kavramı yoktur — ciro sıfırlanmaz ve birikerek liderlik kademelerine kademeli yükseliş sağlar.',
        'Kariyer ve statü teyidi gerekmez; statüye yükselmek için doğrudan davet ettiklerinizi takip etmeniz şart değildir.',
        'Yan kol hacmi şartı olmadan PV alışverişlerinden 50. derinlik seviyesine kadar kazanç.',
        'Her şey dahil seyahatler, biyobozunur ambalajlı kaliteli eko-ürünler ve istikrarlı pasif gelir.',
      ],
      internationalRegions: [
        'Çin (Suzhou — Genel Merkez)',
        'Kırgızistan',
        'Kazakistan',
        'Özbekistan',
        'Rusya',
        'Türkiye (Antalya)',
        'Güneydoğu Asya',
      ],
      autoBonusSummary:
        'GreenLeaf Araç Programı, ikili kollarda sürdürülebilir ciro artışı sağlayan ve kişisel PV aktifliğini koruyan lider ve direktörleri ödüllendirir. Uzun vadeli oto promosyon sonuçları uluslararası şirket konferanslarında açıklanır.',
      autoBonusRequirements: [
        'Promosyon döneminde Yönetici (Manager), Direktör veya üstü kariyere ulaşmak ve korumak.',
        'İkili organizasyonun kısa ve uzun kollarında kesintisiz birikimli ciro artışı.',
        'Düzenli kişisel PV aktifliği ve GreenLeaf iş ortağı etik kurallarına uyum.',
        'Gerçek kişiler (bireysel katılımcılar) için uygundur (şirket kurma zorunluluğu olmadan kişisel iş ortağı ID ve kimlik ile katılım).',
      ],
      autoBonusRewards: [
        {
          tier: 'Yönetici / Kıdemli Yönetici Seviyesi',
          vehicleClass: 'Kurumsal araç hibesi (Business Sedan)',
          requirement: 'Promosyon döneminde kısa kol hedef hacmi + kişisel PV tamamlama',
          extraBonus: '3 dönem boyunca kariyeri koruma karşılığında ek nakit primi',
        },
        {
          tier: 'Direktör / Kıdemli Direktör Seviyesi',
          vehicleClass: 'Üst segment sedan veya premium SUV',
          requirement: '2+ nitelikli kol geliştirme ve onaylanmış liderlik cirosu',
          extraBonus: 'Suzhou’daki uluslararası teslim törenine öncelikli davet',
        },
        {
          tier: '1–6 Yıldız Direktör Seviyesi',
          vehicleClass: 'Amiral gemisi lüks araç + konut / liderlik fonu',
          requirement: 'Yüksek uluslararası organizasyon cirosu ve direktör ekiplerine mentorluk',
          extraBonus: 'Küresel liderlik havuzu paylaşımına ve VIP zirvelere katılım',
        },
      ],
    },
    products: {
      'prod-sealuxe-serum': {
        name: 'Sealuxe Deniz Kolajenli Nemlendirici Serum ve Krem',
        brand: 'Sealuxe (İsviçre)',
        unit: '30 ml + 50 ml',
        description:
          'İsviçre CRB araştırma merkezi ve Intercos laboratuvarları iş birliğiyle geliştirilen yaşlanma karşıtı lüks bakım. Hidrolipidik bariyeri onarır ve cilt elastikiyetini artırır.',
        ingredients:
          'Hidrolize deniz kolajeni, düşük moleküler ağırlıklı hyaluronik asit, niasinamid, kahverengi alg özü, skualan, E vitamini.',
        usage:
          'Sabah ve akşam temizlenmiş yüz ve boyun bölgesine 2–3 damla serum uygulayın, ardından hafif vuruşlarla nemlendirici kremle sabitleyin.',
      },
      'prod-sealuxe-cleanser': {
        name: 'Sealuxe Derinlemesine Temizleyen Amino Asit Köpüğü',
        brand: 'Sealuxe (İsviçre)',
        unit: '100 g',
        description:
          'Nötr pH değerine sahip bitkisel amino asit bazlı nazik temizleyici. Kuruluk hissi bırakmadan makyajı ve kirleri arındırır.',
        ingredients: 'Sodyum kokoil glutamat, yeşil çay özü, aloe vera, gliserin, pantenol (Provitamin B5).',
        usage: 'Az miktarda ürünü ılık suyla avucunuzda köpürtün, yüzünüze 30 saniye masaj yaparak uygulayın ve durulayın.',
      },
      'prod-carich-bamboo-kit': {
        name: 'Carich Set: Ağartılmamış Bambu Mendil ve Ağız Bakım Seti',
        brand: 'Carich (Japonya)',
        unit: 'Set (mendil + macun + fırça)',
        description:
          'Klorlu ağartma içermeyen %100 doğal bambu lifinden günlük eko set ve florürsüz bitkisel diş macunu.',
        ingredients:
          '%100 doğal bambu selülozu; macun: yeşil çay yaprağı özü, nane, ksilitol, yumuşak silika.',
        usage:
          'Bambu mendiller hassas cilt ve bebek bakımı için uygundur. Dişlerinizi günde 2 kez 2–3 dakika fırçalayın.',
      },
      'prod-carich-toothpaste': {
        name: 'Carich Yeşil Çaylı Bitkisel Diş Macunu (Florürsüz)',
        brand: 'Carich (Japonya)',
        unit: '120 g',
        description:
          'Diş eti koruması, ferah nefes ve plakların nazikçe giderilmesi için yeşil çay polifenolleri içeren günlük bakım macunu.',
        ingredients: 'Sorbitol, hidratlı silika, Camellia Sinensis yeşil çay özü, mentol, hanımeli özü.',
        usage: 'Yumuşak bir fırçaya bezelye büyüklüğünde macun sürerek sabah ve yatmadan önce fırçalayın.',
      },
      'prod-ilife-home-care': {
        name: 'iLife Konsantre Eko Çamaşır Jeli ve Ev Yüzey Temizleyici',
        brand: 'iLife (Çin)',
        unit: '1000 ml + 500 ml',
        description:
          'Fosfat, sert boya ve keskin koku içermeyen bitkisel yüzey aktif maddelerle biyolojik olarak parçalanabilen çamaşır ve ev bakım formülleri.',
        ingredients: 'Bitkisel noniyonik yüzey aktifler, enzimler, doğal okaliptüs yağı, sitrik asit, saf su.',
        usage:
          'Çamaşır için 5 kg yük başına 20–30 ml kullanın. Yüzey temizliği için püskürtüp kuru bir bezle silin.',
      },
      'prod-ilife-pods': {
        name: 'iLife Enzimli 5’i 1 Arada Çamaşır Kapsülü',
        brand: 'iLife (Çin)',
        unit: '30 kapsül',
        description:
          'Çok amaçlı suda çözünen kapsüller: derin temizlik, renk koruma, yumuşatma, antibakteriyel etki ve hafif taze koku.',
        ingredients: 'Konsantre bitkisel yüzey aktifler, proteaz ve amilaz kompleksi, gliserin, doğal esansiyel yağlar.',
        usage: 'Boş tambura 1 kapsül yerleştirin, ardından çamaşırları ekleyip 30°C ve üzeri programı seçin.',
      },
      'prod-nilrich-wellness': {
        name: 'Nilrich Zenginleştirilmiş Sağlık Kompleksi ve Fonksiyonel Beslenme',
        brand: 'Nilrich (Almanya)',
        unit: '60 kapsül / saşe',
        description:
          'Bağışıklık, enerji ve hücresel dengeyi desteklemek için Alman formülasyonlu fonksiyonel beslenme ve takviye kompleksi.',
        ingredients: 'Doğal spirulina, filiz özleri, vitamin-mineral kompleksi, diyet lifleri.',
        usage: 'Yemek sırasında bol su ile günde 1–2 porsiyon tüketin.',
      },
      'prod-kardli-kids': {
        name: 'Kardli Ev ve Hassas Çocuk Bakımı Eko Seti',
        brand: 'Kardli (Japonya)',
        unit: 'Aile Seti',
        description:
          'Japon yumuşaklık ve güvenlik standartları: doğal bambu lifinden tekstil ve çocuklar ile ev için hipoalerjenik ürünler.',
        ingredients: 'Organik bambu ve pamuk lifi, boya ve parfüm içermeyen yumuşak bitki özleri.',
        usage: 'Günlük çocuk bakımı ve hassas ciltler için idealdir.',
      },
      'prod-chaneri-parfum': {
        name: 'Chaneri Fransız Parfümeri ve Seçkin İçecek Koleksiyonu',
        brand: 'Chaneri (Fransa)',
        unit: '50 ml Eau de Parfum',
        description:
          'Doğal esansiyel yağlarla kalıcı etki sunan zarif Fransız parfüm kompozisyonları ve seçkin koleksiyon içecekleri.',
        ingredients: 'Grasse bölgesinden doğal çiçek ve odunsu esanslar, bergamot, beyaz sedir, misk notaları.',
        usage: '15–20 cm mesafeden nabız noktalarına (bilek, boyun) sıkın.',
      },
      'prod-marvisia-textile': {
        name: 'Marvisia İtalyan Tekstili, İç Giyim ve Koruyucu Gözlükler',
        brand: 'Marvisia (İtalya)',
        unit: 'Özel Seri',
        description:
          'İtalyan tasarımı: nefes alan iç giyim ve tekstil, çocuklar ve yetişkinler için mavi ışık korumalı gözlükler, valiz ve aksesuarlar.',
        ingredients: 'Modal ve pamuk içeren nefes alan doğal kumaşlar, yansıma önleyici filtreli polikarbonat lensler.',
        usage: 'Ekran başında ve günlük yaşamda gözlüğü kullanın; tekstil ürünlerini 30°C’de hassas yıkayın.',
      },
      'prod-cabevin-jewelry': {
        name: 'Cabevin Fransız Mücevher Koleksiyonu',
        brand: 'Cabevin (Fransa)',
        unit: 'Hediye Kutusu',
        description:
          'İş ve özel davet görünümleri için dayanıklı kaplamaya sahip zarif Fransız Cabevin mücevher serisi.',
        ingredients: 'Hipoalerjenik kuyumcu alaşımı, değerli tonlarda galvanik kaplama, kesme kristaller.',
        usage: 'Özel kadife kutusunda saklayın, sert temizlik kimyasallarıyla temas ettirmeyin.',
      },
    },
    promotions: {
      'promo-suzhou-summit': {
        title: 'Uluslararası İş Forumu ve Suzhou GreenLeaf Fabrikaları Gezisi',
        destination: 'Suzhou, Çin (Genel Merkez ve Endüstriyel Park)',
        dateRange: 'İlkbahar / Sonbahar 2026',
        conditions:
          'İkili kollarda kariyer büyümesi, Yönetici/Direktör rütbesi ve hesap döneminde kişisel PV aktifliği.',
        summary:
          'GreenLeaf’in yüksek teknolojili temiz üretim tesislerini ziyaret, şirket yönetimiyle buluşma, Suzhou bahçelerinde kültür programı ve liderler gala yemeği.',
      },
      'promo-antalya-retreat': {
        title: 'Antalya Akdeniz Liderlik Konferansı',
        destination: 'Antalya, Türkiye (Greenleaf Global Akdeniz desteğiyle)',
        dateRange: 'Ekim 2026',
        conditions:
          '4 aylık promosyon döneminde birikimli grup cirosu ve en az 2 aktif iş ortağı hattının geliştirilmesi.',
        summary:
          'Akdeniz kıyısında beş günlük eğitim kampı: organizasyon ölçeklendirme atölyeleri, BDT ve Türkiye liderleriyle networking.',
      },
      'promo-welcome-pack': {
        title: 'Yeni F2C2C İş Ortakları İçin Başlangıç Eko-Promosyonu',
        destination: 'Tüm Bölge Hizmet Merkezleri (BDT, Orta Asya, Türkiye)',
        dateRange: 'Sürekli Geçerli',
        conditions:
          'Başlangıç PV tanımlaması ve ortak fiyatlarına erişim sağlayan tek seferlik başlangıç paketi kaydı.',
        summary:
          'Sealuxe, Carich ve iLife’ın en popüler ürünlerinden oluşan başlangıç setini indirimli alın, kişisel ID ve akademi erişimi kazanın.',
      },
    },
    news: {
      'news-1': {
        title: 'Orta Asya ve Türkiye’de Lojistik ve Hizmet Merkezleri Genişliyor',
        category: 'Kurumsal Haberler',
        summary:
          'Bişkek, Almatı, Taşkent ve Antalya’ya sertifikalı GreenLeaf ürünlerinin doğrudan sevkiyatı güçlendirildi.',
        body: 'Orta Asya ve Türkiye’deki iş ortakları hızlı gümrükleme süreçlerinden yararlanarak Suzhou üretim kompleksinden gelen güncel Sealuxe, Carich ve iLife serilerine doğrudan erişim sağlıyor.',
      },
      'news-2': {
        title: 'Deniz Biyo-Kompleksli Yenilenmiş Sealuxe Serisi Katalogda',
        category: 'Yeni Ürünler',
        summary:
          'İsviçreli CRB ve İtalyan Intercos laboratuvar formülleri iş ortakları için artık daha erişilebilir.',
        body: 'Sealuxe lüks cilt bakım serisi yüksek biyoyararlanımlı konsantre serumlar ve amino asit temizleyicilerle zenginleştirildi.',
      },
    },
    lessons: {
      'lesson-1': {
        title: 'F2C2C Modeli ve GreenLeaf Hibrit Pazarlama Planı: Başlangıçtan 12 Seviyeye',
        duration: '28 dk',
        instructor: 'Naarkan Nazarova',
        summary:
          'İkili kolların yapısı, sıfırlanmayan birikimli ciro analizi ve 12 derinlik seviyesinden pasif gelir hesaplaması.',
        keyTakeaways: [
          '“Garanti bonus” ve takım binary bonusu nasıl çalışır',
          'Düzenli ödemeler için büyük ve kısa kol dengesi',
          'Yönetici ve Direktör kariyerlerine çıkış stratejisi',
        ],
      },
      'lesson-2': {
        title: 'Ürün Uzmanlığı: Uygulamada Sealuxe, Carich ve iLife',
        duration: '34 dk',
        instructor: 'GreenLeaf Uzman Kurulu',
        summary:
          'İçerikleri, uluslararası GMP / ISO9001 / Helal standartlarını ve bambu selülozu ile deniz kolajeninin avantajlarını inceliyoruz.',
        keyTakeaways: [
          'Sealuxe lüks kozmetik serisinin (CRB & Intercos) temel farkları',
          'Sunumlarda iLife ev temizlik ürünlerinin ekolojik gücünü gösterme',
          'Aile için bütünsel ev bakım seti oluşturma',
        ],
      },
      'lesson-3': {
        title: 'Baskı Kurmadan Danışmanlık Odaklı Eko-Ürün Satışı',
        duration: '22 dk',
        instructor: 'Naarkan Nazarova',
        summary:
          'Müşteri ihtiyacını belirleme yöntemi, ev ve online sunum yapma ve sadık müşteri tabanı oluşturma.',
        keyTakeaways: [
          'Cilt bakımı ve sağlık danışmanlığında ilk 3 adım',
          'Tek seferlik alıcıyı düzenli F2C2C müşterisine dönüştürme',
          'Fiyat, kalite ve sertifika sorularını profesyonel yanıtlama',
        ],
      },
      'lesson-4': {
        title: 'Girişimci Psikolojisi ve Ağ Pazarlamada Sürdürülebilir Motivasyon',
        duration: '25 dk',
        instructor: 'Liderlik Akademisi',
        summary:
          'İlk sunum kaygısını aşma, kişisel sınırları belirleme, 90 günlük hedef planlama ve retlerle başa çıkma.',
        keyTakeaways: [
          'Tüketici zihniyetinden işletme sahibi zihniyetine geçiş',
          'Uzun vadeli sonuç getiren günlük alışkanlıklar',
          'Adaylarla iletişimde duygusal zekâ',
        ],
      },
      'lesson-5': {
        title: 'Liderlik ve Kopyalama: Uluslararası Ekip İnşa Etmek',
        duration: '36 dk',
        instructor: 'Naarkan Nazarova',
        summary:
          'İlk 72 saatte yeni ortak başlatma sistemi, bölge toplantıları düzenleme ve Kırgızistan, Kazakistan, Özbekistan ile Türkiye’de ölçeklenme.',
        keyTakeaways: [
          'İlk 3 günde yeni iş ortağı adaptasyon kontrol listesi',
          'Güçlü liderlik dikeyi kurma ve mentorluk',
          'Ekibi oto bonus ve uluslararası seyahatlere hazırlama',
        ],
      },
    },
    serviceCenters: {
      'sc-bishkek': {
        country: 'Kırgızistan',
        city: 'Bişkek',
        name: 'GreenLeaf Bişkek Hizmet Merkezi',
        address: 'Kievskaya Cad. / Merkez İş Bölgesi (bölge danışmanından teyit edilir)',
        hours: 'Pzt–Cmt: 10:00 – 19:00',
      },
      'sc-osh': {
        country: 'Kırgızistan',
        city: 'Oş',
        name: 'GreenLeaf Oş Bilgi Merkezi',
        address: 'Kurmanjan Datka Cad., teslimat ve eğitim hizmet noktası',
        hours: 'Pzt–Cmt: 10:00 – 18:30',
      },
      'sc-almaty': {
        country: 'Kazakistan',
        city: 'Almatı',
        name: 'GreenLeaf Almatı Bölge Merkezi',
        address: 'Almaly Bölgesi, ortak destek ve sipariş teslim merkezi',
        hours: 'Pzt–Cmt: 10:00 – 19:00',
      },
      'sc-tashkent': {
        country: 'Özbekistan',
        city: 'Taşkent',
        name: 'Taşkent Lojistik ve Hizmet Noktası',
        address: 'Müşteri ve distribütör destek merkez ofisi',
        hours: 'Pzt–Cmt: 10:00 – 19:00',
      },
      'sc-antalya': {
        country: 'Türkiye',
        city: 'Antalya',
        name: 'Greenleaf Global Akdeniz Merkezi',
        address: 'Antalya, Türkiye — Resmî Gösterim ve Lojistik Merkezi',
        hours: 'Pzt–Cmt: 09:30 – 18:30',
      },
      'sc-moscow': {
        country: 'Rusya',
        city: 'Moskova',
        name: 'GreenLeaf Moskova Teslimat ve Eğitim Merkezi',
        address: 'İş ortaklığı ağı merkez hizmet ofisi',
        hours: 'Pzt–Cmt: 10:00 – 20:00',
      },
    },
    socials: {
      'soc-ig': {
        description: 'Sealuxe ve Carich ürün incelemeleri, seyahat fotoğrafları ve ekip etkinlikleri.',
      },
      'soc-tt': {
        description: 'iLife eko-ürünleriyle kısa video deneyleri ve günlük bakım ipuçları.',
      },
      'soc-fb': {
        description: 'Resmi şirket duyuruları, konferanslar ve uluslararası paylaşımlar.',
      },
      'soc-tg': {
        description: 'Günlük haberler, fiyat listeleri, pazarlama planı sunumları ve eğitimler.',
      },
      'soc-yt': {
        description: 'Tam ders videoları, pazarlama planı webinarları ve Suzhou fabrika belgeselleri.',
      },
      'soc-wa': {
        handle: 'Doğrudan Danışman Hattı',
        description: 'Ortak kaydı, siparişler ve hizmet merkezleri için hızlı WhatsApp desteği.',
      },
    },
    marketingLevels: {
      1: {
        title: '1. Seviye — Kişisel Tavsiye',
        qualification: 'Ortak / VIP',
        notes: 'Doğrudan davet edilen ortakların ilk sırası ve kişisel tekrar siparişler',
      },
      2: {
        title: '2. Seviye — Ekip Kopyalama',
        qualification: 'Ortak / VIP',
        notes: 'Ay sonunda sıfırlanmayan birikimli hacim',
      },
      3: {
        title: '3. Seviye — Kol Geliştirme',
        qualification: 'Ortak / VIP',
        notes: 'Aktif kayıt ve tekrar alışverişlerin birleşimi',
      },
      4: {
        title: '4. Seviye — Derinlik Cirosu',
        qualification: 'Yönetici',
        notes: 'Temel grup hacmine ulaşıldığında açılır',
      },
      5: {
        title: '5. Seviye — Tüketim Ağı',
        qualification: 'Yönetici',
        notes: 'Günlük ihtiyaç ürünlerinin düzenli alımından pasif getiri',
      },
      6: {
        title: '6. Seviye — Bölgesel Büyüme',
        qualification: 'Kıdemli Yönetici',
        notes: 'Kısa kolun ek ikili (binary) denge primi',
      },
      7: {
        title: '7. Seviye — Liderlik Derinliği',
        qualification: 'Kıdemli Yönetici',
        notes: 'Genişletilmiş tüketici ağı kapsamı',
      },
      8: {
        title: '8. Seviye — Direktör Katmanı',
        qualification: 'Direktör',
        notes: 'Seyahat promosyonlarına katılım hakkı',
      },
      9: {
        title: '9. Seviye — Ölçeklendirme',
        qualification: 'Direktör',
        notes: 'Bölgedeki tüm aktif yapılardan prim tahakkuku',
      },
      10: {
        title: '10. Seviye — Uluslararası Ağ',
        qualification: 'Kıdemli Direktör',
        notes: 'Kurumsal araç programına erişim',
      },
      11: {
        title: '11. Seviye — Sürdürülebilir Pasif Gelir',
        qualification: 'Kıdemli Direktör',
        notes: 'Tekrar tüketimden gelen yüksek artık gelir',
      },
      12: {
        title: '12. Seviye — Liderlik Havuzu',
        qualification: '1–6 Yıldız Direktör',
        depthRate: '%1 + havuz',
        notes: '12 seviyeli temel tablonun maksimum derinliği ve liderlik ödülleri',
      },
    },
    qualifications: {
      q1: {
        rank: 'Ortak (VIP)',
        requirement: 'Başlangıç kaydı ve kişisel PV hacmi',
        privileges: 'F2C2C toptan fiyatları, binary bonus, garanti bonus ve 1–3. seviye ödemeleri',
      },
      q2: {
        rank: 'Yönetici',
        requirement: 'İki kolda biriken grup cirosu',
        privileges: 'Ödeme derinliğinin genişlemesi, temel promosyonlara katılım',
      },
      q3: {
        rank: 'Kıdemli Yönetici',
        requirement: 'Her iki kolda nitelikli ortakların geliştirilmesi',
        privileges: 'Artırılmış ekip primleri ve eğitimlerde öncelik',
      },
      q4: {
        rank: 'Direktör',
        requirement: 'İkili kollarda istikrarlı denge ve kişisel aktiflik',
        privileges: 'Uluslararası seyahatlere ve oto programa katılım hakkı',
      },
      q5: {
        rank: 'Kıdemli Direktör',
        requirement: 'Organizasyonda direktör ekiplerinin bulunması',
        privileges: 'Premium sınıf araç ödülü ve liderlik primleri',
      },
      'q-star-1': {
        rank: '1 Yıldız Direktör',
        requirement: '1 yıldızlı direktör kolu geliştirme ve istikrarlı grup hacmi',
        privileges: 'Liderlik havuzu, oto program ve her şey dahil öncelikli seyahatler',
      },
      'q-star-2': {
        rank: '2 Yıldız Direktör',
        requirement: 'Organizasyonun iki yönünde direktör ekiplerinin büyümesi',
        privileges: 'Artırılmış liderlik ödül oranı ve VIP etkinlikler',
      },
      'q-star-3': {
        rank: '3 Yıldız Direktör',
        requirement: 'Üç yıldız seviyesinde istikrarlı uluslararası ciro',
        privileges: 'Uluslararası liderlik tatilleri ve genişletilmiş ödül fonu',
      },
      'q-star-4': {
        rank: '4 Yıldız Direktör',
        requirement: 'Bölgesel ekiplerin ve direktör kollarının ölçeklendirilmesi',
        privileges: 'Üst segment oto bonus ve küresel liderlik bonusları',
      },
      'q-star-5': {
        rank: '5 Yıldız Direktör',
        requirement: 'Geniş uluslararası ortak ağı ve lider mentorluğu',
        privileges: 'Şirketin küresel kâr paylaşımında yüksek pay',
      },
      'q-star-6': {
        rank: '6 Yıldız Direktör',
        requirement: 'GreenLeaf kurumsal liderliğinin en üst yıldız statüsü',
        privileges: 'Maksimum ayrıcalıklar, küresel liderlik havuzu ve Suzhou zirveleri',
      },
    },
  },
  uz: {
    countries: {
      Китай: 'Xitoy',
      Россия: 'Rossiya',
      Узбекистан: "O'zbekiston",
      Казахстан: "Qozog'iston",
      Кыргызстан: "Qirg'iziston",
      Таджикистан: 'Tojikiston',
      Туркменистан: 'Turkmaniston',
      Монголия: "Mo'g'uliston",
      США: 'AQSh',
      Мексика: 'Meksika',
      Германия: 'Germaniya',
      Италия: 'Italiya',
      Швейцария: 'Shveytsariya',
      'Южная Корея': 'Janubiy Koreya',
      Турция: 'Turkiya',
      Чехия: 'Chexiya',
      ОАЭ: 'BAA',
      Иран: 'Eron',
      Беларусь: 'Belarus',
      Грузия: 'Gruziya',
      Армения: 'Armaniston',
      Азербайджан: 'Ozarbayjon',
      Латвия: 'Latviya',
      Литва: 'Litva',
      Малайзия: 'Malayziya',
      Индонезия: 'Indoneziya',
      Камбоджа: 'Kambodja',
      Вьетнам: 'Vyetnam',
      Таиланд: 'Tailand',
      Филиппины: 'Filippin',
      Сингапур: 'Singapur',
      Лаос: 'Laos',
      Пакистан: 'Pokiston',
      Нигерия: 'Nigeriya',
      ЮАР: 'JAR',
      Камерун: 'Kamerun',
      Гана: 'Gana',
      Намибия: 'Namibiya',
      Мозамбик: 'Mozambik',
      Ботсвана: 'Botsvana',
      "Кот-д'Ивуар": "Kot-d'Ivuar",
      Замбия: 'Zambiya',
      Япония: 'Yaponiya',
      Франция: 'Fransiya',
      'Саудовская Аравия': 'Saudiya Arabistoni',
    },
    corporate: {
      campusArea: '106 800 m²',
      mission: "Butun dunyodagi insonlarni sog'lom, go'zal, ta'minlangan va baxtli qilish.",
      tenet: "Born for Beauty — Go'zallik va ekologik hayot uchun yaratilgan.",
      historySummary:
        "1998-yilda Suchjouda (Szyansu provinsiyasi, Xitoy) ilmiy baza bilan tashkil etilgan GreenLeaf korporatsiyasi ISO9001, GMP va Halol standartlari bo'yicha sertifikatlangan Grade 100 000 va 10 000 toza sexlarga ega 106 800 m² dan ortiq shaxsiy sanoat parkini barpo etishga $68 milliondan ziyod sarmoya kiritgan. 2016-yil 16-martda XXR Savdo vazirligi kompaniyaga to'g'ridan-to'g'ri savdo litsenziyasini berib, MDH, Markaziy Osiyo, Turkiya va Janubi-Sharqiy Osiyoda xalqaro rivojlanishni ochib berdi.",
      rdPartners: 'Intercos Group (Italiya) va CRB (Shveytsariya terini tadqiq qilish markazi)',
      plantationsAndLabs:
        "Shaxsiy bambuk va aloe plantatsiyalari, Suchjoudagi o'z zavodlari va ilmiy-texnik laboratoriyalari — mahsulotlar vositachilarsiz, to'g'ridan-to'g'ri biologik parchalanadigan eko-qadoqlarda ishlab chiqariladi.",
      certificates: ['GMP', 'ISO', 'Halol'],
      assortmentCount: 'Taxminan 4 000 turdagi mahsulot (7 000 tagacha kengaytirilishi kutilmoqda)',
      mlmPreparationYears:
        "MLM-segmentini 5 yillik tayyorlash: GreenLeaf mutaxassislari jahon tarmoq kompaniyalari tajribasini o'rganib, eng yaxshi yechimlarni birlashtirdi va o'sishga to'sqinlik qiladigan cheklovlarni bartaraf etdi.",
      countryProductLines: [
        { country: 'Germaniya', specialty: 'BFQlar, boyitilgan oziq-ovqat mahsulotlari va maishiy texnika' },
        { country: 'Shveytsariya', specialty: 'Premium toifadagi eksklyuziv kosmetika' },
        { country: 'Yaponiya', specialty: 'Noyob shaxsiy gigiyena buyumlari, tozalash vositalari va bolalar tovarlari' },
        {
          country: 'Italiya',
          specialty: "Kiyim-kechak, ichki kiyim, tekstil, bolalar va kattalar uchun nurlanishdan himoyalovchi ko'zoynaklar, chamadonlar va aksessuarlar",
        },
        { country: 'Xitoy', specialty: 'Shaxsiy gigiyena va uy uchun eksklyuziv eko-tovarlar' },
        {
          country: 'Fransiya',
          specialty: 'Parfyumeriya (atirlar), bolalar anjomlari, elita ichimliklar, zargarlik buyumlari va premium eko-tovarlar',
        },
      ],
      brandPortfolio: [
        { country: 'Shveytsariya', focus: 'Premium toifadagi kosmetika va terini parvarish qilish' },
        { country: 'Xitoy', focus: 'Uy uchun eksklyuziv eko-tovarlar' },
        { country: 'Yaponiya', focus: 'Noyob shaxsiy gigiyena buyumlari' },
        { country: 'Germaniya', focus: 'Boyitilgan oziq-ovqat mahsulotlari va BFQlar' },
        { country: 'Yaponiya', focus: 'Uy uchun eko-mahsulotlar va bolalar tovarlari' },
        { country: 'Fransiya', focus: 'Elita ichimliklar va parfyumeriya (atirlar)' },
        { country: 'Italiya', focus: 'Kiyim-kechak, ichki kiyim, tekstil va aksessuarlar' },
        { country: 'Fransiya', focus: 'Zargarlik buyumlari va premium aksessuarlar' },
      ],
      starterPackageSummary:
        "GreenLeaf Family shaxsiy biznesini $400 start paketidan boshlash mumkin: korporatsiya sizga $1 500 vaucher sovg'a pulini taqdim etadi, uning yordamida mahsulotlarni 50% chegirma bilan xarid qilishingiz va 10% keshbek olishingiz mumkin. Sarmoya start to'plami va vaucherlar bilan o'zini qoplaydi.",
      marketingHighlights: [
        'Kombinatsiyalangan tizim: Binar + Klassika, tarmoqli marketing rejasi — 10 xil daromad, shundan 3 tasi har kuni toʻlanadi.',
        'Bosqichlar yoʻq, balans yoʻq, sikllik yoʻq, kesishlar va oʻtib ketishlar yoʻq.',
        'Majburiy oylik xarid faollashtiruvi va katalog boʻyicha sotish shart emas.',
        'Kalendar oyi tushunchasi yoʻq — tovar aylanmasi kuyib ketmaydi va jamgʻarilib, yetakchilik darajalariga bosqichma-bosqich chiqish imkonini beradi.',
        'Kvalifikatsiya va maqomlarni tasdiqlash talab etilmaydi; maqomga chiqish uchun shaxsan taklif qilinganlarni ortidan ergashtirish shart emas.',
        'Yon hajm talabisiz PV xaridlari boʻyicha 50-darajagacha toʻlovlar.',
        'Tayyor sayohatlar, biologik parchalanadigan qadoqdagi sifatli eko-mahsulotlar va barqaror passiv daromad.',
      ],
      internationalRegions: [
        'Xitoy (Suchjou — Bosh ofis)',
        "Qirg'iziston",
        "Qozog'iston",
        "O'zbekiston",
        'Rossiya',
        'Turkiya (Antaliya)',
        'Janubi-Sharqiy Osiyo',
      ],
      autoBonusSummary:
        "GreenLeaf avtomobil dasturi binar tarmoqlarda tovar aylanmasining barqaror o'sishi va shaxsiy PV faolligini saqlagan faol yetakchi va direktorlarni rag'batlantiradi. Uzoq muddatli avtopromoushnlar yakunlari korporatsiyaning xalqaro anjumanlarida e'lon qilinadi.",
      autoBonusRequirements: [
        'Promoushn davrida Menejer, Direktor yoki undan yuqori kvalifikatsiyaga erishish va tasdiqlash.',
        'Binar tuzilmaning kichik va katta tarmoqlarida uzilishsiz barqaror jamgʻariluvchi tovar aylanmasi.',
        'Shaxsiy faollikni (PV) muntazam bajarish va GreenLeaf hamkori etika kodeksiga rioya qilish.',
        "Jismoniy shaxslar uchun ochiq (YTT yoki yuridik shaxs ochmasdan, shaxsiy hamkor ID raqami va shaxsni tasdiqlovchi hujjat orqali ro'yxatdan o'tish).",
      ],
      autoBonusRewards: [
        {
          tier: 'Menejer / Katta Menejer darajasi',
          vehicleClass: 'Korporativ avto-grant (biznes-sedan)',
          requirement: 'Promoushn davrida kichik tarmoq maqsadli hajmini + shaxsiy PVni bajarish',
          extraBonus: "3 hisob davri davomida darajani ushlab turganlik uchun qo'shimcha mukofot",
        },
        {
          tier: 'Direktor / Katta Direktor darajasi',
          vehicleClass: 'Vakillik sedani yoki premium toifadagi krossover',
          requirement: '2+ malakali tarmoqni rivojlantirish va tasdiqlangan yetakchilik aylanmasi',
          extraBonus: 'Suchjoudagi xalqaro topshirish marosimiga ustuvor taklifnoma',
        },
        {
          tier: 'Direktor 1–6 yulduz darajasi',
          vehicleClass: 'Flagman avtomobil + uy-joy / yetakchilik fondi',
          requirement: 'Tuzilmaning yuqori xalqaro tovar aylanmasi va direktorlik jamoalariga ustozlik',
          extraBonus: 'Yetakchilik pulini global taqsimlash va VIP-sammitlarda ishtirok etish',
        },
      ],
    },
    products: {
      'prod-sealuxe-serum': {
        name: 'Sealuxe Dengiz kollagenli namlovchi zardob va krem',
        brand: 'Sealuxe (Shveytsariya)',
        unit: '30 ml + 50 ml',
        description:
          'CRB tadqiqot markazi (Shveytsariya) va Intercos laboratoriyalari bilan hamkorlikda yaratilgan premium yoshartiruvchi parvarish. Terining gidrolipid toʻsigʻini tiklaydi va tarangligini oshiradi.',
        ingredients:
          'Gidrolizlangan dengiz kollageni, past molekulyar gialuron kislotasi, niatsinamid, qoʻngʻir suv oʻtlari ekstrakti, skvalan, E vitamini.',
        usage:
          'Ertalab va kechqurun tozalangan yuz va boʻyin terisiga 2–3 tomchi zardob surting, soʻngra yengil harakatlar bilan namlovchi krem surting.',
      },
      'prod-sealuxe-cleanser': {
        name: 'Sealuxe Chuqur tozalash uchun aminokislotali koʻpik',
        brand: 'Sealuxe (Shveytsariya)',
        unit: '100 g',
        description:
          'Neytral pH darajasiga ega oʻsimlik aminokislotalari asosidagi yumshoq tozalash vositasi. Quruqlik hissisiz kir va makiyajni mayin ketkazadi.',
        ingredients: 'Natriy kokoil glutamat, koʻk choy ekstrakti, aloe vera, glitserin, pantenol (B5 provitamini).',
        usage: 'Oz miqdordagi vositani iliq suv bilan kaftda koʻpirtirib, yuzni 30 soniya massaj qiling va yuving.',
      },
      'prod-carich-bamboo-kit': {
        name: 'Carich Toʻplami: oqartirilmagan bambuk salfetkalar va ogʻiz boʻshligʻi parvarishi',
        brand: 'Carich (Yaponiya)',
        unit: 'Toʻplam (salfetka + pasta + choʻtka)',
        description:
          'Xlorsiz oqartirilmagan 100% tabiiy bambuk tolasidan kundalik ekologik toʻplam va ftorsiz oʻtli tish pastasi.',
        ingredients:
          '100% tabiiy bambuk sellyulozasi; pasta: koʻk choy bargi ekstrakti, yalpiz, ksilit, yumshoq kremniy dioksidi.',
        usage:
          'Bambuk salfetkalar nozik yuz terisi va bolalar parvarishi uchun mos keladi. Tishlaringizni kuniga 2 marta 2–3 daqiqa yuving.',
      },
      'prod-carich-toothpaste': {
        name: 'Carich Koʻk choyli oʻt tish pastasi (ftorsiz)',
        brand: 'Carich (Yaponiya)',
        unit: '120 g',
        description:
          'Milkni himoya qilish, nafasni tozalash va blyashkani yumshoq ketkazish uchun koʻk choy polifenollari bilan kundalik profilaktik pasta.',
        ingredients: 'Sorbitol, gidratlangan kremnezem, Camellia Sinensis koʻk choy ekstrakti, mentol, shilvi ekstrakti.',
        usage: 'Yumshoq tish choʻtkasiga noʻxatdek miqdorda pasta surtib, ertalab va uxlashdan oldin tozalang.',
      },
      'prod-ilife-home-care': {
        name: 'iLife Kir yuvish uchun konsentrlangan eko-gel va uy tozalagich',
        brand: 'iLife (Xitoy)',
        unit: '1000 ml + 500 ml',
        description:
          'Fosfatlar, zararli boʻyoqlar va oʻtkir hidsiz ehtiyotkorona yuvish hamda xavfsiz tozalash uchun oʻsimlik sirt-faol moddalaridagi biologik parchalanadigan formulalar.',
        ingredients: 'Oʻsimlik noionogen sirt-faol moddalari, enzimlar, tabiiy evkalipt yogʻi, limon kislotasi, tozalangan suv.',
        usage:
          'Kir yuvish uchun 5 kg kiyimga 20–30 ml konsentrat ishlating. Tozalash uchun yuzaga sepib, quruq salfetka bilan arting.',
      },
      'prod-ilife-pods': {
        name: 'iLife Enzimli 5-in-1 kir yuvish kapsulalari',
        brand: 'iLife (Xitoy)',
        unit: '30 kapsula',
        description:
          'Koʻp funksiyali suvda eriydigan kapsulalar: chuqur tozalash, rangni himoya qilish, matoni yumshatish, antibakterial taʼsir va yengil toza hid.',
        ingredients: 'Konsentrlangan oʻsimlik sirt-faol moddalari, proteaza va amilaza kompleksi, glitserin, tabiiy efir moylari.',
        usage: 'Kir yuvish mashinasining boʻsh barabaniga 1 kapsula soling, soʻng kiyimlarni yuklab 30°C dan yuqori rejimni tanlang.',
      },
      'prod-nilrich-wellness': {
        name: 'Nilrich Boyitilgan sogʻlomlashtirish kompleksi va funksional ovqatlanish',
        brand: 'Nilrich (Germaniya)',
        unit: '60 kapsula / sashe',
        description:
          'Immunitet, quvvat va hujayra muvozanatini qoʻllab-quvvatlash uchun funksional ovqatlanish va BFQlarning nemis retsepturasi.',
        ingredients: 'Tabiiy spirulina, ungan don ekstraktlari, vitamin-mineral kompleksi, ozuqaviy tolalar.',
        usage: 'Ovqatlanish vaqtida toza suv bilan kuniga 1–2 porsiyadan iching.',
      },
      'prod-kardli-kids': {
        name: 'Kardli Uy va nozik bolalar parvarishi uchun eko-toʻplam',
        brand: 'Kardli (Yaponiya)',
        unit: 'Oilaviy toʻplam',
        description:
          'Yapon yumshoqlik va xavfsizlik standartlari: tabiiy bambuk tolasidan tekstil hamda bolalar va uy uchun gipoallergen vositalar.',
        ingredients: 'Organik bambuk va paxta tolasi, boʻyoq va atirlarsiz yumshoq oʻsimlik ekstraktlari.',
        usage: 'Kundalik bolalar parvarishi va sezgir teri uchun mos.',
      },
      'prod-chaneri-parfum': {
        name: 'Chaneri Fransuz parfyumeriyasi va elita ichimliklar kolleksiyasi',
        brand: 'Chaneri (Fransiya)',
        unit: '50 ml Eau de Parfum',
        description:
          'Tabiiy efir moylari va uzoq saqlanuvchi iforga ega nafis fransuz parfyumeriya kompozitsiyalari hamda kolleksion ichimliklar.',
        ingredients: 'Grass hududining tabiiy gul va yogʻoch essensiyalari, bergamot, oq kedr, mushk notalari.',
        usage: '15–20 sm masofadan puls nuqtalariga (bilak, boʻyin) seping.',
      },
      'prod-marvisia-textile': {
        name: 'Marvisia Italiya tekstili, ichki kiyim va himoya koʻzoynaklari',
        brand: 'Marvisia (Italiya)',
        unit: 'Maxsus seriya',
        description:
          'Italiya dizayni: nafas oluvchi ichki kiyim va tekstil, bolalar va kattalar uchun koʻk nurlanishdan himoya qiluvchi koʻzoynaklar, chamadonlar va aksessuarlar.',
        ingredients: 'Modal va paxtali nafas oluvchi tabiiy matolar, aks ettirishga qarshi filtrli polikarbonat linzalar.',
        usage: 'Ekran qarshisida va kundalik hayotda koʻzoynak taqing; tekstilni 30°C da ehtiyotkorona yuving.',
      },
      'prod-cabevin-jewelry': {
        name: 'Cabevin Zargarlik buyumlarining fransuz kolleksiyasi',
        brand: 'Cabevin (Fransiya)',
        unit: 'Sovgʻa gʻilofi',
        description:
          'Ishbilarmon va tantanali qiyofa uchun mustahkam qoplamali Cabevin fransuz liniyasining nafis zargarlik buyumlari.',
        ingredients: 'Gipoallergen zargarlik qotishmasi, olijanob tusdagi galvanik qoplama, qirrali kristallar.',
        usage: 'Shaxsiy baxmal qutida saqlang, kuchli yuvish vositalaridan ehtiyot qiling.',
      },
    },
    promotions: {
      'promo-suzhou-summit': {
        title: 'Xalqaro biznes-forum va Suchjoudagi GreenLeaf zavodlariga ekskursiya',
        destination: 'Suchjou, Xitoy (Bosh ofis va sanoat parki)',
        dateRange: 'Bahor / Kuz 2026',
        conditions:
          'Binar tarmoqlar boʻyicha kvalifikatsion oʻsishni bajarish, Menejer/Direktor darajasini tasdiqlash va hisob davrida shaxsiy PV faolligi.',
        summary:
          'GreenLeaf yuqori texnologiyali toza sexlariga tashrif, korporatsiya rahbariyati bilan uchrashuv, Suchjou bogʻlarida madaniy dastur va yetakchilar gala-kechasi.',
      },
      'promo-antalya-retreat': {
        title: 'Antaliyadagi Oʻrta yer dengizi yetakchilik konferensiyasi',
        destination: 'Antaliya, Turkiya (Greenleaf Global Akdeniz koʻmagida)',
        dateRange: 'Oktyabr 2026',
        conditions:
          'Promo-davrning 4 oyi davomida jamgʻariluvchi guruh tovar aylanmasi va kamida 2 ta faol hamkor chizigʻini rivojlantirish.',
        summary:
          'Oʻrta yer dengizi sohilida besh kunlik oʻquv retriti: tuzilmani kengaytirish boʻyicha mahorat darslari, MDH va Turkiya yetakchilari netvorkingi.',
      },
      'promo-welcome-pack': {
        title: 'Yangi F2C2C hamkorlari uchun start eko-promoushni',
        destination: 'Barcha mintaqaviy xizmat koʻrsatish markazlari (MDH, Markaziy Osiyo, Turkiya)',
        dateRange: 'Doimiy amal qiladi',
        conditions:
          'Start PV hisoblanishi va hamkorlik narxlariga kirish bilan hamkorning start paketini bir martalik roʻyxatdan oʻtkazish.',
        summary:
          'Sealuxe, Carich va iLife xitlarining asosiy toʻplamini chegirma bilan, GreenLeaf tizimida shaxsiy ID va oʻquv akademiyasiga kirish imkonini oling.',
      },
    },
    news: {
      'news-1': {
        title: 'Markaziy Osiyo va Turkiyada logistika va xizmat markazlarini kengaytirish',
        category: 'Korporativ yangiliklar',
        summary:
          'Bishkek, Olmaota, Toshkent va Antaliyaga sertifikatlangan GreenLeaf mahsulotlarini toʻgʻridan-toʻgʻri yetkazib berish kuchaytirildi.',
        body: 'Markaziy Osiyo mamlakatlari va Turkiyadagi hamkorlar tezkor bojxona rasmiylashtiruvi va Suchjoudagi ishlab chiqarish majmuasidan yangilangan Sealuxe, Carich va iLife liniyalariga toʻgʻridan-toʻgʻri kirish imkoniyatiga ega boʻlishmoqda.',
      },
      'news-2': {
        title: 'Dengiz bio-kompleksli yangilangan Sealuxe seriyasi allaqachon katalogda',
        category: 'Mahsulot yangiliklari',
        summary:
          'Shveytsariyaning CRB va Italiyaning Intercos laboratoriya formulalari hamkorlar uchun yanada qulay boʻldi.',
        body: 'Sealuxe premium terini parvarish qilish liniyasi yuqori bio-oʻzlashtirilishga ega konsentrlangan zardoblar va aminokislotali tozalagichlar bilan toʻldirildi.',
      },
    },
    lessons: {
      'lesson-1': {
        title: 'F2C2C modeli va GreenLeaf gibrid marketing rejasi: startdan 12 darajagacha',
        duration: '28 daq',
        instructor: 'Naarkan Nazarova',
        summary:
          'Binar tarmoqlar tuzilishi, kuyib ketmay jamgʻariladigan tovar aylanmasi tahlili va 12 daraja chuqurlikdan passiv daromadni hisoblash.',
        keyTakeaways: [
          '«Bonus-garant» tizimi va jamoaviy binar bonusi qanday ishlaydi',
          'Barqaror toʻlovlar uchun katta va kichik tarmoq balansi',
          'Menejer va Direktor kvalifikatsiyalariga chiqish strategiyasi',
        ],
      },
      'lesson-2': {
        title: 'Mahsulot ekspertizasi: amaliyotda Sealuxe, Carich va iLife',
        duration: '34 daq',
        instructor: 'GreenLeaf ekspertlar kengashi',
        summary:
          'Tarkiblar, xalqaro GMP / ISO9001 / Halol standartlari hamda bambuk sellyulozasi va dengiz kollagenining afzalliklarini oʻrganamiz.',
        keyTakeaways: [
          'Sealuxe premium kosmetikasining (CRB & Intercos) asosiy farqlari',
          'Taqdimotlarda iLife maishiy vositalarining ekologik xavfsizligini koʻrsatish',
          'Oila uchun kompleks uy parvarishini toʻgʻri tanlash',
        ],
      },
      'lesson-3': {
        title: 'Majburlamasdan maslahat asosida eko-mahsulotlarni sotish',
        duration: '22 daq',
        instructor: 'Naarkan Nazarova',
        summary:
          'Mijoz ehtiyojini aniqlash algoritmi, uy va onlayn taqdimotlar oʻtkazish hamda doimiy xaridorlar bazasini shakllantirish.',
        keyTakeaways: [
          'Parvarish va salomatlik boʻyicha birinchi maslahatning uch qadami',
          'Bir martalik xaridorlarni qanday qilib doimiy F2C2C mijoziga aylantirish mumkin',
          'Narx, sifat va sertifikatlash haqidagi savollar bilan ishlash',
        ],
      },
      'lesson-4': {
        title: 'Tadbirkor psixologiyasi va tarmoq biznesidagi barqaror motivatsiya',
        duration: '25 daq',
        instructor: 'Yetakchilik akademiyasi',
        summary:
          'Ilk taqdimotlardan qoʻrqishni yengish, shaxsiy chegaralarni qurish, 90 kunlik maqsadlarni rejalashtirish va rad javoblari bilan ishlash.',
        keyTakeaways: [
          'Isteʼmolchi tafakkuridan biznes egasi tafakkuriga oʻtish',
          'Uzoq muddatli natijani shakllantiruvchi kundalik odatlar',
          'Nomzodlar bilan muloqotda hissiy intellekt',
        ],
      },
      'lesson-5': {
        title: 'Liderlik va duplikatsiya: xalqaro jamoani qurish',
        duration: '36 daq',
        instructor: 'Naarkan Nazarova',
        summary:
          'Yangi hamkorni dastlabki 72 soatda ishga tushirish tizimi, mintaqaviy uchrashuvlar oʻtkazish, Qirgʻiziston, Qozogʻiston, Oʻzbekiston va Turkiyada kengayish.',
        keyTakeaways: [
          'Dastlabki 3 kunda yangi hamkorni moslashtirish chek-listi',
          'Kuchli yetakchilik vertikali va ustozlikni yoʻlga qoʻyish',
          'Jamoani avtobonuslar va xalqaro safarlarga tayyorlash',
        ],
      },
    },
    serviceCenters: {
      'sc-bishkek': {
        country: "Qirg'iziston",
        city: 'Bishkek',
        name: 'GreenLeaf Bishkek xizmat koʻrsatish markazi',
        address: 'Kiyevskaya koʻch. / Markaziy ishbilarmonlik mavzesi (mintaqaviy kuratordan aniqlanadi)',
        hours: 'Du–Sh: 10:00 – 19:00',
      },
      'sc-osh': {
        country: "Qirg'iziston",
        city: "O'sh",
        name: "GreenLeaf O'sh axborot markazi",
        address: 'Qurmonjon Dodxo koʻch., topshirish va oʻqitish xizmat punkti',
        hours: 'Du–Sh: 10:00 – 18:30',
      },
      'sc-almaty': {
        country: "Qozog'iston",
        city: 'Olmaota',
        name: 'GreenLeaf Olmaota mintaqaviy markazi',
        address: 'Almali tumani, hamkorlarga xizmat koʻrsatish va buyurtma berish markazi',
        hours: 'Du–Sh: 10:00 – 19:00',
      },
      'sc-tashkent': {
        country: "O'zbekiston",
        city: 'Toshkent',
        name: 'Toshkent logistika va xizmat koʻrsatish punkti',
        address: 'Mijozlar va distribyutorlarni qoʻllab-quvvatlash markaziy ofisi',
        hours: 'Du–Sh: 10:00 – 19:00',
      },
      'sc-antalya': {
        country: 'Turkiya',
        city: 'Antaliya',
        name: 'Greenleaf Global Akdeniz Merkezi',
        address: 'Antaliya, Turkiya — Rasmiy koʻrgazma va logistika markazi',
        hours: 'Du–Sh: 09:30 – 18:30',
      },
      'sc-moscow': {
        country: 'Rossiya',
        city: 'Moskva',
        name: 'GreenLeaf Moskva topshirish va oʻqitish markazi',
        address: 'Hamkorlik tarmogʻining markaziy xizmat koʻrsatish markazi',
        hours: 'Du–Sh: 10:00 – 20:00',
      },
    },
    socials: {
      'soc-ig': {
        description: 'Sealuxe va Carich yangiliklari sharhlari, sayohat fotohisobotlari va jamoa tadbirlari.',
      },
      'soc-tt': {
        description: 'iLife eko-vositalari bilan qisqa video-tajribalar va parvarish boʻyicha maslahatlar.',
      },
      'soc-fb': {
        description: 'Korporatsiyaning rasmiy eʼlonlari, tadbirlar va xalqaro nashrlar.',
      },
      'soc-tg': {
        description: 'Kundalik yangiliklar, narxlar roʻyxati, marketing rejasi taqdimotlari va taʼlim.',
      },
      'soc-yt': {
        description: 'Toʻliq videodarslar, marketing rejasi vebinarlari va Suchjou zavodidan reportajlar.',
      },
      'soc-wa': {
        handle: 'Kuratorning toʻgʻridan-toʻgʻri liniyasi',
        description: 'Hamkorlarni roʻyxatdan oʻtkazish, buyurtmalar va xizmat markazlari boʻyicha tezkor maslahat.',
      },
    },
    marketingLevels: {
      1: {
        title: '1-daraja — Shaxsiy tavsiya',
        qualification: 'Hamkor / VIP',
        notes: 'Taklif etilgan hamkorlarning birinchi chizigʻi va bevosita takroriy buyurtmalar',
      },
      2: {
        title: '2-daraja — Jamoa duplikatsiyasi',
        qualification: 'Hamkor / VIP',
        notes: 'Oy yakunida kuyib ketmaydigan jamgʻariluvchi hajm',
      },
      3: {
        title: '3-daraja — Tarmoqlarni rivojlantirish',
        qualification: 'Hamkor / VIP',
        notes: 'Faol rekruting va takroriy xaridlar uygʻunligi',
      },
      4: {
        title: '4-daraja — Chuqur aylanma',
        qualification: 'Menejer',
        notes: 'Bazaviy guruh hajmi toʻplanganda ochiladi',
      },
      5: {
        title: '5-daraja — Isteʼmol tuzilmasi',
        qualification: 'Menejer',
        notes: 'Maishiy mahsulotlarni muntazam xarid qilishdan passiv qaytish',
      },
      6: {
        title: '6-daraja — Mintaqaviy oʻsish',
        qualification: 'Katta Menejer',
        notes: 'Kichik tarmoqning qoʻshimcha binar balansi',
      },
      7: {
        title: '7-daraja — Yetakchilik chuqurligi',
        qualification: 'Katta Menejer',
        notes: 'Isteʼmolchi tarmogʻining kengaytirilgan qamrovi',
      },
      8: {
        title: '8-daraja — Direktorlik qatlami',
        qualification: 'Direktor',
        notes: 'Sayohat promoushnlarida ishtirok etish',
      },
      9: {
        title: '9-daraja — Masshtablash',
        qualification: 'Direktor',
        notes: 'Mintaqadagi barcha faol tuzilmalardan hisoblash',
      },
      10: {
        title: '10-daraja — Xalqaro tarmoq',
        qualification: 'Katta Direktor',
        notes: 'Korporativ avtomobil dasturiga kirish',
      },
      11: {
        title: '11-daraja — Barqaror passiv',
        qualification: 'Katta Direktor',
        notes: 'Takroriy isteʼmoldan yuqori qoldiq daromad',
      },
      12: {
        title: '12-daraja — Yetakchilik puli',
        qualification: 'Direktor 1–6 yulduz',
        depthRate: '1% + pul',
        notes: 'Bazaviy 12 darajali jadvalning maksimal chuqurligi va yetakchilik mukofotlari',
      },
    },
    qualifications: {
      q1: {
        rank: 'Hamkor (VIP)',
        requirement: 'Start roʻyxatdan oʻtish va shaxsiy PV hajmi',
        privileges: 'F2C2C ulgurji narxlari, binar bonus, bonus-garant va 1–3-daraja toʻlovlari',
      },
      q2: {
        rank: 'Menejer',
        requirement: 'Ikki tarmoqda jamgʻarilgan guruh tovar aylanmasi',
        privileges: 'Toʻlov chuqurligini kengaytirish, bazaviy promoushnlarda ishtirok',
      },
      q3: {
        rank: 'Katta Menejer',
        requirement: 'Ikkala tarmoqda ham malakali hamkorlarni rivojlantirish',
        privileges: 'Oshirilgan jamoaviy mukofotlar va taʼlimda ustuvorlik',
      },
      q4: {
        rank: 'Direktor',
        requirement: 'Binar tarmoqlarning barqaror balansi va shaxsiy faollik',
        privileges: 'Xalqaro sayohatlar va avtodasturga kvalifikatsiya',
      },
      q5: {
        rank: 'Katta Direktor',
        requirement: 'Tuzilmada direktorlik jamoalarining mavjudligi',
        privileges: 'Premium toifadagi avtomobil mukofoti va yetakchilik bonuslari',
      },
      'q-star-1': {
        rank: 'Direktor 1 yulduz',
        requirement: '1-yulduzli direktorlik tarmogʻini rivojlantirish va barqaror guruh hajmi',
        privileges: 'Yetakchilik puli, avtodastur va tayyor ustuvor sayohatlar',
      },
      'q-star-2': {
        rank: 'Direktor 2 yulduz',
        requirement: 'Tuzilmaning ikki yoʻnalishida direktorlik jamoalarining oʻsishi',
        privileges: 'Yetakchilik mukofotining oshirilgan foizi va VIP-tadbirlar',
      },
      'q-star-3': {
        rank: 'Direktor 3 yulduz',
        requirement: 'Uch yulduzli darajadagi barqaror xalqaro tovar aylanmasi',
        privileges: 'Xalqaro yetakchilik taʼtillari va kengaytirilgan mukofot fondi',
      },
      'q-star-4': {
        rank: 'Direktor 4 yulduz',
        requirement: 'Mintaqaviy jamoalar va direktorlik tarmoqlarini kengaytirish',
        privileges: 'Vakillik avtobonusi va global yetakchilik bonuslari',
      },
      'q-star-5': {
        rank: 'Direktor 5 yulduz',
        requirement: 'Katta xalqaro hamkorlar tarmogʻi va yetakchilarga ustozlik',
        privileges: 'Korporatsiyaning global foydasini taqsimlashdagi yuqori ulush',
      },
      'q-star-6': {
        rank: 'Direktor 6 yulduz',
        requirement: 'GreenLeaf korporativ yetakchiligining eng yuqori yulduzli maqomi',
        privileges: 'Maksimal imtiyozlar, global yetakchilik puli va Suchjoudagi sammitlar',
      },
    },
  },
  kk: {
    countries: {
      Китай: 'Қытай',
      Россия: 'Ресей',
      Узбекистан: 'Өзбекстан',
      Казахстан: 'Қазақстан',
      Кыргызстан: 'Қырғызстан',
      Таджикистан: 'Тәжікстан',
      Туркменистан: 'Түрікменстан',
      Монголия: 'Моңғолия',
      США: 'АҚШ',
      Мексика: 'Мексика',
      Германия: 'Германия',
      Италия: 'Италия',
      Швейцария: 'Швейцария',
      'Южная Корея': 'Оңтүстік Корея',
      Турция: 'Түркия',
      Чехия: 'Чехия',
      ОАЭ: 'БАӘ',
      Иран: 'Иран',
      Беларусь: 'Беларусь',
      Грузия: 'Грузия',
      Армения: 'Армения',
      Азербайджан: 'Әзербайжан',
      Латвия: 'Латвия',
      Литва: 'Литва',
      Малайзия: 'Малайзия',
      Индонезия: 'Индонезия',
      Камбоджа: 'Камбоджа',
      Вьетнам: 'Вьетнам',
      Таиланд: 'Таиланд',
      Филиппины: 'Филиппин',
      Сингапур: 'Сингапур',
      Лаос: 'Лаос',
      Пакистан: 'Пәкістан',
      Нигерия: 'Нигерия',
      ЮАР: 'ОАР',
      Камерун: 'Камерун',
      Гана: 'Гана',
      Намибия: 'Намибия',
      Мозамбик: 'Мозамбик',
      Ботсвана: 'Ботсвана',
      "Кот-д'Ивуар": "Кот-д'Ивуар",
      Замбия: 'Замбия',
      Япония: 'Жапония',
      Франция: 'Франция',
      'Саудовская Аравия': 'Сауд Арабиясы',
    },
    corporate: {
      campusArea: '106 800 м²',
      mission: 'Бүкіл әлемдегі адамдарды дені сау, сұлу, ауқатты және бақытты ету.',
      tenet: 'Born for Beauty — Сұлулық пен экологиялық өмір үшін жаралған.',
      historySummary:
        '1998 жылы Сучжоуда (Цзянсу провинциясы, Қытай) ғылыми базамен құрылған GreenLeaf корпорациясы ISO9001, GMP және Халал стандарттары бойынша сертификатталған Grade 100 000 және 10 000 таза цехтары бар ауданы 106 800 м²-ден астам жеке индустриалды паркін салуға $68 миллионнан астам инвестиция құйды. 2016 жылғы 16 наурызда ҚХР Сауда министрлігі компанияға тікелей сатуға ресми лицензия беріп, ТМД, Орталық Азия, Түркия және Оңтүстік-Шығыс Азияда халықаралық дамуға жол ашты.',
      rdPartners: 'Intercos Group (Италия) және CRB (Швейцариялық тері зерттеу орталығы)',
      plantationsAndLabs:
        'Жеке бамбук және алоэ плантациялары, Сучжоудағы өз зауыттары мен ғылыми-техникалық зертханалары — өнімдер делдалсыз, тікелей биоыдырайтын эко-қаптамада шығарылады.',
      certificates: ['GMP', 'ISO', 'Халал'],
      assortmentCount: 'Шамамен 4 000 атау (7 000-ға дейін кеңейту күтілуде)',
      mlmPreparationYears:
        'МЛМ-сегментін 5 жылдық дайындау: GreenLeaf мамандары әлемдік желілік компаниялардың тәжірибесін зерттеп, үздік шешімдерді біріктірді және өсуге кедергі келтіретін шектеулерді жойды.',
      countryProductLines: [
        { country: 'Германия', specialty: 'ББҚ, байытылған азық-түлік өнімдері және тұрмыстық техника' },
        { country: 'Швейцария', specialty: 'Премиум-класты эксклюзивті косметика' },
        { country: 'Жапония', specialty: 'Бірегей жеке гигиена заттары, тазалау құралдары және балалар тауарлары' },
        {
          country: 'Италия',
          specialty: 'Киім, іш киім, тоқыма, балалар мен ересектерге арналған сәулеленуден қорғайтын көзілдірік, чемодандар мен аксессуарлар',
        },
        { country: 'Қытай', specialty: 'Жеке гигиена және үйге арналған эксклюзивті эко-тауарлар' },
        {
          country: 'Франция',
          specialty: 'Парфюмерия (әтірлер), балалар керек-жарақтары, элиталық сусындар, зергерлік бұйымдар және премиум эко-тауарлар',
        },
      ],
      brandPortfolio: [
        { country: 'Швейцария', focus: 'Премиум-класты косметика және тері күтімі' },
        { country: 'Қытай', focus: 'Үйге арналған эксклюзивті эко-тауарлар' },
        { country: 'Жапония', focus: 'Бірегей жеке гигиена заттары' },
        { country: 'Германия', focus: 'Байытылған азық-түлік және ББҚ' },
        { country: 'Жапония', focus: 'Үйге арналған эко-өнімдер және балалар тауарлары' },
        { country: 'Франция', focus: 'Элиталық сусындар және парфюмерия (әтірлер)' },
        { country: 'Италия', focus: 'Киім, іш киім, тоқыма және аксессуарлар' },
        { country: 'Франция', focus: 'Зергерлік бұйымдар және премиум-аксессуарлар' },
      ],
      starterPackageSummary:
        'GreenLeaf Family жеке бизнесін $400 бастапқы пакетінен бастауға болады: корпорация сізге $1 500 ваучерлік сыйлық ақша береді, онымен өнімдерді 50% жеңілдікпен сатып алып, 10% кэшбэк ала аласыз. Салымдар бастапқы жинақ пен ваучерлер арқылы өтеледі.',
      marketingHighlights: [
        'Біріктірілген жүйе: Бинар + Классика, өрмекші маркетинг-жоспар — табыстың 10 түрі, оның 3 түрі күн сайын төленеді.',
        'Кезеңдер жоқ, баланс жоқ, циклділік жоқ, қысқартулар мен басып озу жоқ.',
        'Міндетті ай сайынғы сатып алу активациясы және каталог бойынша сату жоқ.',
        'Күнтізбелік ай ұғымы жоқ — тауар айналымы жойылмайды және жинақталып, көшбасшылық дәрежелерге біртіндеп шығуға мүмкіндік береді.',
        'Біліктілік пен мәртебелерді растау талап етілмейді; мәртебеге шығу үшін жеке шақырылғандарды ертіп жүру қажет емес.',
        'Бүйірлік көлемді талап етпей PV сатып алулар бойынша 50-деңгейге дейін төлемдер.',
        'Дайын саяхаттар, биоыдырайтын қаптамадағы сапалы эко-өнімдер және тұрақты пассивті табыс.',
      ],
      internationalRegions: [
        'Қытай (Сучжоу — Бас кеңсе)',
        'Қырғызстан',
        'Қазақстан',
        'Өзбекстан',
        'Ресей',
        'Түркия (Анталья)',
        'Оңтүстік-Шығыс Азия',
      ],
      autoBonusSummary:
        'GreenLeaf автобағдарламасы бинарлық тармақтарда тауар айналымының тұрақты өсуі мен жеке PV белсенділігін сақтаған белсенді көшбасшылар мен директорларды марапаттайды. Ұзақ мерзімді автопромоушендердің қорытындысы корпорацияның халықаралық конференцияларында шығарылады.',
      autoBonusRequirements: [
        'Промоушен кезеңінде Менеджер, Директор немесе одан жоғары біліктілікке жету және растау.',
        'Бинарлық құрылымның кіші және үлкен тармақтарында үзіліссіз тұрақты жинақтаушы тауар айналымы.',
        'Жеке белсенділікті (PV) тұрақты орындау және GreenLeaf серіктесінің этикалық кодексін сақтау.',
        'Жеке тұлғалар (физикалық тұлғалар) үшін қолжетімді (ЖК немесе заңды тұлға ашпай-ақ, серіктестің жеке ID нөмірі мен жеке куәлігі бойынша тіркелу).',
      ],
      autoBonusRewards: [
        {
          tier: 'Менеджер / Аға Менеджер деңгейі',
          vehicleClass: 'Корпоративтік авто-грант (бизнес-седан)',
          requirement: 'Промоушен кезеңінде кіші тармақтың мақсатты көлемін + жеке PV орындау',
          extraBonus: '3 есептік кезең бойы дәрежені сақтағаны үшін қосымша сыйақы',
        },
        {
          tier: 'Директор / Аға Директор деңгейі',
          vehicleClass: 'Өкілдік седан немесе премиум-класты кроссовер',
          requirement: '2+ білікті тармақты дамыту және расталған көшбасшылық тауар айналымы',
          extraBonus: 'Сучжоудағы халықаралық тапсыру рәсіміне басымдықпен шақыру',
        },
        {
          tier: 'Директор 1–6 жұлдыз деңгейі',
          vehicleClass: 'Флагмандық автокөлік + тұрғын үй / көшбасшылық қоры',
          requirement: 'Құрылымның жоғары халықаралық тауар айналымы және директорлық командаларға тәлімгерлік',
          extraBonus: 'Көшбасшылық пулды жаһандық бөлуге және VIP-саммиттерге қатысу',
        },
      ],
    },
    products: {
      'prod-sealuxe-serum': {
        name: 'Sealuxe Теңіз коллагені қосылған ылғалдандырушы сарысу мен крем',
        brand: 'Sealuxe (Швейцария)',
        unit: '30 мл + 50 мл',
        description:
          'CRB зерттеу орталығымен (Швейцария) және Intercos зертханаларымен бірлесіп әзірленген премиум қартаюға қарсы күтім. Гидролипидті тосқауылды қалпына келтіріп, тері серпімділігін арттырады.',
        ingredients:
          'Гидролизденген теңіз коллагені, төмен молекулалы гиалурон қышқылы, ниацинамид, қоңыр балдыр сығындысы, сквалан, E дәрумені.',
        usage:
          'Таңертең және кешке тазартылған бет пен мойын терісіне 2–3 тамшы сарысу жағып, содан кейін жеңіл қимылдармен ылғалдандырушы крем жағыңыз.',
      },
      'prod-sealuxe-cleanser': {
        name: 'Sealuxe Терең тазалауға арналған аминқышқылды көбік',
        brand: 'Sealuxe (Швейцария)',
        unit: '100 г',
        description:
          'Бейтарап pH деңгейі бар өсімдік аминқышқылдары негізіндегі жұмсақ тазартқыш құрал. Құрғатпай кір мен макияжды нәзік кетіреді.',
        ingredients: 'Натрий кокоил глутаматы, көк шай сығындысы, алоэ вера, глицерин, пантенол (B5 продәрумені).',
        usage: 'Аз мөлшерін жылы сумен алақанда көпіртіп, бетті 30 секунд уқалап, сумен шайыңыз.',
      },
      'prod-carich-bamboo-kit': {
        name: 'Carich Жинағы: ағартылмаған бамбук майлықтары және ауыз қуысы күтімі',
        brand: 'Carich (Жапония)',
        unit: 'Жинақ (майлық + паста + щетка)',
        description:
          'Хлормен ағартылмаған 100% табиғи бамбук талшығынан жасалған экологиялық күнделікті жинақ және фторсыз шөпті тіс пастасы.',
        ingredients:
          '100% табиғи бамбук целлюлозасы; паста: көк шай жапырағы сығындысы, жалбыз, ксилит, жұмсақ кремний диоксиді.',
        usage:
          'Бамбук майлықтары сезімтал бет терісі мен балалар күтіміне жарамды. Тісті күніне 2 рет 2–3 минут тазалаңыз.',
      },
      'prod-carich-toothpaste': {
        name: 'Carich Көк шай қосылған шөпті тіс пастасы (фторсыз)',
        brand: 'Carich (Жапония)',
        unit: '120 г',
        description:
          'Қызыл иекті қорғау, тынысты сергіту және өңезді нәзік кетіру үшін көк шай полифенолдары бар күнделікті профилактикалық паста.',
        ingredients: 'Сорбитол, гидратталған кремнезем, Camellia Sinensis көк шай сығындысы, ментол, ырғай сығындысы.',
        usage: 'Жұмсақ щеткаға бұршақ көлеміндей паста жағып, таңертең және ұйықтар алдында тазалаңыз.',
      },
      'prod-ilife-home-care': {
        name: 'iLife Кір жууға арналған концентратталған эко-гель және үй тазартқыш',
        brand: 'iLife (Қытай)',
        unit: '1000 мл + 500 мл',
        description:
          'Фосфатсыз, агрессивті бояғышсыз және өткір хош иіссіз ұқыпты жуу және қауіпсіз жинауға арналған өсімдік БАЗ-дарындағы биоыдырайтын формулалар.',
        ingredients: 'Өсімдік ионсыз БАЗ-дары, энзимдер, табиғи эвкалипт майы, лимон қышқылы, тазартылған су.',
        usage:
          'Кір жуу үшін 5 кг киімге 20–30 мл концентрат қолданыңыз. Беттерді тазалау үшін шашып, құрғақ майлықпен сүртіңіз.',
      },
      'prod-ilife-pods': {
        name: 'iLife Энзимдері бар 5-і 1-де кір жуу капсулалары',
        brand: 'iLife (Қытай)',
        unit: '30 капсула',
        description:
          'Көп функциялы суда еритін капсулалар: терең тазалау, түсті қорғау, матаны жұмсарту, антибактериалды әсер және жеңіл балғын иіс.',
        ingredients: 'Концентратталған өсімдік БАЗ-дары, протеаза және амилаза кешені, глицерин, табиғи эфир композициялары.',
        usage: 'Кір жуғыш машинаның бос барабанына 1 капсула салыңыз, содан кейін кірді салып 30°C-тан басталатын режимді таңдаңыз.',
      },
      'prod-nilrich-wellness': {
        name: 'Nilrich Байытылған сауықтыру кешені және функционалдық тамақтану',
        brand: 'Nilrich (Германия)',
        unit: '60 капсула / саше',
        description:
          'Иммунитетті, қуатты және жасушалық тепе-теңдікті қолдауға арналған функционалдық тамақтану мен ББҚ-лардың неміс рецептурасы.',
        ingredients: 'Табиғи спирулина, өскін сығындылары, дәрумен-минерал кешені, тағамдық талшықтар.',
        usage: 'Тамақтану кезінде таза сумен күніне 1–2 порциядан қабылдаңыз.',
      },
      'prod-kardli-kids': {
        name: 'Kardli Үйге және нәзік балалар күтіміне арналған эко-жинақ',
        brand: 'Kardli (Жапония)',
        unit: 'Отбасылық жинақ',
        description:
          'Жұмсақтық пен қауіпсіздіктің жапон стандарттары: табиғи бамбук талшығынан жасалған тоқыма және балалар мен үйге арналған гипоаллергенді құралдар.',
        ingredients: 'Органикалық бамбук және мақта талшығы, бояғышсыз және хош иіссіз жұмсақ өсімдік сығындылары.',
        usage: 'Күнделікті балалар күтімі мен сезімтал теріге жарамды.',
      },
      'prod-chaneri-parfum': {
        name: 'Chaneri Француз парфюмериясы мен элиталық сусындар топтамасы',
        brand: 'Chaneri (Франция)',
        unit: '50 мл Eau de Parfum',
        description:
          'Табиғи эфир майлары мен тұрақты шлейфі бар талғампаз француз парфюмерлік композициялары, сондай-ақ коллекциялық сусындар.',
        ingredients: 'Грасс аймағының табиғи гүл және ағаш эссенциялары, бергамот, ақ балқарағай, жұпар иісті ноталар.',
        usage: '15–20 см қашықтықтан пульс нүктелеріне (білек, мойын) жағыңыз.',
      },
      'prod-marvisia-textile': {
        name: 'Marvisia Италиялық тоқыма, іш киім және қорғаныш көзілдіріктері',
        brand: 'Marvisia (Италия)',
        unit: 'Жеке серия',
        description:
          'Италиялық дизайн: тыныс алатын іш киім және тоқыма, балалар мен ересектерге арналған көк сәуледен қорғайтын көзілдірік, жол чемодандары мен аксессуарлар.',
        ingredients: 'Модал және мақта қосылған тыныс алатын табиғи маталар, шағылысуға қарсы сүзгісі бар поликарбонат линзалар.',
        usage: 'Экран алдында және күнделікті өмірде көзілдірік тағыңыз; тоқыманы 30°C-та нәзік жуыңыз.',
      },
      'prod-cabevin-jewelry': {
        name: 'Cabevin Француз зергерлік бұйымдар топтамасы',
        brand: 'Cabevin (Франция)',
        unit: 'Сыйлық қорабы',
        description:
          'Іскерлік және салтанатты бейнеге арналған төзімді жабыны бар Cabevin француз желісінің сәнді зергерлік бұйымдары.',
        ingredients: 'Зергерлік гипоаллергенді қорытпа, асыл реңкті гальваникалық жабын, қырланған кристалдар.',
        usage: 'Жеке барқыт қорапта сақтаңыз, агрессивті жуу құралдарынан алшақ ұстаңыз.',
      },
    },
    promotions: {
      'promo-suzhou-summit': {
        title: 'Халықаралық бизнес-форум және Сучжоудағы GreenLeaf зауыттарына экскурсия',
        destination: 'Сучжоу, Қытай (Бас кеңсе және индустриалды парк)',
        dateRange: 'Көктем / Күз 2026',
        conditions:
          'Бинарлық тармақтар бойынша біліктілік өсімін орындау, Менеджер/Директор дәрежесін растау және есептік кезеңдегі жеке PV белсенділігі.',
        summary:
          'GreenLeaf жоғары технологиялық таза цехтарына бару, корпорация басшылығымен кездесу, Сучжоу бақтарындағы мәдени бағдарлама және көшбасшылардың гала-кеші.',
      },
      'promo-antalya-retreat': {
        title: 'Антальядағы Жерорта теңізі көшбасшылық конференциясы',
        destination: 'Анталья, Түркия (Greenleaf Global Akdeniz қолдауымен)',
        dateRange: 'Қазан 2026',
        conditions:
          'Промо-кезеңнің 4 айындағы жинақталған топтық тауар айналымы және кемінде 2 белсенді серіктес желісін дамыту.',
        summary:
          'Жерорта теңізі жағалауындағы бес күндік білім беру ретриті: құрылымды масштабтау бойынша шеберлік сабақтары, ТМД және Түркия көшбасшыларының нетворкингі.',
      },
      'promo-welcome-pack': {
        title: 'F2C2C жаңа серіктестеріне арналған бастапқы эко-промоушен',
        destination: 'Барлық өңірлік сервис орталықтары (ТМД, Орталық Азия, Түркия)',
        dateRange: 'Тұрақты қолданыста',
        conditions:
          'Бастапқы PV есептеу және серіктестік бағаларға қол жеткізу арқылы серіктестің бастапқы пакетін бір реттік тіркеу.',
        summary:
          'Sealuxe, Carich және iLife хиттерінің базалық жинағын жеңілдікпен, GreenLeaf жүйесінде жеке ID және оқыту академиясына қолжетімділікті алыңыз.',
      },
    },
    news: {
      'news-1': {
        title: 'Орталық Азия мен Түркияда логистика және сервис орталықтарын кеңейту',
        category: 'Корпоративтік жаңалықтар',
        summary:
          'Бішкек, Алматы, Ташкент және Антальяға сертификатталған GreenLeaf өнімдерін тікелей жеткізу күшейтілді.',
        body: 'Орталық Азия елдері мен Түркиядағы серіктестер жеделдетілген кедендік ресімдеуге және Сучжоудағы өндірістік кешеннен жаңартылған Sealuxe, Carich және iLife желілеріне тікелей қол жеткізе алады.',
      },
      'news-2': {
        title: 'Теңіз био-кешені бар жаңартылған Sealuxe сериясы каталогта',
        category: 'Өнім жаңалықтары',
        summary:
          'Швейцариялық CRB және италиялық Intercos зертханалық формулалары серіктестер үшін одан да қолжетімді болды.',
        body: 'Sealuxe премиум тері күтімі желісі жоғары биожетімділігі бар концентратталған сарысулармен және аминқышқылды тазарту құралдарымен толықты.',
      },
    },
    lessons: {
      'lesson-1': {
        title: 'F2C2C моделі және GreenLeaf гибридті маркетинг-жоспары: старттан 12 деңгейге дейін',
        duration: '28 мин',
        instructor: 'Naarkan Nazarova',
        summary:
          'Бинарлық тармақтар құрылымын, жойылмай жинақталатын тауар айналымын талдау және 12 деңгей тереңдіктен пассивті табысты есептеу.',
        keyTakeaways: [
          '«Бонус-кепіл» жүйесі және командалық бинарлық бонус қалай жұмыс істейді',
          'Тұрақты төлемдер үшін үлкен және кіші тармақ теңгерімі',
          'Менеджер және Директор біліктілігіне шығу стратегиясы',
        ],
      },
      'lesson-2': {
        title: 'Өнім сараптамасы: тәжірибедегі Sealuxe, Carich және iLife',
        duration: '34 мин',
        instructor: 'GreenLeaf сарапшылар кеңесі',
        summary:
          'Құрамдарды, GMP / ISO9001 / Халал халықаралық стандарттарын және бамбук целлюлозасы мен теңіз коллагенінің артықшылықтарын зерттейміз.',
        keyTakeaways: [
          'Sealuxe премиум косметикасының (CRB & Intercos) негізгі айырмашылықтары',
          'Таныстырылымдарда iLife тұрмыстық құралдарының экологиялылығын көрсету',
          'Отбасы үшін кешенді үй күтімін сауатты таңдау',
        ],
      },
      'lesson-3': {
        title: 'Мәжбүрлеусіз кеңес беру арқылы эко-өнімдерді сату',
        duration: '22 мин',
        instructor: 'Naarkan Nazarova',
        summary:
          'Клиент қажеттілігін анықтау алгоритмі, үй және онлайн-таныстырылымдар өткізу және тұрақты сатып алушылар базасын қалыптастыру.',
        keyTakeaways: [
          'Күтім мен денсаулық бойынша алғашқы кеңес берудің үш қадамы',
          'Бір реттік сатып алушыны тұрақты F2C2C клиентіне қалай айналдыруға болады',
          'Баға, сапа және сертификаттау туралы сұрақтармен жұмыс',
        ],
      },
      'lesson-4': {
        title: 'Кәсіпкер психологиясы және желілік бизнестегі тұрақты мотивация',
        duration: '25 мин',
        instructor: 'Көшбасшылық академиясы',
        summary:
          'Алғашқы таныстырылымдардан қорқуды жеңу, жеке шекараларды құру, 90 күнге мақсаттарды жоспарлау және бас тартулармен жұмыс.',
        keyTakeaways: [
          'Тұтынушы ойлауынан бизнес иесінің ойлауына көшу',
          'Ұзақ мерзімді нәтижені қалыптастыратын күнделікті әдеттер',
          'Үміткерлермен қарым-қатынастағы эмоционалдық интеллект',
        ],
      },
      'lesson-5': {
        title: 'Көшбасшылық және дупликация: халықаралық команданы құру',
        duration: '36 мин',
        instructor: 'Naarkan Nazarova',
        summary:
          'Жаңа серіктесті алғашқы 72 сағатта іске қосу жүйесі, өңірлік кездесулер өткізу, Қырғызстан, Қазақстан, Өзбекстан және Түркияда масштабтау.',
        keyTakeaways: [
          'Алғашқы 3 күнде жаңа серіктесті бейімдеу чек-листі',
          'Мықты көшбасшылық вертикальды құру және тәлімгерлік',
          'Команданы автобонустар мен халықаралық сапарларға дайындау',
        ],
      },
    },
    serviceCenters: {
      'sc-bishkek': {
        country: 'Қырғызстан',
        city: 'Бішкек',
        name: 'GreenLeaf Бішкек сервис орталығы',
        address: 'Киев көш. / Орталық іскерлік орам (өңірлік куратордан нақтыланады)',
        hours: 'Дс–Сб: 10:00 – 19:00',
      },
      'sc-osh': {
        country: 'Қырғызстан',
        city: 'Ош',
        name: 'GreenLeaf Ош ақпараттық орталығы',
        address: 'Құрманжан Датқа көш., беру және оқыту сервис пункті',
        hours: 'Дс–Сб: 10:00 – 18:30',
      },
      'sc-almaty': {
        country: 'Қазақстан',
        city: 'Алматы',
        name: 'GreenLeaf Алматы өңірлік орталығы',
        address: 'Алмалы ауданы, серіктестерге қызмет көрсету және тапсырыс беру орталығы',
        hours: 'Дс–Сб: 10:00 – 19:00',
      },
      'sc-tashkent': {
        country: 'Өзбекстан',
        city: 'Ташкент',
        name: 'Ташкент логистикалық және сервис пункті',
        address: 'Клиенттер мен дистрибьюторларды қолдау орталық кеңсесі',
        hours: 'Дс–Сб: 10:00 – 19:00',
      },
      'sc-antalya': {
        country: 'Түркия',
        city: 'Анталья',
        name: 'Greenleaf Global Akdeniz Merkezi',
        address: 'Анталья, Түркия — Ресми көрме және логистикалық орталық',
        hours: 'Дс–Сб: 09:30 – 18:30',
      },
      'sc-moscow': {
        country: 'Ресей',
        city: 'Мәскеу',
        name: 'GreenLeaf Мәскеу беру және оқыту орталығы',
        address: 'Серіктестік желінің орталық сервис орталығы',
        hours: 'Дс–Сб: 10:00 – 20:00',
      },
    },
    socials: {
      'soc-ig': {
        description: 'Sealuxe және Carich жаңалықтарына шолулар, сапар фотоесептері және команда оқиғалары.',
      },
      'soc-tt': {
        description: 'iLife эко-құралдарымен қысқа бейне-тәжірибелер және күтім бойынша кеңестер.',
      },
      'soc-fb': {
        description: 'Корпорацияның ресми хабарландырулары, іс-шаралар және халықаралық жарияланымдар.',
      },
      'soc-tg': {
        description: 'Күнделікті жаңалықтар, баға тізімдері, маркетинг-жоспар таныстырылымдары және оқыту.',
      },
      'soc-yt': {
        description: 'Толық бейнесабақтар, маркетинг-жоспар вебинарлары және Сучжоу зауытынан репортаждар.',
      },
      'soc-wa': {
        handle: 'Куратордың тікелей желісі',
        description: 'Серіктестерді тіркеу, тапсырыстар және сервис орталықтары бойынша жедел кеңес.',
      },
    },
    marketingLevels: {
      1: {
        title: '1-деңгей — Жеке ұсыныс',
        qualification: 'Серіктес / VIP',
        notes: 'Шақырылған серіктестердің бірінші желісі және тікелей қайталанған тапсырыстар',
      },
      2: {
        title: '2-деңгей — Команда дупликациясы',
        qualification: 'Серіктес / VIP',
        notes: 'Ай қорытындысы бойынша жойылмай жинақталатын көлем',
      },
      3: {
        title: '3-деңгей — Тармақтарды дамыту',
        qualification: 'Серіктес / VIP',
        notes: 'Белсенді рекрутинг пен қайта сатып алулардың үйлесімі',
      },
      4: {
        title: '4-деңгей — Терең айналым',
        qualification: 'Менеджер',
        notes: 'Базалық топтық көлем жинақталғанда ашылады',
      },
      5: {
        title: '5-деңгей — Тұтыну құрылымы',
        qualification: 'Менеджер',
        notes: 'Тұрмыстық тауарларды тұрақты сатып алудан пассивті қайтарым',
      },
      6: {
        title: '6-деңгей — Өңірлік өсу',
        qualification: 'Аға Менеджер',
        notes: 'Кіші тармақтың қосымша бинарлық теңгерімі',
      },
      7: {
        title: '7-деңгей — Көшбасшылық тереңдік',
        qualification: 'Аға Менеджер',
        notes: 'Тұтынушы желісінің кеңейтілген қамтылуы',
      },
      8: {
        title: '8-деңгей — Директорлық қабат',
        qualification: 'Директор',
        notes: 'Саяхат промоушендеріне қатысу',
      },
      9: {
        title: '9-деңгей — Масштабтау',
        qualification: 'Директор',
        notes: 'Өңірдегі барлық белсенді құрылымдардан есептеу',
      },
      10: {
        title: '10-деңгей — Халықаралық желі',
        qualification: 'Аға Директор',
        notes: 'Корпоративтік автокөлік бағдарламасына қол жеткізу',
      },
      11: {
        title: '11-деңгей — Тұрақты пассив',
        qualification: 'Аға Директор',
        notes: 'Қайта тұтынудан түсетін жоғары қалдық табыс',
      },
      12: {
        title: '12-деңгей — Көшбасшылық пул',
        qualification: 'Директор 1–6 жұлдыз',
        depthRate: '1% + пул',
        notes: 'Базалық 12 деңгейлі кестенің ең жоғары тереңдігі және көшбасшылық сыйақылар',
      },
    },
    qualifications: {
      q1: {
        rank: 'Серіктес (VIP)',
        requirement: 'Бастапқы тіркелу және жеке PV көлемі',
        privileges: 'F2C2C көтерме бағалары, бинарлық бонус, бонус-кепіл және 1–3 деңгей төлемдері',
      },
      q2: {
        rank: 'Менеджер',
        requirement: 'Екі тармақта жинақталған топтық тауар айналымы',
        privileges: 'Төлем тереңдігін кеңейту, базалық промоушендерге қатысу',
      },
      q3: {
        rank: 'Аға Менеджер',
        requirement: 'Екі тармақта да білікті серіктестерді дамыту',
        privileges: 'Жоғарылатылған командалық есептеулер және оқытуда басымдық',
      },
      q4: {
        rank: 'Директор',
        requirement: 'Бинарлық тармақтардың тұрақты теңгерімі және жеке белсенділік',
        privileges: 'Халықаралық саяхаттар мен автобағдарламаға біліктілік',
      },
      q5: {
        rank: 'Аға Директор',
        requirement: 'Құрылымда директорлық командалардың болуы',
        privileges: 'Премиум-класты автокөлік сыйақысы және көшбасшылық сыйақылар',
      },
      'q-star-1': {
        rank: 'Директор 1 жұлдыз',
        requirement: '1-жұлдызды директорлық тармақты дамыту және тұрақты топтық көлем',
        privileges: 'Көшбасшылық пул, автобағдарлама және дайын басымдықты саяхаттар',
      },
      'q-star-2': {
        rank: 'Директор 2 жұлдыз',
        requirement: 'Құрылымның екі бағытында директорлық командалардың өсуі',
        privileges: 'Көшбасшылық сыйақының жоғарылатылған пайызы және VIP-іс-шаралар',
      },
      'q-star-3': {
        rank: 'Директор 3 жұлдыз',
        requirement: 'Үш жұлдызды деңгейдегі тұрақты халықаралық тауар айналымы',
        privileges: 'Халықаралық көшбасшылық демалыстар және кеңейтілген сыйақы қоры',
      },
      'q-star-4': {
        rank: 'Директор 4 жұлдыз',
        requirement: 'Өңірлік командалар мен директорлық тармақтарды масштабтау',
        privileges: 'Өкілдік автобонус және жаһандық көшбасшылық бонустар',
      },
      'q-star-5': {
        rank: 'Директор 5 жұлдыз',
        requirement: 'Ірі халықаралық серіктестер желісі және көшбасшыларға тәлімгерлік',
        privileges: 'Корпорацияның жаһандық пайдасын бөлудегі жоғары үлес',
      },
      'q-star-6': {
        rank: 'Директор 6 жұлдыз',
        requirement: 'GreenLeaf корпоративтік көшбасшылығының ең жоғары жұлдызды мәртебесі',
        privileges: 'Максималды артықшылықтар, жаһандық көшбасшылық пул және Сучжоудағы саммиттер',
      },
    },
  },
  en: {
    countries: {
      Китай: 'China',
      Россия: 'Russia',
      Узбекистан: 'Uzbekistan',
      Казахстан: 'Kazakhstan',
      Кыргызстан: 'Kyrgyzstan',
      Таджикистан: 'Tajikistan',
      Туркменистан: 'Turkmenistan',
      Монголия: 'Mongolia',
      США: 'USA',
      Мексика: 'Mexico',
      Германия: 'Germany',
      Италия: 'Italy',
      Швейцария: 'Switzerland',
      'Южная Корея': 'South Korea',
      Турция: 'Turkey',
      Чехия: 'Czech Republic',
      ОАЭ: 'UAE',
      Иран: 'Iran',
      Беларусь: 'Belarus',
      Грузия: 'Georgia',
      Армения: 'Armenia',
      Азербайджан: 'Azerbaijan',
      Латвия: 'Latvia',
      Литва: 'Lithuania',
      Малайзия: 'Malaysia',
      Индонезия: 'Indonesia',
      Камбоджа: 'Cambodia',
      Вьетнам: 'Vietnam',
      Таиланд: 'Thailand',
      Филиппины: 'Philippines',
      Сингапур: 'Singapore',
      Лаос: 'Laos',
      Пакистан: 'Pakistan',
      Нигерия: 'Nigeria',
      ЮАР: 'South Africa',
      Камерун: 'Cameroon',
      Гана: 'Ghana',
      Намибия: 'Namibia',
      Мозамбик: 'Mozambique',
      Ботсвана: 'Botswana',
      "Кот-д'Ивуар": "Côte d'Ivoire",
      Замбия: 'Zambia',
      Япония: 'Japan',
      Франция: 'France',
      'Саудовская Аравия': 'Saudi Arabia',
    },
    corporate: {
      campusArea: '106,800 m²',
      mission: 'Making people around the world healthy, beautiful, prosperous, and happy.',
      tenet: 'Born for Beauty — Created for beauty and eco-conscious living.',
      historySummary:
        'Founded with an R&D base in 1998 in Suzhou (Jiangsu Province, China), GreenLeaf Corporation invested over $68M in building its own 106,800+ m² industrial park featuring Grade 100,000 and Grade 10,000 cleanrooms certified under ISO9001, GMP, and Halal standards. On March 16, 2016, the Ministry of Commerce of China granted the company an official direct selling license, launching international expansion across the CIS, Central Asia, Turkey, and Southeast Asia.',
      rdPartners: 'Intercos Group (Italy) and CRB (Swiss Skin Research Center)',
      plantationsAndLabs:
        'Own bamboo and aloe plantations, own manufacturing plants, and R&D laboratories in Suzhou — products are manufactured directly without middlemen in biodegradable eco-packaging.',
      certificates: ['GMP', 'ISO', 'Halal'],
      assortmentCount: 'Approx. 4,000 SKUs (expanding toward 7,000)',
      mlmPreparationYears:
        '5 years of MLM preparation: GreenLeaf specialists studied global network marketing models, uniting best-in-class incentives while removing growth bottlenecks.',
      countryProductLines: [
        { country: 'Germany', specialty: 'Dietary supplements, fortified nutrition, and home appliances' },
        { country: 'Switzerland', specialty: 'Exclusive luxury skincare and cosmetics' },
        { country: 'Japan', specialty: 'Unique personal hygiene, home cleansers, and baby care products' },
        {
          country: 'Italy',
          specialty: 'Apparel, underwear, textiles, blue-light protective eyewear for children and adults, luggage, and accessories',
        },
        { country: 'China', specialty: 'Personal care and exclusive ecological household goods' },
        {
          country: 'France',
          specialty: 'Fine fragrances (perfumery), baby essentials, vintage wines, fine jewelry, and luxury eco-goods',
        },
      ],
      brandPortfolio: [
        { country: 'Switzerland', focus: 'Premium cosmetics and advanced skincare' },
        { country: 'China', focus: 'Exclusive eco-friendly home essentials' },
        { country: 'Japan', focus: 'Innovative personal hygiene essentials' },
        { country: 'Germany', focus: 'Fortified functional foods and supplements' },
        { country: 'Japan', focus: 'Eco-friendly home and gentle baby care' },
        { country: 'France', focus: 'Fine wines and luxury fragrances' },
        { country: 'Italy', focus: 'Apparel, underwear, textiles, and accessories' },
        { country: 'France', focus: 'Fine jewelry and luxury accessories' },
      ],
      starterPackageSummary:
        'Start your own GreenLeaf Family business with a $400 starter package: the corporation credits $1,500 in gift vouchers allowing you to purchase products at 50% off while earning 10% cashback. Initial investment pays off through the starter kit and vouchers.',
      marketingHighlights: [
        'Combined system: Binary + Classic spiderweb marketing plan — 10 income streams, with 3 paid daily.',
        'No stages, no mandatory pairing balance, no cycles, no trimming, and no overtaking.',
        'No compulsory monthly activation purchases and no catalog selling quotas.',
        'No calendar-month resets — turnover never expires and accumulates steadily toward leadership ranks.',
        'No rank re-qualification required; advancing in status does not require chasing personal recruits.',
        'Payouts down to 50 levels on PV purchases with zero side-volume requirements.',
        'Turnkey corporate travel, high-quality eco-products in biodegradable packaging, and lasting passive income.',
      ],
      internationalRegions: [
        'China (Suzhou — Headquarters)',
        'Kyrgyzstan',
        'Kazakhstan',
        'Uzbekistan',
        'Russia',
        'Turkey (Antalya)',
        'Southeast Asia',
      ],
      autoBonusSummary:
        'The GreenLeaf Auto Program rewards active leaders and directors for sustained binary branch turnover growth and personal PV activity. Long-term auto promotion results are celebrated at international corporate conferences.',
      autoBonusRequirements: [
        'Achieving and holding Manager, Director, or higher qualification during the promotion window.',
        'Consistent cumulative turnover across both the minor and major binary branches without gaps.',
        'Regular personal PV activity and adherence to the GreenLeaf Partner Code of Ethics.',
        'Open to private individuals (participate with a personal Partner ID and government ID without needing to register a company or business entity).',
      ],
      autoBonusRewards: [
        {
          tier: 'Manager / Senior Manager Tier',
          vehicleClass: 'Corporate Auto Grant (Executive Sedan)',
          requirement: 'Target minor branch volume during the promotion period + personal PV',
          extraBonus: 'Additional cash bonus for rank retention across 3 settlement periods',
        },
        {
          tier: 'Director / Senior Director Tier',
          vehicleClass: 'Executive Sedan or Premium Crossover SUV',
          requirement: 'Developing 2+ qualified legs and verified leadership turnover',
          extraBonus: 'Priority invitation to the international handover ceremony in Suzhou',
        },
        {
          tier: '1–6 Star Director Tier',
          vehicleClass: 'Flagship Luxury Vehicle + Housing / Leadership Fund',
          requirement: 'High international network volume and mentorship of Director teams',
          extraBonus: 'Global leadership pool profit sharing and VIP summits',
        },
      ],
    },
    products: {
      'prod-sealuxe-serum': {
        name: 'Sealuxe Marine Collagen Hydrating Serum & Cream',
        brand: 'Sealuxe (Switzerland)',
        unit: '30 ml + 50 ml',
        description:
          'Luxury anti-aging skincare developed in partnership with CRB (Switzerland) and Intercos laboratories. Restores the hydrolipidic barrier and boosts skin elasticity.',
        ingredients:
          'Hydrolyzed marine collagen, low-molecular hyaluronic acid, niacinamide, brown algae extract, squalane, vitamin E.',
        usage:
          'Apply 2–3 drops of serum to cleansed face and neck morning and evening, then lock in moisture with the hydrating cream.',
      },
      'prod-sealuxe-cleanser': {
        name: 'Sealuxe Amino Acid Deep Cleansing Foam',
        brand: 'Sealuxe (Switzerland)',
        unit: '100 g',
        description:
          'Gentle pH-balanced cleanser formulated with botanical amino acids. Removes impurities and makeup without tightness or dryness.',
        ingredients: 'Sodium cocoyl glutamate, green tea extract, aloe vera, glycerin, panthenol (Pro-vitamin B5).',
        usage: 'Lather a small amount with warm water in palms, massage gently for 30 seconds, and rinse thoroughly.',
      },
      'prod-carich-bamboo-kit': {
        name: 'Carich Kit: Unbleached Bamboo Tissues & Oral Care',
        brand: 'Carich (Japan)',
        unit: 'Set (tissues + paste + brush)',
        description:
          'Eco-friendly daily care set crafted from 100% natural unbleached bamboo fiber without chlorine, paired with fluoride-free herbal toothpaste.',
        ingredients:
          '100% natural bamboo pulp; paste: green tea leaf extract, peppermint, xylitol, gentle hydrated silica.',
        usage:
          'Bamboo tissues are safe for sensitive skin and baby care. Brush twice daily for 2–3 minutes with Carich toothpaste.',
      },
      'prod-carich-toothpaste': {
        name: 'Carich Herbal Green Tea Toothpaste (Fluoride-Free)',
        brand: 'Carich (Japan)',
        unit: '120 g',
        description:
          'Daily preventive toothpaste enriched with green tea polyphenols for gum protection, fresh breath, and gentle plaque removal.',
        ingredients: 'Sorbitol, hydrated silica, Camellia Sinensis green tea extract, menthol, honeysuckle extract.',
        usage: 'Apply a pea-sized strip onto a soft toothbrush and brush morning and night.',
      },
      'prod-ilife-home-care': {
        name: 'iLife Concentrated Eco Laundry Gel & Home Surface Cleaner',
        brand: 'iLife (China)',
        unit: '1000 ml + 500 ml',
        description:
          'Biodegradable plant-surfactant formulas for gentle laundry and safe household cleaning free from phosphates, harsh dyes, and synthetic fragrances.',
        ingredients: 'Plant-based nonionic surfactants, enzymes, natural eucalyptus oil, citric acid, purified water.',
        usage:
          'Use 20–30 ml per 5 kg laundry load. For surfaces, spray lightly and wipe clean with a dry cloth.',
      },
      'prod-ilife-pods': {
        name: 'iLife 5-in-1 Enzyme Laundry Pods',
        brand: 'iLife (China)',
        unit: '30 pods',
        description:
          'Multi-action water-soluble laundry pods delivering deep stain removal, color care, fabric softening, antibacterial protection, and a subtle fresh scent.',
        ingredients: 'Concentrated plant surfactants, protease and amylase enzyme complex, glycerin, natural essential blends.',
        usage: 'Place 1 pod into an empty washing drum, load laundry, and select a cycle from 30°C.',
      },
      'prod-nilrich-wellness': {
        name: 'Nilrich Fortified Wellness Complex & Functional Nutrition',
        brand: 'Nilrich (Germany)',
        unit: '60 capsules / sachets',
        description:
          'German-formulated functional nutrition and dietary supplements engineered to support immunity, daily vitality, and cellular balance.',
        ingredients: 'Natural spirulina, sprout extracts, vitamin-mineral complex, dietary fibers.',
        usage: 'Take 1–2 servings daily with meals and a glass of clean water.',
      },
      'prod-kardli-kids': {
        name: 'Kardli Eco-Care Set for Home & Gentle Baby Care',
        brand: 'Kardli (Japan)',
        unit: 'Family Set',
        description:
          'Japanese softness and safety standards: natural bamboo-fiber textiles and hypoallergenic essentials for children and home.',
        ingredients: 'Organic bamboo and cotton fibers, mild botanical extracts free of dyes and artificial scents.',
        usage: 'Suitable for everyday baby care and sensitive skin.',
      },
      'prod-chaneri-parfum': {
        name: 'Chaneri French Perfumery & Fine Beverages Collection',
        brand: 'Chaneri (France)',
        unit: '50 ml Eau de Parfum',
        description:
          'Refined French fragrance compositions crafted with natural essential oils for lasting sillage, alongside collector vintage beverages.',
        ingredients: 'Natural floral and woody essences from Grasse, bergamot, white cedar, musk notes.',
        usage: 'Spray onto pulse points (wrists, neck) from a distance of 15–20 cm.',
      },
      'prod-marvisia-textile': {
        name: 'Marvisia Italian Textiles, Apparel & Protective Eyewear',
        brand: 'Marvisia (Italy)',
        unit: 'Signature Series',
        description:
          'Italian design: breathable underwear and textiles, anti-blue-light protective glasses for kids and adults, travel luggage, and accessories.',
        ingredients: 'Breathable natural modal and cotton blends, polycarbonate lenses with anti-reflective blue-light filter.',
        usage: 'Wear eyewear during screen work and daily activities; delicate wash textiles at 30°C.',
      },
      'prod-cabevin-jewelry': {
        name: 'Cabevin French Fine Jewelry Collection',
        brand: 'Cabevin (France)',
        unit: 'Gift Box',
        description:
          'Elegant French jewelry from the Cabevin collection crafted for executive and evening style with durable plating.',
        ingredients: 'Hypoallergenic jewelry alloy, precious-tone electroplating, precision-cut crystals.',
        usage: 'Store in the individual velvet box and avoid contact with harsh cleaning agents.',
      },
    },
    promotions: {
      'promo-suzhou-summit': {
        title: 'International Business Forum & GreenLeaf Factory Tour in Suzhou',
        destination: 'Suzhou, China (Headquarters & Industrial Park)',
        dateRange: 'Spring / Autumn 2026',
        conditions:
          'Binary branch rank growth, Manager/Director qualification holding, and personal PV activity during the qualification window.',
        summary:
          'Guided tour of GreenLeaf’s high-tech cleanrooms, executive leadership meeting, Suzhou classical gardens cultural program, and leaders gala dinner.',
      },
      'promo-antalya-retreat': {
        title: 'Mediterranean Leadership Conference in Antalya',
        destination: 'Antalya, Turkey (Hosted with Greenleaf Global Akdeniz)',
        dateRange: 'October 2026',
        conditions:
          'Cumulative group turnover over the 4-month promo period and development of at least 2 active partner lines.',
        summary:
          'Five-day educational retreat on the Mediterranean coast featuring scaling workshops and networking among CIS and Turkish leaders.',
      },
      'promo-welcome-pack': {
        title: 'Starter Eco-Promotion for New F2C2C Partners',
        destination: 'All Regional Service Centers (CIS, Central Asia, Turkey)',
        dateRange: 'Ongoing',
        conditions:
          'One-time registration of a partner starter package with starter PV credit and wholesale partner pricing access.',
        summary:
          'Receive a discounted starter bundle of Sealuxe, Carich, and iLife bestsellers, a personal GreenLeaf ID, and full academy access.',
      },
    },
    news: {
      'news-1': {
        title: 'Logistics & Service Center Expansion Across Central Asia and Turkey',
        category: 'Corporate News',
        summary:
          'Direct shipments of certified GreenLeaf products strengthened for Bishkek, Almaty, Tashkent, and Antalya.',
        body: 'Partners across Central Asia and Turkey enjoy expedited customs clearance and direct access to updated Sealuxe, Carich, and iLife lines straight from the Suzhou complex.',
      },
      'news-2': {
        title: 'Updated Sealuxe Marine Bio-Complex Series Now in Catalog',
        category: 'Product Launches',
        summary:
          'Swiss CRB and Italian Intercos laboratory formulas are now even more accessible to partners.',
        body: 'The Sealuxe luxury skincare range expands with high-bioavailability concentrated serums and gentle amino acid cleansers.',
      },
    },
    lessons: {
      'lesson-1': {
        title: 'F2C2C Model & GreenLeaf Hybrid Marketing Plan: From Start to 12 Levels',
        duration: '28 min',
        instructor: 'Naarkan Nazarova',
        summary:
          'Deep dive into binary branch structure, non-expiring cumulative turnover, and calculating passive depth income across 12 levels.',
        keyTakeaways: [
          'How the Guarantee Bonus and team binary matching bonus operate',
          'Balancing major and minor branches for consistent payouts',
          'Roadmap to Manager and Director qualifications',
        ],
      },
      'lesson-2': {
        title: 'Product Mastery: Sealuxe, Carich & iLife in Practice',
        duration: '34 min',
        instructor: 'GreenLeaf Expert Council',
        summary:
          'Understanding active ingredients, GMP / ISO9001 / Halal certifications, and the benefits of unbleached bamboo pulp and marine collagen.',
        keyTakeaways: [
          'Key differentiators of Sealuxe skincare (CRB & Intercos)',
          'Live eco-demonstrations for iLife household cleaners',
          'Tailoring holistic home-care sets for families',
        ],
      },
      'lesson-3': {
        title: 'Consultative Eco-Product Sales Without Pressure',
        duration: '22 min',
        instructor: 'Naarkan Nazarova',
        summary:
          'Framework for uncovering customer needs, hosting home and online product demos, and building repeat buyers.',
        keyTakeaways: [
          'Three steps of a first skincare and wellness consultation',
          'Turning first-time buyers into loyal F2C2C members',
          'Handling questions about pricing, quality, and certifications',
        ],
      },
      'lesson-4': {
        title: 'Entrepreneurial Mindset & Sustainable Motivation in Network Business',
        duration: '25 min',
        instructor: 'Leadership Academy',
        summary:
          'Overcoming early presentation anxiety, setting boundaries, 90-day goal planning, and handling rejection constructively.',
        keyTakeaways: [
          'Shifting from consumer thinking to business-owner mindset',
          'Daily habits that compound into long-term growth',
          'Emotional intelligence in candidate conversations',
        ],
      },
      'lesson-5': {
        title: 'Leadership & Duplication: Building an International Team',
        duration: '36 min',
        instructor: 'Naarkan Nazarova',
        summary:
          '72-hour partner onboarding system, regional event hosting, and scaling across Kyrgyzstan, Kazakhstan, Uzbekistan, and Turkey.',
        keyTakeaways: [
          'First 3-day onboarding checklist for new partners',
          'Building a resilient leadership line and mentoring',
          'Preparing teams for Auto Bonus and global trips',
        ],
      },
    },
    serviceCenters: {
      'sc-bishkek': {
        country: 'Kyrgyzstan',
        city: 'Bishkek',
        name: 'GreenLeaf Bishkek Service Center',
        address: 'Kievskaya St. / Central Business District (confirmed via regional curator)',
        hours: 'Mon–Sat: 10:00 – 19:00',
      },
      'sc-osh': {
        country: 'Kyrgyzstan',
        city: 'Osh',
        name: 'GreenLeaf Osh Information Center',
        address: 'Kurmanjan Datka St., pickup & training service point',
        hours: 'Mon–Sat: 10:00 – 18:30',
      },
      'sc-almaty': {
        country: 'Kazakhstan',
        city: 'Almaty',
        name: 'GreenLeaf Almaty Regional Center',
        address: 'Almaly District, partner support and order pickup center',
        hours: 'Mon–Sat: 10:00 – 19:00',
      },
      'sc-tashkent': {
        country: 'Uzbekistan',
        city: 'Tashkent',
        name: 'Tashkent Logistics & Service Hub',
        address: 'Central client and distributor support office',
        hours: 'Mon–Sat: 10:00 – 19:00',
      },
      'sc-antalya': {
        country: 'Turkey',
        city: 'Antalya',
        name: 'Greenleaf Global Akdeniz Merkezi',
        address: 'Antalya, Turkey — Official Showroom & Logistics Center',
        hours: 'Mon–Sat: 09:30 – 18:30',
      },
      'sc-moscow': {
        country: 'Russia',
        city: 'Moscow',
        name: 'GreenLeaf Moscow Pickup & Training Center',
        address: 'Central partner network service center',
        hours: 'Mon–Sat: 10:00 – 20:00',
      },
    },
    socials: {
      'soc-ig': {
        description: 'Sealuxe & Carich product highlights, travel galleries, and team milestones.',
      },
      'soc-tt': {
        description: 'Short eco-experiments with iLife home care and daily skincare tips.',
      },
      'soc-fb': {
        description: 'Official corporate announcements, events, and international updates.',
      },
      'soc-tg': {
        description: 'Daily updates, price lists, marketing plan decks, and academy training.',
      },
      'soc-yt': {
        description: 'Full training modules, marketing webinars, and Suzhou campus documentaries.',
      },
      'soc-wa': {
        handle: 'Direct Curator Line',
        description: 'Fast consultation on partner registration, product orders, and service centers.',
      },
    },
    marketingLevels: {
      1: {
        title: 'Level 1 — Personal Referral',
        qualification: 'Partner / VIP',
        notes: 'Frontline personally invited partners and direct repeat orders',
      },
      2: {
        title: 'Level 2 — Team Duplication',
        qualification: 'Partner / VIP',
        notes: 'Cumulative volume with zero monthly expiration',
      },
      3: {
        title: 'Level 3 — Branch Development',
        qualification: 'Partner / VIP',
        notes: 'Combined active onboarding and repeat consumption',
      },
      4: {
        title: 'Level 4 — Depth Turnover',
        qualification: 'Manager',
        notes: 'Unlocks upon reaching foundational group volume',
      },
      5: {
        title: 'Level 5 — Consumption Network',
        qualification: 'Manager',
        notes: 'Passive return from regular household product purchases',
      },
      6: {
        title: 'Level 6 — Regional Expansion',
        qualification: 'Senior Manager',
        notes: 'Additional minor branch binary balance',
      },
      7: {
        title: 'Level 7 — Leadership Depth',
        qualification: 'Senior Manager',
        notes: 'Extended consumer network coverage',
      },
      8: {
        title: 'Level 8 — Director Tier',
        qualification: 'Director',
        notes: 'Eligibility for international travel promotions',
      },
      9: {
        title: 'Level 9 — Scaling',
        qualification: 'Director',
        notes: 'Accruals across all active regional structures',
      },
      10: {
        title: 'Level 10 — International Network',
        qualification: 'Senior Director',
        notes: 'Access to corporate vehicle reward program',
      },
      11: {
        title: 'Level 11 — Sustainable Passive',
        qualification: 'Senior Director',
        notes: 'High residual income from repeat consumption',
      },
      12: {
        title: 'Level 12 — Leadership Pool',
        qualification: '1–6 Star Director',
        depthRate: '1% + pool',
        notes: 'Maximum depth of the 12-level foundation and leadership pool bonuses',
      },
    },
    qualifications: {
      q1: {
        rank: 'Partner (VIP)',
        requirement: 'Starter registration and personal PV volume',
        privileges: 'F2C2C wholesale pricing, binary bonus, guarantee bonus, and levels 1–3 payouts',
      },
      q2: {
        rank: 'Manager',
        requirement: 'Cumulative group turnover across both branches',
        privileges: 'Expanded payout depth and access to foundational promos',
      },
      q3: {
        rank: 'Senior Manager',
        requirement: 'Developing qualified partners in both legs',
        privileges: 'Enhanced team bonuses and priority training',
      },
      q4: {
        rank: 'Director',
        requirement: 'Balanced binary branch volume and personal activity',
        privileges: 'Qualification for international travel and Auto Bonus',
      },
      q5: {
        rank: 'Senior Director',
        requirement: 'Director-level teams established in organization',
        privileges: 'Executive vehicle reward and leadership bonuses',
      },
      'q-star-1': {
        rank: '1-Star Director',
        requirement: 'Developing a 1-star Director leg and stable group volume',
        privileges: 'Leadership pool, Auto Bonus, and turnkey priority travel',
      },
      'q-star-2': {
        rank: '2-Star Director',
        requirement: 'Growing Director teams across two organizational lines',
        privileges: 'Increased leadership bonus rate and VIP events',
      },
      'q-star-3': {
        rank: '3-Star Director',
        requirement: 'Sustained international turnover at three-star level',
        privileges: 'International leadership retreats and expanded bonus fund',
      },
      'q-star-4': {
        rank: '4-Star Director',
        requirement: 'Scaling regional teams and multiple Director branches',
        privileges: 'Flagship Auto Bonus and global leadership dividends',
      },
      'q-star-5': {
        rank: '5-Star Director',
        requirement: 'Large international partner network and leader mentorship',
        privileges: 'Higher share in global corporate profit distribution',
      },
      'q-star-6': {
        rank: '6-Star Director',
        requirement: 'Highest star rank of GreenLeaf corporate leadership',
        privileges: 'Maximum privileges, global leadership pool, and Suzhou executive summits',
      },
    },
  },
};

function pick(current: string, defaultRu: string, localized: string): string {
  return current === defaultRu ? localized : current;
}

export function localizeCmsData(cms: CmsData, language: LanguageCode): CmsData {
  if (language === 'ru') return cms;

  const bundle = CMS_TRANSLATIONS[language];
  const def = DEFAULT_CMS_DATA;

  const translateCountry = (c: string) => bundle.countries[c] ?? c;

  return {
    corporate: {
      ...cms.corporate,
      campusArea: pick(cms.corporate.campusArea, def.corporate.campusArea, bundle.corporate.campusArea),
      mission: pick(cms.corporate.mission, def.corporate.mission, bundle.corporate.mission),
      tenet: pick(cms.corporate.tenet, def.corporate.tenet, bundle.corporate.tenet),
      historySummary: pick(
        cms.corporate.historySummary,
        def.corporate.historySummary,
        bundle.corporate.historySummary
      ),
      rdPartners: pick(cms.corporate.rdPartners, def.corporate.rdPartners, bundle.corporate.rdPartners),
      plantationsAndLabs: pick(
        cms.corporate.plantationsAndLabs,
        def.corporate.plantationsAndLabs,
        bundle.corporate.plantationsAndLabs
      ),
      certificates: cms.corporate.certificates.map((cert, i) =>
        def.corporate.certificates[i] === cert && bundle.corporate.certificates[i]
          ? bundle.corporate.certificates[i]
          : cert
      ),
      assortmentCount: pick(
        cms.corporate.assortmentCount,
        def.corporate.assortmentCount,
        bundle.corporate.assortmentCount
      ),
      mlmPreparationYears: pick(
        cms.corporate.mlmPreparationYears,
        def.corporate.mlmPreparationYears,
        bundle.corporate.mlmPreparationYears
      ),
      partnerCustomerCountries: cms.corporate.partnerCustomerCountries.map(translateCountry),
      countryProductLines: cms.corporate.countryProductLines.map((line, i) => {
        const defLine = def.corporate.countryProductLines[i];
        const locLine = bundle.corporate.countryProductLines[i];
        return {
          country: translateCountry(line.country),
          specialty:
            defLine && locLine && line.specialty === defLine.specialty ? locLine.specialty : line.specialty,
        };
      }),
      brandPortfolio: cms.corporate.brandPortfolio.map((item, i) => {
        const defItem = def.corporate.brandPortfolio[i];
        const locItem = bundle.corporate.brandPortfolio[i];
        return {
          ...item,
          country: translateCountry(item.country),
          focus: defItem && locItem && item.focus === defItem.focus ? locItem.focus : item.focus,
        };
      }),
      starterPackage: {
        ...cms.corporate.starterPackage,
        summary: pick(
          cms.corporate.starterPackage.summary,
          def.corporate.starterPackage.summary,
          bundle.corporate.starterPackageSummary
        ),
      },
      marketingHighlights: cms.corporate.marketingHighlights.map((item, i) =>
        def.corporate.marketingHighlights[i] === item && bundle.corporate.marketingHighlights[i]
          ? bundle.corporate.marketingHighlights[i]
          : item
      ),
      officialCountries: (cms.corporate.officialCountries ?? []).map(translateCountry),
      internationalRegions: cms.corporate.internationalRegions.map((reg, i) =>
        def.corporate.internationalRegions[i] === reg && bundle.corporate.internationalRegions[i]
          ? bundle.corporate.internationalRegions[i]
          : reg
      ),
      autoBonusSummary: pick(
        cms.corporate.autoBonusSummary,
        def.corporate.autoBonusSummary,
        bundle.corporate.autoBonusSummary
      ),
      autoBonusRequirements: cms.corporate.autoBonusRequirements.map((req, i) =>
        def.corporate.autoBonusRequirements[i] === req && bundle.corporate.autoBonusRequirements[i]
          ? bundle.corporate.autoBonusRequirements[i]
          : req
      ),
      autoBonusRewards: cms.corporate.autoBonusRewards.map((row, i) => {
        const defRow = def.corporate.autoBonusRewards[i];
        const locRow = bundle.corporate.autoBonusRewards[i];
        if (!defRow || !locRow) return row;
        return {
          tier: pick(row.tier, defRow.tier, locRow.tier),
          vehicleClass: pick(row.vehicleClass, defRow.vehicleClass, locRow.vehicleClass),
          requirement: pick(row.requirement, defRow.requirement, locRow.requirement),
          extraBonus: pick(row.extraBonus, defRow.extraBonus, locRow.extraBonus),
        };
      }),
    },
    products: cms.products.map((prod) => {
      const defProd = def.products.find((p) => p.id === prod.id);
      const locProd = bundle.products[prod.id];
      if (!defProd || !locProd) return prod;
      return {
        ...prod,
        name: pick(prod.name, defProd.name, locProd.name),
        brand: pick(prod.brand, defProd.brand, locProd.brand),
        unit: pick(prod.unit, defProd.unit, locProd.unit),
        description: pick(prod.description, defProd.description, locProd.description),
        ingredients: pick(prod.ingredients, defProd.ingredients, locProd.ingredients),
        usage: pick(prod.usage, defProd.usage, locProd.usage),
      };
    }),
    promotions: cms.promotions.map((promo) => {
      const defPromo = def.promotions.find((p) => p.id === promo.id);
      const locPromo = bundle.promotions[promo.id];
      if (!defPromo || !locPromo) return promo;
      return {
        ...promo,
        title: pick(promo.title, defPromo.title, locPromo.title),
        destination: pick(promo.destination, defPromo.destination, locPromo.destination),
        dateRange: pick(promo.dateRange, defPromo.dateRange, locPromo.dateRange),
        conditions: pick(promo.conditions, defPromo.conditions, locPromo.conditions),
        summary: pick(promo.summary, defPromo.summary, locPromo.summary),
      };
    }),
    news: cms.news.map((item) => {
      const defNews = def.news.find((n) => n.id === item.id);
      const locNews = bundle.news[item.id];
      if (!defNews || !locNews) return item;
      return {
        ...item,
        title: pick(item.title, defNews.title, locNews.title),
        category: pick(item.category, defNews.category, locNews.category),
        summary: pick(item.summary, defNews.summary, locNews.summary),
        body: pick(item.body, defNews.body, locNews.body),
      };
    }),
    lessons: cms.lessons.map((lesson) => {
      const defLesson = def.lessons.find((l) => l.id === lesson.id);
      const locLesson = bundle.lessons[lesson.id];
      if (!defLesson || !locLesson) return lesson;
      return {
        ...lesson,
        title: pick(lesson.title, defLesson.title, locLesson.title),
        duration: pick(lesson.duration, defLesson.duration, locLesson.duration),
        instructor: pick(lesson.instructor, defLesson.instructor, locLesson.instructor),
        summary: pick(lesson.summary, defLesson.summary, locLesson.summary),
        keyTakeaways: lesson.keyTakeaways.map((kt, i) =>
          defLesson.keyTakeaways[i] === kt && locLesson.keyTakeaways[i]
            ? locLesson.keyTakeaways[i]
            : kt
        ),
      };
    }),
    serviceCenters: cms.serviceCenters.map((sc) => {
      const defSc = def.serviceCenters.find((s) => s.id === sc.id);
      const locSc = bundle.serviceCenters[sc.id];
      if (!defSc || !locSc) {
        return {
          ...sc,
          country: translateCountry(sc.country),
        };
      }
      return {
        ...sc,
        country: pick(sc.country, defSc.country, locSc.country),
        city: pick(sc.city, defSc.city, locSc.city),
        name: pick(sc.name, defSc.name, locSc.name),
        address: pick(sc.address, defSc.address, locSc.address),
        hours: pick(sc.hours, defSc.hours, locSc.hours),
      };
    }),
    socials: cms.socials.map((soc) => {
      const defSoc = def.socials.find((s) => s.id === soc.id);
      const locSoc = bundle.socials[soc.id];
      if (!defSoc || !locSoc) return soc;
      return {
        ...soc,
        handle: locSoc.handle ? pick(soc.handle, defSoc.handle, locSoc.handle) : soc.handle,
        description: pick(soc.description, defSoc.description, locSoc.description),
      };
    }),
    marketingLevels: cms.marketingLevels.map((lvl) => {
      const defLvl = def.marketingLevels.find((l) => l.level === lvl.level);
      const locLvl = bundle.marketingLevels[lvl.level];
      if (!defLvl || !locLvl) return lvl;
      return {
        ...lvl,
        title: pick(lvl.title, defLvl.title, locLvl.title),
        qualification: pick(lvl.qualification, defLvl.qualification, locLvl.qualification),
        depthRate: locLvl.depthRate
          ? pick(lvl.depthRate, defLvl.depthRate, locLvl.depthRate)
          : lvl.depthRate,
        notes: pick(lvl.notes, defLvl.notes, locLvl.notes),
      };
    }),
    qualifications: cms.qualifications.map((tier) => {
      const defTier = def.qualifications.find((q) => q.id === tier.id);
      const locTier = bundle.qualifications[tier.id];
      if (!defTier || !locTier) return tier;
      return {
        ...tier,
        rank: pick(tier.rank, defTier.rank, locTier.rank),
        requirement: pick(tier.requirement, defTier.requirement, locTier.requirement),
        privileges: pick(tier.privileges, defTier.privileges, locTier.privileges),
      };
    }),
    contacts: cms.contacts,
  };
}
