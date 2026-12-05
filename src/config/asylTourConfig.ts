export type Lang = 'ru' | 'en' | 'es' | 'fr';

/**
 * ============================================================================
 * КОНФИГУРАЦИЯ КОМПАНИИ «АСЫЛ ТУР» / «АСЫЛ ТУР КЕЙДЖИ» (ASYL TOUR KG)
 * Редактируйте название, адрес в ТЦ Beren Gold, телефоны, WhatsApp и Instagram.
 * ============================================================================
 */
export const COMPANY_CONFIG = {
  brandNameRu: 'Асыл Тур',
  brandFullRu: 'Асыл Тур КейДжи',
  brandNameIntl: 'Asyl Tour KG',
  /** Логотип компании — замените URL при необходимости */
  logoUrl:
    'https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcRm_5bfHN0NJMe2BaKEcCxtUl78s0M-zGtkEb7Hnej508lJQwof',
  slogan: {
    ru: 'Ваши путешествия и концерты мировых звёзд — наша забота',
    en: 'Your journeys and world-star concerts — our care',
    es: 'Tus viajes y conciertos de estrellas mundiales — nuestro cuidado',
    fr: 'Vos voyages et concerts de stars mondiales — notre mission',
  },
  city: {
    ru: 'Бишкек, Кыргызстан',
    en: 'Bishkek, Kyrgyzstan',
    es: 'Bishkek, Kirguistán',
    fr: 'Bichkek, Kirghizistan',
  },
  address: {
    ru: 'Кыргызстан, г. Бишкек, Свердловский район, ТЦ Beren Gold («Берен Голд»), проспект Чуй, 429 (угловой адрес: ул. Усенбаева, 106), 5 этаж, 501 бутик (ориентир: район ЦУМа / пересечение пр. Чуй и ул. Абдрахманова)',
    en: 'Kyrgyzstan, Bishkek, Sverdlovsky District, Beren Gold Mall, 429 Chuy Ave (corner 106 Usenbaeva St), 5th floor, Boutique 501 (near TSUM / Chuy & Abdrakhmanova intersection)',
    es: 'Kirguistán, Bishkek, distrito Sverdlovsky, CC Beren Gold, Av. Chuy 429 (esq. calle Usenbaeva 106), piso 5, Boutique 501 (ref. zona TSUM / cruce Chuy y Abdrakhmanova)',
    fr: 'Kirghizistan, Bichkek, district Sverdlovsky, CC Beren Gold, 429 av. Tchouï (angle 106 rue Ousenbaeva), 5e étage, Boutique 501 (repère : quartier TSUM / croisement Tchouï & Abdrakhmanova)',
  },
  shortAddress: {
    ru: 'Бишкек, ТЦ Beren Gold, пр. Чуй, 429, 5 эт., бутик 501',
    en: 'Bishkek, Beren Gold Mall, 429 Chuy Ave, 5th fl., #501',
    es: 'Bishkek, CC Beren Gold, Av. Chuy 429, piso 5, #501',
    fr: 'Bichkek, CC Beren Gold, 429 av. Tchouï, 5e ét., #501',
  },
  instagramHandle: '@asyl_tour_kg',
  instagramUrl: 'https://www.instagram.com/asyl_tour_kg/',
  whatsappPhoneRaw: '996555123456',
  whatsappPhoneDisplay: '+996 (555) 123-456',
  phoneSecondary: '+996 (700) 123-456',
  whatsappUrl: 'https://wa.me/996555123456',
  email: 'hello@asyltour.kg',
  workingHours: {
    ru: 'Пн–Сб: 10:00 – 19:00 · Вс: по записи (WhatsApp 24/7)',
    en: 'Mon–Sat: 10:00 – 19:00 · Sun: by appointment (WhatsApp 24/7)',
    es: 'Lun–Sáb: 10:00 – 19:00 · Dom: cita previa (WhatsApp 24/7)',
    fr: 'Lun–Sam : 10:00 – 19:00 · Dim : sur RDV (WhatsApp 24/7)',
  },
  concertDisclaimer: {
    ru: 'Асыл Тур — туристическая компания, не организатор концертов и не представитель артистов. Даты и площадки взяты из открытых источников, организаторы могут их изменить. Мы подбираем билеты, перелёт из Бишкека, отель рядом с площадкой, визу и страховку под выбранное событие.',
    en: 'Asyl Tour is a travel agency, not a concert promoter or artist representative. Dates and venues are sourced from public announcements and may be changed by organizers. We arrange tickets, flights from Bishkek, hotels near the venue, visas, and travel insurance for your chosen event.',
    es: 'Asyl Tour es una agencia de viajes, no organizadora de conciertos ni representante de artistas. Las fechas y recintos provienen de fuentes públicas y pueden ser modificados por los organizadores. Gestionamos entradas, vuelos desde Bishkek, hotel cercano, visado y seguro para el evento elegido.',
    fr: 'Asyl Tour est une agence de voyages, ni organisatrice de concerts ni représentante des artistes. Les dates et salles proviennent de sources publiques et peuvent être modifiées par les organisateurs. Nous organisons billets, vols depuis Bichkek, hôtel proche de la salle, visa et assurance.',
  },
};

// Alias for compatibility across existing components
export const SITE_CONFIG = COMPANY_CONFIG;

export interface InstagramVideoItem {
  id: string;
  /** Вставьте реальную ссылку на Reel или пост в Instagram (@asyl_tour_kg) */
  instagramUrl: string;
  coverImage: string;
  views: string;
  likes: string;
  durationSec: number;
  linkedTourId?: string;
  linkedConcertId?: string;
  location: Record<Lang, string>;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  highlights: Record<Lang, string[]>;
}

/**
 * ============================================================================
 * ЛУЧШИЕ ВИДЕО И REELS ИЗ INSTAGRAM (@asyl_tour_kg)
 * Вставьте реальные ссылки instagramUrl на ваши Reels и обновите описания.
 * ============================================================================
 */
export const INSTAGRAM_VIDEOS: InstagramVideoItem[] = [
  {
    id: 'reel-sonkul',
    instagramUrl: 'https://www.instagram.com/asyl_tour_kg/reels/',
    coverImage: '/src/assets/images/reel_sonkul_yurts_1796399069863.jpg',
    views: '48.2K',
    likes: '4.1K',
    durationSec: 28,
    linkedTourId: 'tour-sonkul',
    location: {
      ru: 'Озеро Сон-Куль, 3016 м',
      en: 'Son-Kul Lake, 3,016 m',
      es: 'Lago Son-Kul, 3.016 m',
      fr: 'Lac Son-Koul, 3 016 m',
    },
    title: {
      ru: 'Утро в юртах на озере Сон-Куль',
      en: 'Morning at Yurt Camp on Son-Kul Lake',
      es: 'Amanecer en yurtas del lago Son-Kul',
      fr: 'Matin en yourte au lac Son-Koul',
    },
    caption: {
      ru: 'Кочевая романтика на высоте 3016 м: свежий боорсок, горячий чай из самовара, конные прогулки по джайлоо и Млечный Путь ночью.',
      en: 'Authentic nomadic escape at 3,016 m: fresh boorsok, samovar tea, horseback rides across alpine pastures, and Milky Way skies.',
      es: 'Escapada nómada a 3.016 m: pan boorsok, té de samovar, cabalgatas y Vía Láctea por la noche.',
      fr: 'Vie nomade à 3 016 m : pain boorsok, thé au samovar, balades à cheval et Voie lactée.',
    },
    highlights: {
      ru: ['2 дня / 1 ночь в тёплой юрте', 'Конная прогулка по джайлоо', 'Выезды из Бишкека каждые выходные'],
      en: ['2 days / 1 night in heated yurt', 'Alpine pasture horseback ride', 'Weekend departures from Bishkek'],
      es: ['2 días / 1 noche en yurta', 'Cabalgata por praderas alpinas', 'Salidas desde Bishkek cada fin de semana'],
      fr: ['2 jours / 1 nuit en yourte chauffée', 'Balade à cheval en alpage', 'Départs de Bichkek chaque week-end'],
    },
  },
  {
    id: 'reel-ala-archa',
    instagramUrl: 'https://www.instagram.com/asyl_tour_kg/reels/',
    coverImage: '/src/assets/images/reel_ala_archa_1796399070024.jpg',
    views: '36.9K',
    likes: '3.4K',
    durationSec: 22,
    linkedTourId: 'tour-ala-archa',
    location: {
      ru: 'Нацпарк Ала-Арча, 40 мин от Бишкека',
      en: 'Ala-Archa Park, 40 min from Bishkek',
      es: 'Parque Ala-Archa, 40 min de Bishkek',
      fr: 'Parc d’Ala-Archa, 40 min de Bichkek',
    },
    title: {
      ru: 'Ала-Арча: ледники и хвоя за 40 минут от города',
      en: 'Ala-Archa: Alpine Glaciers 40 Min from Bishkek',
      es: 'Ala-Archa: glaciares alpinos a 40 min de la ciudad',
      fr: 'Ala-Archa : glaciers alpins à 40 min de la ville',
    },
    caption: {
      ru: 'Однодневный тур из Бишкека: еловый лес, горная река, треккинг к водопаду Ак-Сай и пикник с видом на снежные вершины.',
      en: 'One-day escape from Bishkek: spruce forest trails, glacier river, Ak-Sai waterfall hike, and alpine peak picnic.',
      es: 'Escapada de un día desde Bishkek: bosque de abetos, río glacial, cascada Ak-Sai y pícnic.',
      fr: 'Excursion d’un jour depuis Bichkek : forêt d’épicéas, rivière glaciaire, cascade Ak-Saï et pique-nique.',
    },
    highlights: {
      ru: ['Ежедневные выезды в 08:30', 'Экосбор нацпарка включён', 'От 1 500 сом/чел'],
      en: ['Daily 08:30 departures', 'National park entry included', 'From 1,500 KGS/person'],
      es: ['Salidas diarias a las 08:30', 'Entrada al parque incluida', 'Desde 1.500 KGS/persona'],
      fr: ['Départs quotidiens à 08:30', 'Entrée du parc incluse', 'Dès 1 500 KGS/pers.'],
    },
  },
  {
    id: 'reel-jeti-oguz',
    instagramUrl: 'https://www.instagram.com/asyl_tour_kg/reels/',
    coverImage: '/src/assets/images/reel_jeti_oguz_1796399071063.jpg',
    views: '54.4K',
    likes: '5.2K',
    durationSec: 31,
    linkedTourId: 'tour-jeti-oguz',
    location: {
      ru: 'Джеты-Огуз, Каракол и концертные туры',
      en: 'Jeti-Oguz, Karakol & Concert Escapes',
      es: 'Jeti-Oguz, Karakol y viajes musicales',
      fr: 'Jeti-Oguz, Karakol & séjours concerts',
    },
    title: {
      ru: 'Красные скалы «Семь Быков» и Алтын-Арашан 4x4',
      en: 'Seven Bulls Red Cliffs & Altyn-Arashan 4x4',
      es: 'Acantilados Siete Toros y Altyn-Arashan 4x4',
      fr: 'Sept Taureaux & sources chaudes Altyn-Arashan 4x4',
    },
    caption: {
      ru: 'Маршрут по востоку Иссык-Куля: красные скалы песчаника, водопад Девичьи Косы, дунганский ужин и термальные источники.',
      en: 'East Issyk-Kul highlights: red sandstone cliffs, Maiden Braids waterfall, Karakol cuisine, and alpine hot springs.',
      es: 'Este de Issyk-Kul: acantilados rojos, cascada, cocina de Karakol y aguas termales alpinas.',
      fr: 'Est de l’Issyk-Koul : falaises rouges, cascade, gastronomie de Karakol et sources chaudes.',
    },
    highlights: {
      ru: ['Заброска в горы на УАЗ 4x4', '3 дня / 2 ночи под ключ', 'Совмещаем с турами в Алматы и Корею'],
      en: ['4x4 mountain ascent', '3 days / 2 nights all-arranged', 'Connects with regional & Asia trips'],
      es: ['Ascenso 4x4 a la montaña', '3 días / 2 noches completo', 'Combinable con rutas por Asia'],
      fr: ['Montée en 4x4', '3 jours / 2 nuits tout compris', 'Combinable avec séjours en Asie'],
    },
  },
  {
    id: 'reel-skazka',
    instagramUrl: 'https://www.instagram.com/asyl_tour_kg/reels/',
    coverImage: '/src/assets/images/reel_skazka_canyon_1796399071328.jpg',
    views: '62.8K',
    likes: '6.0K',
    durationSec: 25,
    linkedTourId: 'tour-issyk-kul-south',
    location: {
      ru: 'Каньон Сказка, Иссык-Куль',
      en: 'Skazka Canyon, Issyk-Kul',
      es: 'Cañón Skazka, Issyk-Kul',
      fr: 'Canyon Skazka, Issyk-Koul',
    },
    title: {
      ru: 'Каньон Сказка: закат над бирюзовым озером',
      en: 'Skazka Canyon: Sunset Above Turquoise Water',
      es: 'Cañón Skazka: atardecer sobre el lago turquesa',
      fr: 'Canyon Skazka : coucher de soleil sur le lac',
    },
    caption: {
      ru: 'Лабиринты красной глины на южном берегу Иссык-Куля, шоу беркутчи в Боконбаево и водопады ущелья Барскоон.',
      en: 'Red clay spires on Issyk-Kul’s south shore, Bokonbaevo eagle hunting demo, and Barskoon waterfalls.',
      es: 'Formaciones de arcilla roja, cetrería con águila en Bokonbaevo y cascadas de Barskoon.',
      fr: 'Cheminées d’argile rouge, fauconnerie à Bokonbaevo et cascades de Barskoon.',
    },
    highlights: {
      ru: ['Лучшие фото-локации юга', 'Шоу охоты с беркутом', 'Трансфер из Бишкека и отель у озера'],
      en: ['Top south shore photo spots', 'Traditional eagle hunter show', 'Bishkek transfer & lakeside stay'],
      es: ['Mejores puntos fotográficos', 'Espectáculo de águilas', 'Traslado y alojamiento junto al lago'],
      fr: ['Meilleurs spots photo', 'Démonstration de chasse à l’aigle', 'Transfert et nuit au bord du lac'],
    },
  },
  {
    id: 'reel-horse',
    instagramUrl: 'https://www.instagram.com/asyl_tour_kg/reels/',
    coverImage: '/src/assets/images/reel_horse_trekking_1796399070877.jpg',
    views: '41.5K',
    likes: '3.9K',
    durationSec: 34,
    linkedTourId: 'tour-koy-tash',
    location: {
      ru: 'Тянь-Шань и Кой-Таш',
      en: 'Tian Shan & Koy-Tash',
      es: 'Tian Shan y Koy-Tash',
      fr: 'Tian Shan & Koï-Tach',
    },
    title: {
      ru: 'Конный маршрут на рассвете + обзор виз в Азию',
      en: 'Sunrise Horseback Ridge + Asia Visa Briefing',
      es: 'Cabalgata al amanecer + guía de visas a Asia',
      fr: 'Rando à cheval à l’aube + point visas Asie',
    },
    caption: {
      ru: 'Спокойные конные прогулки рядом с Бишкеком, а в офисе в ТЦ Beren Gold оформляем визы и пакеты на концерты BTS, Bruno Mars и Stray Kids.',
      en: 'Beginner-friendly horse rides near Bishkek, plus visa & concert travel packages for BTS, Bruno Mars & Stray Kids at our Beren Gold office.',
      es: 'Rutas a caballo cerca de Bishkek y paquetes con visado para conciertos de BTS, Bruno Mars y Stray Kids en CC Beren Gold.',
      fr: 'Balades à cheval près de Bichkek et packs visa + concerts BTS, Bruno Mars & Stray Kids à notre agence Beren Gold.',
    },
    highlights: {
      ru: ['Подходит даже новичкам', 'ТЦ Beren Gold, 5 этаж, бутик 501', 'Визы Корея / Япония / США / Шенген'],
      en: ['Beginner-friendly horses', 'Beren Gold Mall, 5th fl., #501', 'Korea / Japan / USA / Schengen visas'],
      es: ['Apto para principiantes', 'CC Beren Gold, piso 5, #501', 'Visas Corea / Japón / EE.UU. / Schengen'],
      fr: ['Adapté aux débutants', 'CC Beren Gold, 5e ét., #501', 'Visas Corée / Japon / USA / Schengen'],
    },
  },
  {
    id: 'reel-world-concerts',
    instagramUrl: 'https://www.instagram.com/asyl_tour_kg/reels/',
    coverImage: '/src/assets/images/kyrgyzstan_hero_panorama_1796399069602.jpg',
    views: '71.0K',
    likes: '6.8K',
    durationSec: 26,
    linkedConcertId: 'concert-pcd',
    location: {
      ru: 'Бишкек (Zhashtyk Arena) и Мир',
      en: 'Bishkek (Zhashtyk Arena) & World',
      es: 'Bishkek (Zhashtyk Arena) y Mundo',
      fr: 'Bichkek (Zhashtyk Arena) & Monde',
    },
    title: {
      ru: 'Концерты мировых звёзд 2026–2027: летим из Бишкека!',
      en: 'World Star Concerts 2026–2027: Fly from Bishkek!',
      es: 'Conciertos mundiales 2026–2027 desde Bishkek',
      fr: 'Concerts mondiaux 2026–2027 depuis Bichkek',
    },
    caption: {
      ru: '24 мировых тура в афише: Pussycat Dolls в Бишкеке (17 янв 2027), BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Dua Lipa, Ed Sheeran и Shakira!',
      en: '24 global tours featured: Pussycat Dolls in Bishkek (Jan 17, 2027), BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Dua Lipa, Ed Sheeran & Shakira!',
      es: '24 giras mundiales: Pussycat Dolls en Bishkek (17 ene 2027), BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Bad Bunny y Shakira.',
      fr: '24 tournées mondiales : Pussycat Dolls à Bichkek (17 jan 2027), BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Dua Lipa et Shakira.',
    },
    highlights: {
      ru: ['Билет + Перелёт FRU + Отель + Виза', 'Рассрочка и сопровождение 24/7', 'Подбор отеля рядом со стадионом'],
      en: ['Ticket + FRU Flight + Hotel + Visa', 'Installments & 24/7 trip support', 'Hotels near the stadium'],
      es: ['Entrada + Vuelo FRU + Hotel + Visa', 'Financiación y soporte 24/7', 'Hoteles junto al estadio'],
      fr: ['Billet + Vol FRU + Hôtel + Visa', 'Paiement échelonné & suivi 24/7', 'Hôtels proches du stade'],
    },
  },
];

/**
 * ============================================================================
 * БАЗА ЗНАНИЙ ИЗ INSTAGRAM ДЛЯ ИИ-КОНСУЛЬТАНТА «АСЫЛ ТУР КЕЙДЖИ»
 * Передаётся в systemInstruction Gemini и используется локальным движком.
 * ============================================================================
 */
export const INSTAGRAM_KNOWLEDGE_BASE = {
  companySummary:
    'Туристическое агентство «Асыл Тур» («Асыл Тур КейДжи» / Asyl Tour KG) в Бишкеке. Слоган: «Ваши путешествия и концерты мировых звёзд — наша забота». Мы подбираем пакеты на концерты мировых звёзд (билет + перелёт из Бишкека + отель рядом с площадкой + виза + страховка), организуем туры по Кыргызстану, зарубежный отдых, авиабилеты, трансферы и визовую поддержку по 8 направлениям.',
  legalDisclaimer:
    'Асыл Тур — туристическая компания, не организатор концертов и не представитель артистов. Даты и площадки взяты из открытых источников, организаторы могут их изменить.',
  instagramBio:
    'Instagram @asyl_tour_kg — Туры по Кыргызстану и миру из Бишкека | Концертные туры BTS, Stray Kids, Bruno Mars, Pussycat Dolls, Shakira | Визы (Корея, Япония, США, Шенген, UK, Австралия, Таиланд, ОАЭ) | Рассрочка | ТЦ Beren Gold, 5 этаж, 501 бутик.',
  officeAndContacts: {
    address:
      'Кыргызстан, г. Бишкек, Свердловский район, ТЦ Beren Gold («Берен Голд»), пр. Чуй, 429 (угловой адрес: ул. Усенбаева, 106), 5 этаж, 501 бутик (ориентир: район ЦУМа / пересечение пр. Чуй и ул. Абдрахманова).',
    whatsapp: '+996 (555) 123-456 (https://wa.me/996555123456), доп. тел: +996 (700) 123-456',
    instagram: '@asyl_tour_kg (https://www.instagram.com/asyl_tour_kg/)',
    hours: 'Пн–Сб 10:00–19:00, Вс по записи. WhatsApp и Instagram Direct 24/7.',
  },
  concertsHighlight: [
    'The Pussycat Dolls (PCD Forever Tour): 17 января 2027 в Бишкеке на Zhashtyk Arena! А также 6 июня 2027 в Лондоне и 17 июля 2027 во Франции.',
    'BTS (Arirang World Tour): Бангкок (5–6 дек 2026), Куала-Лумпур (12–13 дек 2026), Сингапур (17, 19–20, 22 дек 2026), Джакарта (26–27, 29 дек 2026), Мельбурн и Сидней (фев 2027), Гонконг и Филиппины (март 2027).',
    'Stray Kids (Run It World Tour): Гонконг (5 дек 2026), Тайбэй (12 дек 2026), Сеул Gocheok Sky Dome (1–2 янв 2027), спецы Азия (16–17 янв 2027).',
    'Bruno Mars (The Romantic Tour): Мехико (7–8, 11 дек 2026), тур по Японии (Нагоя, Саппоро, Токородзава, Осака, Фукуока, Токио — янв 2027), Австралия и Новая Зеландия (фев–мар 2027), Сингапур, Бангкок, Гаосюн, Гонконг, Филиппины (апр–май 2027), Коян/Сеул (21–30 мая 2027).',
    'Katseye (The Wildworld Tour): США (янв 2027), Иокогама, Манила, Гонконг, Сеул KSPO Dome, Себу, Сингапур, Бангкок, Таоюань, Мельбурн, Сидней, Окленд (янв–мар 2027).',
    'Adéla (The Red Bottoms Tour): 16 городов Европы (янв–фев 2027: Прага, Дублин, Манчестер, Глазго, Лондон, Париж, Кёльн, Брюссель, Утрехт, Копенгаген, Стокгольм, Осло, Берлин, Варшава) + Сидней и Мельбурн (фев 2027).',
    'Shakira (Las Mujeres Ya No Lloran): Бразилия, Венесуэла, Коста-Рика (дек 2026–янв 2027) и грандиозное шоу у пирамид Гизы в Египте (2 апреля 2027)!',
    'Foo Fighters (Бангалор — 29 янв 2027), Charli XCX (Дублин — 13 фев 2027), Olivia Rodrigo (Стокгольм — 19–20 мар 2027), Iron Maiden (США и Канада — апр–май 2027).',
    'А также мировые звёзды: Taylor Swift (Токио, Сингапур, Лондон), Billie Eilish (Сеул, Сидней, Берлин), Dua Lipa (Сингапур, Мадрид, Лондон), Ed Sheeran (Дубай, Ташкент, Бангкок), Lady Gaga (Сингапур, Париж, Лас-Вегас), Imagine Dragons (Дубай, Алматы, Стамбул), Sabrina Carpenter (Лондон, Париж, Токио, Сидней), Bad Bunny (Мехико, Мадрид, Майами), SEVENTEEN (Инчхон, Токио, Сингапур, Бангкок), BLACKPINK, Coldplay, Dimash Qudaibergen и The Weeknd.',
  ],
  visas8Directions: [
    '1. Южная Корея (C-3-9): от 10–14 рабочих дней, помогаем со справками, маршрутом и записью в визовый центр в Бишкеке.',
    '2. Япония: от 7–10 рабочих дней, оформление под концерты Bruno Mars / Katseye, программа пребывания и брони отелей.',
    '3. США (B1/B2): запись на собеседование, заполнение DS-160, подготовка к интервью под концерты и туризм.',
    '4. Шенген / Европа: Франция, Германия, Чехия, Швеция, Италия — от 15 рабочих дней, полный пакет броней и страховки.',
    '5. Великобритания (Standard Visitor): 3–4 недели, переводы документов и запись в TLScontact.',
    '6. Австралия (Subclass 600): онлайн-подача без вклейки в паспорт, 2–4 недели.',
    '7. Таиланд (e-Visa / Visa on Arrival): оформление под концерты в Бангкоке и отдых на Пхукете/Паттайе.',
    '8. ОАЭ / Египет / Китай: ОАЭ — безвизовый въезд для граждан КР до 30 дней; Египет — виза под шоу Shakira у пирамид Гизы; Китай/Гонконг — визовая поддержка под концерты.',
  ],
  currentPricesAndTours: [
    'Однодневные туры из Бишкека: Ала-Арча (от 1 500 сом), Аламедин + источники (от 1 700 сом), Шамшы (от 2 100 сом), Бурана + Конорчек (от 2 200 сом), Кой-Таш конный (от 2 900 сом).',
    'Многодневные туры по Кыргызстану: Южный берег Иссык-Куля + Сказка (2 дня, от 6 500 сом), Сон-Куль в юртах (2 дня, от 7 900 сом), Джеты-Огуз + Алтын-Арашан (3 дня, от 11 900 сом), Сары-Челек (4 дня, от 15 500 сом), Арсланбоб и Ош (4 дня, от 14 900 сом).',
    'Зарубежные туры из Бишкека и горящие предложения: Турция (7 ночей, от 54 000 сом), ОАЭ Дубай (5 ночей, от 58 000 сом). Доступна рассрочка и бронирование с предоплатой от 30%.',
  ],
  transfersAndFlights: {
    flights:
      'Авиабилеты из Бишкека (FRU): Стамбул (~$245), Москва (~$195), Дубай (~$265), Алматы (~$85), Ош (~$42), а также стыковочные маршруты в Сеул, Токио, Бангкок, Лондон, Сидней и США.',
    transfers:
      'Трансферы по КР: Седан (1–3 чел), Минивэн (4–7 чел), Mercedes Sprinter (8–18 чел). Аэропорт Манас → Бишкек от 1 200 сом, Иссык-Куль от 5 500 сом, Каракол от 9 500 сом.',
  },
};
