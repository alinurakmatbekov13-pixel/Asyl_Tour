import type { Lang } from '../config/asylTourConfig';

export type RegionKey = 'near_bishkek' | 'issyk_kul' | 'highlands' | 'abroad' | 'events';
export type MonthKey = 'dec' | 'jan' | 'feb' | 'mar' | 'apr' | 'may' | 'jun' | 'jul' | 'aug';
export type DurationBucket = '1day' | '2-3days' | '4plus';
export type FormatKey = 'group' | 'private' | 'active' | 'resort';

export interface TourItem {
  id: string;
  region: RegionKey;
  months: MonthKey[];
  durationBucket: DurationBucket;
  formats: FormatKey[];
  daysUntil: number;
  priceSingle: number;
  priceGroup6: number;
  image?: string;
  accentTone: 'turquoise' | 'amber' | 'slate';
  title: Record<Lang, string>;
  durationLabel: Record<Lang, string>;
  regionLabel: Record<Lang, string>;
  description: Record<Lang, string>;
  included: Record<Lang, string>;
  primaryDates: Record<Lang, string[]>;
  extraDates: Record<Lang, string[]>;
}

export const TOURS_DATA: TourItem[] = [
  {
    id: 'tour-ala-archa',
    region: 'near_bishkek',
    months: ['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'],
    durationBucket: '1day',
    formats: ['group', 'private', 'active'],
    daysUntil: 2,
    priceSingle: 1500,
    priceGroup6: 1200,
    image: '/src/assets/images/reel_ala_archa_1796399070024.jpg',
    accentTone: 'turquoise',
    title: {
      ru: 'Ущелье Ала-Арча: ледники и водопад Ак-Сай',
      en: 'Ala-Archa Gorge: Glaciers & Ak-Sai Waterfall',
      es: 'Garganta de Ala-Archa: glaciares y cascada Ak-Sai',
      fr: 'Gorges d’Ala-Archa : glaciers et cascade Ak-Saï',
    },
    durationLabel: {
      ru: '1 день · 08:30–18:00',
      en: '1 day · 08:30–18:00',
      es: '1 día · 08:30–18:00',
      fr: '1 jour · 08:30–18:00',
    },
    regionLabel: {
      ru: 'Рядом с Бишкеком',
      en: 'Near Bishkek',
      es: 'Cerca de Bishkek',
      fr: 'Autour de Bichkek',
    },
    description: {
      ru: 'Классический выезд из Бишкека в Тянь-Шань: хвойный лес, река Ала-Арча, панорамы пиков и треккинг к водопаду Ак-Сай или прогулка по нижней тропе.',
      en: 'Classic day trip from Bishkek into the Tian Shan: alpine spruce forests, glacial river, peak panoramas, and optional hike to Ak-Sai waterfall.',
      es: 'Escapada clásica desde Bishkek: bosques de abetos, río glacial, vistas alpinas y caminata opcional a la cascada Ak-Sai.',
      fr: 'Échappée classique depuis Bichkek : forêt alpine, rivière glaciaire, panoramas et randonnée vers la cascade Ak-Saï.',
    },
    included: {
      ru: 'Трансфер Mercedes Sprinter, экосбор парка, гид, чай и сладости',
      en: 'Mercedes Sprinter transfer, park entry fee, guide, tea & snacks',
      es: 'Traslado Mercedes Sprinter, entrada al parque, guía, té y snacks',
      fr: 'Transfert Mercedes Sprinter, entrée du parc, guide, thé et goûter',
    },
    primaryDates: {
      ru: ['6 дек · Выезд от ул. Киевская, 114', '7 дек · Выезд от Цирка (08:30)', '13 дек · Сборная группа'],
      en: ['Dec 6 · Pickup Kievskaya 114', 'Dec 7 · Bishkek Circus (08:30)', 'Dec 13 · Small group'],
      es: ['6 dic · Salida Kievskaya 114', '7 dic · Circo de Bishkek (08:30)', '13 dic · Grupo'],
      fr: ['6 déc · Départ Kievskaïa 114', '7 déc · Cirque de Bichkek (08:30)', '13 déc · Groupe'],
    },
    extraDates: {
      ru: ['14 дек · Зимний треккинг', '20 дек · Семейный выезд', '27 дек · Новогодний пикник', 'Ежедневно индивидуально 4x4'],
      en: ['Dec 14 · Winter hike', 'Dec 20 · Family group', 'Dec 27 · Holiday picnic', 'Daily private 4x4 option'],
      es: ['14 dic · Ruta invernal', '20 dic · Salida familiar', '27 dic · Pícnic alpino', 'Diario privado 4x4'],
      fr: ['14 déc · Rando hivernale', '20 déc · Départ famille', '27 déc · Pique-nique alpin', 'Privé 4x4 tous les jours'],
    },
  },
  {
    id: 'tour-burana',
    region: 'near_bishkek',
    months: ['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'],
    durationBucket: '1day',
    formats: ['group', 'private', 'resort'],
    daysUntil: 3,
    priceSingle: 2200,
    priceGroup6: 1850,
    accentTone: 'amber',
    title: {
      ru: 'Башня Бурана и красные каньоны Конорчек',
      en: 'Burana Tower & Red Konorchek Canyons',
      es: 'Torre Burana y cañones rojos de Konorchek',
      fr: 'Tour Burana et canyons rouges de Konortchek',
    },
    durationLabel: {
      ru: '1 день · 08:00–19:00',
      en: '1 day · 08:00–19:00',
      es: '1 día · 08:00–19:00',
      fr: '1 jour · 08:00–19:00',
    },
    regionLabel: {
      ru: 'Чуйская долина и Боом',
      en: 'Chuy Valley & Boom',
      es: 'Valle de Chuy y Boom',
      fr: 'Vallée de Tchouï et Boom',
    },
    description: {
      ru: 'Великий Шёлковый путь XI века у башни Бурана и балбалов, а затем пеший переход по руслу сухого каньона в лабиринт красных скал Конорчека.',
      en: '11th-century Silk Road minaret and stone balbals at Burana, followed by a scenic slot-canyon hike into the red sandstone labyrinths of Konorchek.',
      es: 'Ruta de la Seda del siglo XI en la Torre Burana y caminata por los cañones de arenisca roja de Konorchek.',
      fr: 'Route de la Soie du XIe siècle à la tour Burana, suivie d’une marche dans les labyrinthes rouges de Konortchek.',
    },
    included: {
      ru: 'Транспорт, входные билеты на Бурану, гид-историк',
      en: 'Round-trip transport, Burana museum ticket, history guide',
      es: 'Transporte, entrada al complejo Burana y guía historiador',
      fr: 'Transport A/R, billets d’entrée Burana et guide historien',
    },
    primaryDates: {
      ru: ['7 дек · Выезд из центра Бишкека', '14 дек · Боом + Бурана', '21 дек · Группа выходного дня'],
      en: ['Dec 7 · Central Bishkek pickup', 'Dec 14 · Boom + Burana', 'Dec 21 · Weekend group'],
      es: ['7 dic · Centro de Bishkek', '14 dic · Boom + Burana', '21 dic · Grupo fin de semana'],
      fr: ['7 déc · Centre de Bichkek', '14 déc · Boom + Burana', '21 déc · Groupe week-end'],
    },
    extraDates: {
      ru: ['28 дек · Предновогодний выезд', '4 янв · Зимние каникулы', '11 янв · Фото-тур'],
      en: ['Dec 28 · Year-end tour', 'Jan 4 · Winter break', 'Jan 11 · Photo tour'],
      es: ['28 dic · Salida fin de año', '4 ene · Vacaciones de invierno', '11 ene · Tour fotográfico'],
      fr: ['28 déc · Sortie de fin d’année', '4 jan · Vacances d’hiver', '11 jan · Circuit photo'],
    },
  },
  {
    id: 'tour-koy-tash',
    region: 'near_bishkek',
    months: ['mar', 'apr', 'may', 'jun', 'jul', 'aug', 'dec'],
    durationBucket: '1day',
    formats: ['group', 'active', 'private'],
    daysUntil: 5,
    priceSingle: 2900,
    priceGroup6: 2500,
    image: '/src/assets/images/reel_horse_trekking_1796399070877.jpg',
    accentTone: 'amber',
    title: {
      ru: 'Кой-Таш: конная прогулка по хребту и пикник',
      en: 'Koy-Tash: Mountain Horseback Ride & Ridge Picnic',
      es: 'Koy-Tash: cabalgata por la cresta y pícnic',
      fr: 'Koï-Tach : randonnée à cheval sur les crêtes',
    },
    durationLabel: {
      ru: '1 день · 09:00–17:00',
      en: '1 day · 09:00–17:00',
      es: '1 día · 09:00–17:00',
      fr: '1 jour · 09:00–17:00',
    },
    regionLabel: {
      ru: 'Рядом с Бишкеком',
      en: 'Near Bishkek',
      es: 'Cerca de Bishkek',
      fr: 'Autour de Bichkek',
    },
    description: {
      ru: 'Спокойный конный маршрут в 35 минутах от Бишкека. Обученные лошади для новичков и опытных всадников, панорамная точка на всю долину и горячий обед.',
      en: 'Gentle horseback adventure 35 minutes from Bishkek. Calm horses suited for beginners, sweeping valley panoramas, and hot mountain lunch.',
      es: 'Ruta ecuestre a 35 min de Bishkek con caballos tranquilos para principiantes, vistas panorámicas y almuerzo caliente.',
      fr: 'Randonnée à cheval à 35 min de Bichkek. Chevaux calmes pour débutants, vues sur la vallée et déjeuner chaud.',
    },
    included: {
      ru: 'Трансфер, аренда лошади, инструктаж, шлем, гид-конюх',
      en: 'Transfer, horse rental, safety briefing, helmet, wrangler guide',
      es: 'Traslado, alquiler de caballo, casco, guía ecuestre',
      fr: 'Transfert, location de cheval, casque et accompagnateur',
    },
    primaryDates: {
      ru: ['9 дек · Утренний заезд', '13 дек · Субботняя группа', '20 дек · Конный уикенд'],
      en: ['Dec 9 · Morning ride', 'Dec 13 · Saturday group', 'Dec 20 · Horseback weekend'],
      es: ['9 dic · Mañana', '13 dic · Grupo sábado', '20 dic · Fin de semana ecuestre'],
      fr: ['9 déc · Matinée', '13 déc · Groupe samedi', '20 déc · Week-end équestre'],
    },
    extraDates: {
      ru: ['27 дек · Заезд на закат', '15 мар · Весеннее цветение', '12 апр · Майские маршруты'],
      en: ['Dec 27 · Sunset ride', 'Mar 15 · Spring meadow', 'Apr 12 · Blossom trail'],
      es: ['27 dic · Atardecer', '15 mar · Pradera primaveral', '12 abr · Ruta de flores'],
      fr: ['27 déc · Coucher de soleil', '15 mar · Printemps', '12 avr · Sentier fleuri'],
    },
  },
  {
    id: 'tour-alamedin',
    region: 'near_bishkek',
    months: ['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'],
    durationBucket: '1day',
    formats: ['group', 'active', 'resort'],
    daysUntil: 4,
    priceSingle: 1700,
    priceGroup6: 1400,
    accentTone: 'turquoise',
    title: {
      ru: 'Аламединское ущелье и горячие источники',
      en: 'Alamedin Gorge & Natural Hot Springs',
      es: 'Garganta de Alamedin y aguas termales',
      fr: 'Gorges d’Alamedin et sources chaudes',
    },
    durationLabel: {
      ru: '1 день · 08:30–18:30',
      en: '1 day · 08:30–18:30',
      es: '1 día · 08:30–18:30',
      fr: '1 jour · 08:30–18:30',
    },
    regionLabel: {
      ru: 'Рядом с Бишкеком',
      en: 'Near Bishkek',
      es: 'Cerca de Bishkek',
      fr: 'Autour de Bichkek',
    },
    description: {
      ru: 'Живописная прогулка по берёзовой роще к водопаду в Аламедине с завершением дня в тёплых минеральных бассейнах под открытым небом.',
      en: 'Scenic birch forest trek to Alamedin waterfall ending with a relaxing soak in open-air mineral thermal pools.',
      es: 'Caminata entre abedules hasta la cascada de Alamedin y baño relajante en piscinas termales al aire libre.',
      fr: 'Balade dans les bouleaux jusqu’à la cascade d’Alamedin et détente dans des bassins thermaux en plein air.',
    },
    included: {
      ru: 'Трансфер туда-обратно, сопровождение гида, чаепитие у реки',
      en: 'Round-trip transport, trekking guide, riverside hot tea',
      es: 'Transporte ida/vuelta, guía de montaña y té junto al río',
      fr: 'Transport A/R, guide de randonnée et thé au bord de la rivière',
    },
    primaryDates: {
      ru: ['8 дек · Трек + источники', '14 дек · Воскресная группа', '21 дек · Семейный темп'],
      en: ['Dec 8 · Hike + hot springs', 'Dec 14 · Sunday group', 'Dec 21 · Easy family pace'],
      es: ['8 dic · Ruta + termas', '14 dic · Grupo domingo', '21 dic · Ritmo familiar'],
      fr: ['8 déc · Rando + thermes', '14 déc · Groupe dimanche', '21 déc · Rythme famille'],
    },
    extraDates: {
      ru: ['28 дек · Выезд перед Новым годом', '3 янв · Зимнее купание', '10 янв · Сборная группа'],
      en: ['Dec 28 · Year-end soak', 'Jan 3 · Winter thermal trip', 'Jan 10 · Open group'],
      es: ['28 dic · Baño termal', '3 ene · Termas de invierno', '10 ene · Grupo abierto'],
      fr: ['28 déc · Bain thermal', '3 jan · Thermes d’hiver', '10 jan · Groupe ouvert'],
    },
  },
  {
    id: 'tour-shamshy',
    region: 'near_bishkek',
    months: ['apr', 'may', 'jun', 'jul', 'aug'],
    durationBucket: '1day',
    formats: ['group', 'active'],
    daysUntil: 12,
    priceSingle: 2100,
    priceGroup6: 1750,
    accentTone: 'turquoise',
    title: {
      ru: 'Ущелье Шамшы: тихие водопады и еловые леса',
      en: 'Shamshy Gorge: Hidden Waterfalls & Pine Forests',
      es: 'Garganta de Shamshy: cascadas y bosques de pinos',
      fr: 'Gorges de Chamchy : cascades et forêts de sapins',
    },
    durationLabel: {
      ru: '1 день · 08:00–19:30',
      en: '1 day · 08:00–19:30',
      es: '1 día · 08:00–19:30',
      fr: '1 jour · 08:00–19:30',
    },
    regionLabel: {
      ru: 'Токмок / Чуйская область',
      en: 'Tokmok / Chuy Region',
      es: 'Tokmok / Región de Chuy',
      fr: 'Tokmok / Région de Tchouï',
    },
    description: {
      ru: 'Уединённое ущелье вдали от толп туристов: мощный лесной массив, охотничий домик, кристальные ручьи и смотровая поляна на высоте 2400 м.',
      en: 'Quiet alpine gorge away from crowds: dense pine forest, historic wooden lodge, crystal streams, and 2,400 m panoramic meadow.',
      es: 'Garganta tranquila lejos de las multitudes: bosque frondoso, arroyos cristalinos y mirador a 2.400 m.',
      fr: 'Vallée préservée loin de la foule : forêts denses, ruisseaux cristallins et belvédère à 2 400 m.',
    },
    included: {
      ru: 'Проходимый трансфер из Бишкека, гид, походный перекус',
      en: '4WD-assisted transfer from Bishkek, guide, trail snacks',
      es: 'Traslado desde Bishkek, guía y aperitivo de montaña',
      fr: 'Transfert depuis Bichkek, guide et collation',
    },
    primaryDates: {
      ru: ['18 апр · Открытие весеннего сезона', '2 май · Праздничный выезд', '16 май · Сборная группа'],
      en: ['Apr 18 · Spring season opener', 'May 2 · Holiday group', 'May 16 · Weekend group'],
      es: ['18 abr · Apertura primavera', '2 may · Grupo festivo', '16 may · Grupo fin de semana'],
      fr: ['18 avr · Ouverture printemps', '2 mai · Départ férié', '16 mai · Groupe week-end'],
    },
    extraDates: {
      ru: ['6 июн · Летний трек', '20 июн · Выезд на водопад', '11 июл · Горная прохлада'],
      en: ['Jun 6 · Summer trek', 'Jun 20 · Waterfall route', 'Jul 11 · Alpine escape'],
      es: ['6 jun · Trek de verano', '20 jun · Ruta cascada', '11 jul · Frescor alpino'],
      fr: ['6 jun · Trek été', '20 jun · Route cascade', '11 jul · Fraîcheur alpine'],
    },
  },
  {
    id: 'tour-sonkul',
    region: 'highlands',
    months: ['jun', 'jul', 'aug'],
    durationBucket: '2-3days',
    formats: ['group', 'private', 'active'],
    daysUntil: 8,
    priceSingle: 7900,
    priceGroup6: 6900,
    image: '/src/assets/images/reel_sonkul_yurts_1796399069863.jpg',
    accentTone: 'amber',
    title: {
      ru: 'Озеро Сон-Куль: ночёвка в юртах на 3016 м',
      en: 'Son-Kul Lake: Yurt Camp Stay at 3,016 m',
      es: 'Lago Son-Kul: noche en yurtas a 3.016 m',
      fr: 'Lac Son-Koul : nuit en yourtes à 3 016 m',
    },
    durationLabel: {
      ru: '2 дня / 1 ночь',
      en: '2 days / 1 night',
      es: '2 días / 1 noche',
      fr: '2 jours / 1 nuit',
    },
    regionLabel: {
      ru: 'Высокогорье · Нарын',
      en: 'Highlands · Naryn',
      es: 'Alta montaña · Naryn',
      fr: 'Haute montagne · Naryn',
    },
    description: {
      ru: 'Сердце кочевого Кыргызстана: серпантин перевала Калмак-Ашуу, тёплый юрточный лагерь, ужин у печки, прогулка верхом и рассвет над зеркальным озером.',
      en: 'Heart of nomadic Kyrgyzstan: Kalmak-Ashuu pass, heated yurt camp, home-cooked dinner, optional horseback ride, and mirror-lake sunrise.',
      es: 'Corazón nómada de Kirguistán: paso Kalmak-Ashuu, yurtas con estufa, cena tradicional, caballos y amanecer en el lago.',
      fr: 'Cœur nomade du Kirghizistan : col Kalmak-Achou, yourtes chauffées, dîner traditionnel, balade à cheval et lever du soleil.',
    },
    included: {
      ru: 'Транспорт 4x4/Sprinter, ночь в юрте, ужин и завтрак, гид',
      en: '4x4/Sprinter transport, heated yurt stay, dinner & breakfast, guide',
      es: 'Transporte, noche en yurta calefactada, cena, desayuno y guía',
      fr: 'Transport, nuit en yourte chauffée, dîner, petit-déjeuner et guide',
    },
    primaryDates: {
      ru: ['13 июн · Первые юрты сезона', '20 июн · Уикенд-группа', '27 июн · Выезд из Бишкека'],
      en: ['Jun 13 · Early season yurts', 'Jun 20 · Weekend group', 'Jun 27 · Bishkek departure'],
      es: ['13 jun · Apertura de yurtas', '20 jun · Grupo fin de semana', '27 jun · Salida de Bishkek'],
      fr: ['13 jun · Ouverture des yourtes', '20 jun · Groupe week-end', '27 jun · Départ Bichkek'],
    },
    extraDates: {
      ru: ['4 июл · Звёздная ночь', '18 июл · Конный трек', '1 авг · Пик лета на Сон-Куле', '15 авг · Золотые пастбища'],
      en: ['Jul 4 · Stargazing weekend', 'Jul 18 · Horseback combo', 'Aug 1 · Peak summer', 'Aug 15 · Golden pastures'],
      es: ['4 jul · Noche de estrellas', '18 jul · Combo a caballo', '1 ago · Pleno verano', '15 ago · Praderas doradas'],
      fr: ['4 jul · Nuit étoilée', '18 jul · Option cheval', '1 aoû · Plein été', '15 aoû · Alpages dorés'],
    },
  },
  {
    id: 'tour-issyk-kul-south',
    region: 'issyk_kul',
    months: ['mar', 'apr', 'may', 'jun', 'jul', 'aug', 'dec'],
    durationBucket: '2-3days',
    formats: ['group', 'private', 'resort'],
    daysUntil: 6,
    priceSingle: 6500,
    priceGroup6: 5600,
    image: '/src/assets/images/reel_skazka_canyon_1796399071328.jpg',
    accentTone: 'turquoise',
    title: {
      ru: 'Южный берег Иссык-Куля и каньон Сказка',
      en: 'South Shore of Issyk-Kul & Skazka Canyon',
      es: 'Costa sur de Issyk-Kul y Cañón Skazka',
      fr: 'Rive sud de l’Issyk-Koul et Canyon Skazka',
    },
    durationLabel: {
      ru: '2 дня / 1 ночь',
      en: '2 days / 1 night',
      es: '2 días / 1 noche',
      fr: '2 jours / 1 nuit',
    },
    regionLabel: {
      ru: 'Иссык-Куль',
      en: 'Issyk-Kul',
      es: 'Issyk-Kul',
      fr: 'Issyk-Koul',
    },
    description: {
      ru: 'Самый фотогеничный маршрут страны: марсианские скалы каньона Сказка, ущелье Барскоон и водопады, охота с беркутом в Боконбаево и отдых на берегу.',
      en: 'Kyrgyzstan’s most photogenic coast: sculpted Skazka Canyon, Barskoon waterfalls, Bokonbaevo eagle-hunting showcase, and lakeside relaxation.',
      es: 'La costa más fotogénica: Cañón Skazka, cascadas de Barskoon, cetrería con águila en Bokonbaevo y descanso junto al lago.',
      fr: 'La côte la plus photogénique : Canyon Skazka, cascades de Barskoon, chasse à l’aigle à Bokonbaevo et plage sauvage.',
    },
    included: {
      ru: 'Трансфер, гостевой дом/юрты у озера, завтрак, гид, экосборы',
      en: 'Transport, lakeside guesthouse/yurt, breakfast, guide, entry fees',
      es: 'Transporte, alojamiento junto al lago, desayuno, guía y entradas',
      fr: 'Transport, hébergement au bord du lac, petit-déjeuner, guide et entrées',
    },
    primaryDates: {
      ru: ['12 дек · Зимний Иссык-Куль (без льда)', '20 дек · Каньон и термы', '18 апр · Цветение абрикосов'],
      en: ['Dec 12 · Ice-free winter lake', 'Dec 20 · Canyon & thermal springs', 'Apr 18 · Apricot blossom'],
      es: ['12 dic · Lago de invierno', '20 dic · Cañón y termas', '18 abr · Floración de albaricoques'],
      fr: ['12 déc · Lac d’hiver sans glace', '20 déc · Canyon & thermes', '18 avr · Floraison des abricotiers'],
    },
    extraDates: {
      ru: ['9 май · Майский уикенд', '23 май · Купальный старт', '13 июн · Каждые выходные'],
      en: ['May 9 · May weekend', 'May 23 · Early beach season', 'Jun 13 · Weekly departures'],
      es: ['9 may · Fin de semana', '23 may · Inicio temporada playa', '13 jun · Salidas semanales'],
      fr: ['9 mai · Week-end de mai', '23 mai · Début baignade', '13 jun · Départs hebdomadaires'],
    },
  },
  {
    id: 'tour-jeti-oguz',
    region: 'issyk_kul',
    months: ['may', 'jun', 'jul', 'aug'],
    durationBucket: '2-3days',
    formats: ['group', 'active', 'private'],
    daysUntil: 15,
    priceSingle: 11900,
    priceGroup6: 10400,
    image: '/src/assets/images/reel_jeti_oguz_1796399071063.jpg',
    accentTone: 'amber',
    title: {
      ru: 'Джеты-Огуз, Каракол и горячие источники Алтын-Арашан',
      en: 'Jeti-Oguz, Karakol & Altyn-Arashan Hot Springs',
      es: 'Jeti-Oguz, Karakol y termas de Altyn-Arashan',
      fr: 'Jeti-Oguz, Karakol et sources d’Altyn-Arashan',
    },
    durationLabel: {
      ru: '3 дня / 2 ночи',
      en: '3 days / 2 nights',
      es: '3 días / 2 noches',
      fr: '3 jours / 2 nuits',
    },
    regionLabel: {
      ru: 'Восточный Иссык-Куль',
      en: 'East Issyk-Kul',
      es: 'Este de Issyk-Kul',
      fr: 'Est d’Issyk-Koul',
    },
    description: {
      ru: 'Легендарные красные скалы «Семь Быков», долина Кок-Жайык, колоритный Каракол с ашлям-фу, заброска на УАЗ 4x4 в альпийскую долину Алтын-Арашан.',
      en: 'Iconic Seven Bulls red cliffs, Kok-Jaiyk meadow, Karakol’s culinary heritage, and a thrilling 4x4 ascent to Altyn-Arashan alpine hot springs.',
      es: 'Acantilados Siete Toros, valle Kok-Jaiyk, gastronomía de Karakol y ascenso 4x4 a las termas alpinas de Altyn-Arashan.',
      fr: 'Falaises des Sept Taureaux, vallée Kok-Jaïyk, gastronomie de Karakol et montée 4x4 vers les sources d’Altyn-Arashan.',
    },
    included: {
      ru: 'Трансфер, отель 3* в Караколе, горный приют, заброска 4x4, завтраки',
      en: 'Transport, 3* hotel in Karakol, mountain lodge, 4x4 ascent, breakfasts',
      es: 'Transporte, hotel 3* en Karakol, refugio alpino, 4x4 y desayunos',
      fr: 'Transport, hôtel 3* à Karakol, refuge alpin, 4x4 et petits-déjeuners',
    },
    primaryDates: {
      ru: ['15 май · Тройной уикенд', '5 июн · Июньский выезд', '26 июн · Сборная группа'],
      en: ['May 15 · 3-day spring trip', 'Jun 5 · June departure', 'Jun 26 · Small group'],
      es: ['15 may · Escapada 3 días', '5 jun · Salida de junio', '26 jun · Grupo reducido'],
      fr: ['15 mai · Séjour 3 jours', '5 jun · Départ juin', '26 jun · Petit groupe'],
    },
    extraDates: {
      ru: ['10 июл · Комбо с пиком Палатка', '24 июл · Летний Каракол', '14 авг · Бархатный сезон'],
      en: ['Jul 10 · Palatka Peak view', 'Jul 24 · Summer Karakol', 'Aug 14 · Velvet season'],
      es: ['10 jul · Vistas Pico Palatka', '24 jul · Verano en Karakol', '14 ago · Temporada ideal'],
      fr: ['10 jul · Vue Pic Palatka', '24 jul · Été à Karakol', '14 aoû · Belle saison'],
    },
  },
  {
    id: 'tour-sary-chelek',
    region: 'highlands',
    months: ['may', 'jun', 'jul', 'aug'],
    durationBucket: '4plus',
    formats: ['group', 'active', 'private'],
    daysUntil: 19,
    priceSingle: 15500,
    priceGroup6: 13800,
    accentTone: 'turquoise',
    title: {
      ru: 'Биосферный заповедник Сары-Челек (7 озёр)',
      en: 'Sary-Chelek Biosphere Reserve (7 Alpine Lakes)',
      es: 'Reserva de la Biosfera Sary-Chelek (7 lagos)',
      fr: 'Réserve de biosphère de Sary-Chelek (7 lacs)',
    },
    durationLabel: {
      ru: '4 дня / 3 ночи',
      en: '4 days / 3 nights',
      es: '4 días / 3 noches',
      fr: '4 jours / 3 nuits',
    },
    regionLabel: {
      ru: 'Джалал-Абад · Юг КР',
      en: 'Jalal-Abad · South KG',
      es: 'Jalal-Abad · Sur de KG',
      fr: 'Jalal-Abad · Sud KG',
    },
    description: {
      ru: 'Изумрудные горные озёра заповедника ЮНЕСКО, перевал Тоо-Ашуу, долина Суусамыр, прогулка на катере по Сары-Челеку и трек к малым озёрам.',
      en: 'UNESCO biosphere emerald lakes, Too-Ashuu pass, Suusamyr plateau, boat ride across Sary-Chelek, and scenic trails linking all 7 lakes.',
      es: 'Lagos esmeralda de la UNESCO, paso Too-Ashuu, meseta Suusamyr, paseo en barco y senderos entre los 7 lagos.',
      fr: 'Lacs émeraude classés UNESCO, col Too-Achou, plateau Suusamyr, bateau et sentiers reliant les 7 lacs.',
    },
    included: {
      ru: 'Комфортный транспорт, гостевые дома в Арките, 2-разовое питание, гид',
      en: 'Transport, Arkit village guesthouses, half-board meals, park guide',
      es: 'Transporte, casas locales en Arkit, media pensión y guía',
      fr: 'Transport, maisons d’hôtes à Arkit, demi-pension et guide',
    },
    primaryDates: {
      ru: ['21 май · Весенняя экспедиция', '11 июн · Группа из Бишкека', '9 июл · Летний заезд'],
      en: ['May 21 · Spring expedition', 'Jun 11 · Bishkek departure', 'Jul 9 · Summer tour'],
      es: ['21 may · Expedición primavera', '11 jun · Salida de Bishkek', '9 jul · Tour de verano'],
      fr: ['21 mai · Expédition printemps', '11 jun · Départ Bichkek', '9 jul · Circuit été'],
    },
    extraDates: {
      ru: ['23 июл · Сборная группа', '6 авг · Августовский выезд', '20 авг · Завершение лета'],
      en: ['Jul 23 · Small group', 'Aug 6 · August departure', 'Aug 20 · Late summer'],
      es: ['23 jul · Grupo reducido', '6 ago · Salida agosto', '20 ago · Fin de verano'],
      fr: ['23 jul · Petit groupe', '6 aoû · Départ août', '20 aoû · Fin d’été'],
    },
  },
  {
    id: 'tour-arslanbob',
    region: 'highlands',
    months: ['apr', 'may', 'jun', 'jul', 'aug'],
    durationBucket: '4plus',
    formats: ['group', 'active', 'private'],
    daysUntil: 24,
    priceSingle: 14900,
    priceGroup6: 13200,
    accentTone: 'amber',
    title: {
      ru: 'Арсланбоб: реликтовые ореховые леса и древний Ош',
      en: 'Arslanbob Walnut Forests & Historic Osh',
      es: 'Bosques de nogales de Arslanbob y antigua Osh',
      fr: 'Forêts de noyers d’Arslanbob et Och historique',
    },
    durationLabel: {
      ru: '4 дня / 3 ночи',
      en: '4 days / 3 nights',
      es: '4 días / 3 noches',
      fr: '4 jours / 3 nuits',
    },
    regionLabel: {
      ru: 'Южный Кыргызстан',
      en: 'Southern Kyrgyzstan',
      es: 'Sur de Kirguistán',
      fr: 'Sud du Kirghizistan',
    },
    description: {
      ru: 'Крупнейший на планете реликтовый ореховый лес, большой и малый водопады Арсланбоба, священная гора Сулайман-Тоо и восточный базар в Оше.',
      en: 'World’s largest natural walnut forest, Big & Small Arslanbob waterfalls, UNESCO Sulaiman-Too mountain, and Osh’s vibrant Silk Road bazaar.',
      es: 'El mayor bosque natural de nogales del mundo, cascadas de Arslanbob, montaña Sulaiman-Too y bazar de Osh.',
      fr: 'Plus grande forêt naturelle de noyers au monde, cascades d’Arslanbob, mont Soulaïman-Too et bazar d’Och.',
    },
    included: {
      ru: 'Трансфер или комбо с авиаперелётом, проживание, завтраки, гид',
      en: 'Ground transport (or flight add-on), homestays/hotel, breakfasts, guide',
      es: 'Transporte (u opción vuelo), alojamiento, desayunos y guía',
      fr: 'Transport (ou option vol), hébergement, petits-déjeuners et guide',
    },
    primaryDates: {
      ru: ['24 апр · Весна на юге КР', '28 май · Группа 4 дня', '18 июн · Комбо с Ошем'],
      en: ['Apr 24 · South KG spring', 'May 28 · 4-day group', 'Jun 18 · Osh combo'],
      es: ['24 abr · Primavera en el sur', '28 may · Grupo 4 días', '18 jun · Combo con Osh'],
      fr: ['24 avr · Printemps dans le Sud', '28 mai · Groupe 4 jours', '18 jun · Combiné Och'],
    },
    extraDates: {
      ru: ['16 июл · Летний лес', '13 авг · Сезон урожая', 'Возможен возврат авиарейсом Ош–Бишкек'],
      en: ['Jul 16 · Summer shade', 'Aug 13 · Harvest season', 'Optional Osh–Bishkek return flight'],
      es: ['16 jul · Bosque en verano', '13 ago · Cosecha', 'Opción vuelo Osh–Bishkek'],
      fr: ['16 jul · Fraîcheur d’été', '13 aoû · Saison des récoltes', 'Option vol retour Och–Bichkek'],
    },
  },
  {
    id: 'tour-abroad-turkey',
    region: 'abroad',
    months: ['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'],
    durationBucket: '4plus',
    formats: ['resort', 'group', 'private'],
    daysUntil: 10,
    priceSingle: 54000,
    priceGroup6: 49500,
    accentTone: 'turquoise',
    title: {
      ru: 'Турция из Бишкека: Стамбул, Каппадокия и Анталья',
      en: 'Turkey from Bishkek: Istanbul, Cappadocia & Antalya',
      es: 'Turquía desde Bishkek: Estambul, Capadocia y Antalya',
      fr: 'Turquie depuis Bichkek : Istanbul, Cappadoce & Antalya',
    },
    durationLabel: {
      ru: '7 ночей · Прямой вылет FRU',
      en: '7 nights · Direct from FRU',
      es: '7 noches · Vuelo directo FRU',
      fr: '7 nuits · Vol direct FRU',
    },
    regionLabel: {
      ru: 'За рубеж · Турция',
      en: 'Abroad · Turkey',
      es: 'Extranjero · Turquía',
      fr: 'Étranger · Turquie',
    },
    description: {
      ru: 'Готовый пакетный тур без хлопот: прямой перелёт из аэропорта Манас с багажом, отель 4–5* (All Inclusive на море или BB в Стамбуле), трансфер и страховка.',
      en: 'Hassle-free holiday package: direct flight from Manas Airport with luggage, curated 4–5* hotel (All-Inclusive or B&B Istanbul), transfers, and insurance.',
      es: 'Paquete completo: vuelo directo desde Manas con equipaje, hotel 4–5*, traslados aeropuerto-hotel y seguro médico.',
      fr: 'Séjour tout compris : vol direct depuis Manas avec bagage, hôtel 4–5*, transferts et assurance voyage.',
    },
    included: {
      ru: 'Авиаперелёт FRU–IST/AYT, отель, трансфер, медицинская страховка',
      en: 'Round-trip flight FRU–IST/AYT, hotel, airport transfers, medical insurance',
      es: 'Vuelo A/R FRU–IST/AYT, hotel, traslados y seguro de viaje',
      fr: 'Vol A/R FRU–IST/AYT, hôtel, transferts et assurance médicale',
    },
    primaryDates: {
      ru: ['14 дек · Новогодний Стамбул', '15 янв · Зимняя Каппадокия', '2 май · Пляжи Антальи All Inclusive'],
      en: ['Dec 14 · Winter Istanbul', 'Jan 15 · Cappadocia balloons', 'May 2 · Antalya All-Inclusive'],
      es: ['14 dic · Estambul en invierno', '15 ene · Capadocia', '2 may · Playas de Antalya'],
      fr: ['14 déc · Istanbul d’hiver', '15 jan · Cappadoce', '2 mai · Plages d’Antalya'],
    },
    extraDates: {
      ru: ['Вылеты из Бишкека 3 раза в неделю', 'Рассрочка без переплат', 'Также подбираем Дубай (ОАЭ) и Египет'],
      en: ['3 departures weekly from Bishkek', 'Flexible installment plans', 'Dubai (UAE) & Egypt also available'],
      es: ['Salidas 3 veces por semana', 'Planes en cuotas', 'También disponible Dubái (EAU) y Egipto'],
      fr: ['3 départs par semaine', 'Paiement échelonné', 'Dubaï (EAU) et Égypte également disponibles'],
    },
  },
  {
    id: 'tour-ethno-festival',
    region: 'events',
    months: ['may', 'jun', 'jul', 'aug'],
    durationBucket: '2-3days',
    formats: ['group', 'resort'],
    daysUntil: 14,
    priceSingle: 5900,
    priceGroup6: 5100,
    image: '/src/assets/images/kyrgyzstan_hero_panorama_1796399069602.jpg',
    accentTone: 'amber',
    title: {
      ru: 'Этно-фестиваль кочевников и Open-Air на Иссык-Куле',
      en: 'Nomad Ethno-Festival & Issyk-Kul Open-Air Concert',
      es: 'Festival Nómada y concierto Open-Air en Issyk-Kul',
      fr: 'Festival nomade & concert Open-Air à l’Issyk-Koul',
    },
    durationLabel: {
      ru: '2 дня / 1 ночь · Событие',
      en: '2 days / 1 night · Event',
      es: '2 días / 1 noche · Evento',
      fr: '2 jours / 1 nuit · Événement',
    },
    regionLabel: {
      ru: 'События и концерты · Иссык-Куль',
      en: 'Events & Concerts · Issyk-Kul',
      es: 'Eventos y conciertos · Issyk-Kul',
      fr: 'Événements & concerts · Issyk-Koul',
    },
    description: {
      ru: 'Специальный событийный выезд «Асыл Тур»: конные игры кок-бору, шоу ремесленников, гала-концерт под открытым небом на берегу Иссык-Куля и комфортный трансфер.',
      en: 'Special Asyl Tour event trip: traditional kok-boru horse games, artisan fair, sunset open-air concert by Issyk-Kul, and round-trip Sprinter transfer.',
      es: 'Viaje especial a evento: juegos ecuestres kok-boru, feria artesanal, concierto al aire libre junto al Issyk-Kul y traslado.',
      fr: 'Départ spécial événement : jeux équestres kok-borou, village d’artisans, concert en plein air sur l’Issyk-Koul et transfert.',
    },
    included: {
      ru: 'Билет в фан-зону, трансфер Бишкек–Чолпон-Ата–Бишкек, 1 ночь в пансионате',
      en: 'Event entry pass, Bishkek–Cholpon-Ata round-trip transfer, 1-night resort stay',
      es: 'Entrada al evento, traslado ida/vuelta desde Bishkek y 1 noche de alojamiento',
      fr: 'Pass événement, transfert A/R depuis Bichkek et 1 nuit en résidence',
    },
    primaryDates: {
      ru: ['30 май · Весенний этно-фестиваль', '27 июн · Летний Open-Air на пляже', '25 июл · Гала-фестиваль у Рух-Ордо'],
      en: ['May 30 · Spring Ethno-Festival', 'Jun 27 · Lakeside Summer Open-Air', 'Jul 25 · Rukh Ordo Gala Concert'],
      es: ['30 may · Festival de primavera', '27 jun · Open-Air en la playa', '25 jul · Concierto Gala Rukh Ordo'],
      fr: ['30 mai · Festival de printemps', '27 jun · Open-Air sur la plage', '25 jul · Gala Roukh Ordo'],
    },
    extraDates: {
      ru: ['15 авг · Музыкальный уикенд на берегу', 'Корпоративные и студенческие группы от 10 чел.'],
      en: ['Aug 15 · Music weekend by the lake', 'Group & corporate blocks for 10+ guests'],
      es: ['15 ago · Fin de semana musical', 'Grupos corporativos desde 10 personas'],
      fr: ['15 aoû · Week-end musical', 'Groupes et entreprises dès 10 personnes'],
    },
  },
];

export interface SpecialProjectItem {
  id: string;
  tourId?: string;
  tag: Record<Lang, string>;
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  priceLabel: Record<Lang, string>;
  duration: Record<Lang, string>;
  image: string;
}

export const SPECIAL_PROJECTS: SpecialProjectItem[] = [
  {
    id: 'spec-sonkul',
    tourId: 'tour-sonkul',
    tag: {
      ru: 'Хит сезона',
      en: 'Season Favorite',
      es: 'Favorito de temporada',
      fr: 'Coup de cœur',
    },
    title: {
      ru: 'Кочевая экспедиция на Сон-Куль',
      en: 'Nomadic Son-Kul Lake Expedition',
      es: 'Expedición nómada al lago Son-Kul',
      fr: 'Expédition nomade au lac Son-Koul',
    },
    subtitle: {
      ru: 'Юрты на высоте 3016 м, горные кони, домашняя кухня и небо без засветки.',
      en: 'Heated yurts at 3,016 m, mountain horses, home cuisine, and pristine stargazing skies.',
      es: 'Yurtas a 3.016 m, caballos de montaña, gastronomía local y cielos estrellados.',
      fr: 'Yourtes à 3 016 m, chevaux de montagne, cuisine maison et ciel étoilé pur.',
    },
    priceLabel: { ru: 'от 7 900 сом', en: 'from 7,900 KGS', es: 'desde 7.900 KGS', fr: 'dès 7 900 KGS' },
    duration: { ru: '2–3 дня', en: '2–3 days', es: '2–3 días', fr: '2–3 jours' },
    image: '/src/assets/images/reel_sonkul_yurts_1796399069863.jpg',
  },
  {
    id: 'spec-issyk-ring',
    tourId: 'tour-issyk-kul-south',
    tag: {
      ru: 'Вокруг озера',
      en: 'Full Loop',
      es: 'Vuelta completa',
      fr: 'Tour complet',
    },
    title: {
      ru: 'Джип-тур вокруг всего Иссык-Куля',
      en: '4x4 Jeep Circuit Around Issyk-Kul',
      es: 'Ruta 4x4 alrededor de todo Issyk-Kul',
      fr: 'Circuit 4x4 autour de l’Issyk-Koul',
    },
    subtitle: {
      ru: 'Северный и южный берега за 4 дня: Чолпон-Ата, Семёновка, Каракол, Джеты-Огуз и каньон Сказка.',
      en: 'North & South shores in 4 days: Cholpon-Ata, Semenovka, Karakol, Jeti-Oguz, and Skazka Canyon.',
      es: 'Costas norte y sur en 4 días: Cholpon-Ata, Karakol, Jeti-Oguz y Cañón Skazka.',
      fr: 'Rives nord et sud en 4 jours : Tcholpon-Ata, Karakol, Jeti-Oguz et Canyon Skazka.',
    },
    priceLabel: { ru: 'от 18 500 сом', en: 'from 18,500 KGS', es: 'desde 18.500 KGS', fr: 'dès 18 500 KGS' },
    duration: { ru: '4 дня / 3 ночи', en: '4 days / 3 nights', es: '4 días / 3 noches', fr: '4 jours / 3 nuits' },
    image: '/src/assets/images/kyrgyzstan_hero_panorama_1796399069602.jpg',
  },
  {
    id: 'spec-tianshan-trek',
    tourId: 'tour-jeti-oguz',
    tag: {
      ru: 'Активный треккинг',
      en: 'Alpine Trekking',
      es: 'Trekking alpino',
      fr: 'Trek alpin',
    },
    title: {
      ru: 'Треккинг в Тянь-Шане: Ала-Куль и Алтын-Арашан',
      en: 'Tian Shan Trek: Ala-Kul Lake & Altyn-Arashan',
      es: 'Trekking en Tian Shan: lago Ala-Kul y Altyn-Arashan',
      fr: 'Trek dans le Tian Shan : lac Ala-Koul & Altyn-Arashan',
    },
    subtitle: {
      ru: 'Бирюзовое озеро на 3532 м, перевал и горячие радоновые ванны после спуска с гор.',
      en: 'Turquoise glacial lake at 3,532 m, alpine pass, and mineral hot springs after the descent.',
      es: 'Lago turquesa a 3.532 m, paso de montaña y baños termales tras el descenso.',
      fr: 'Lac glaciaire turquoise à 3 532 m, col alpin et bains thermaux après la descente.',
    },
    priceLabel: { ru: 'от 16 900 сом', en: 'from 16,900 KGS', es: 'desde 16.900 KGS', fr: 'dès 16 900 KGS' },
    duration: { ru: '4 дня / 3 ночи', en: '4 days / 3 nights', es: '4 días / 3 noches', fr: '4 jours / 3 nuits' },
    image: '/src/assets/images/reel_jeti_oguz_1796399071063.jpg',
  },
  {
    id: 'spec-sary-arslan',
    tourId: 'tour-sary-chelek',
    tag: {
      ru: 'Заповедный юг',
      en: 'Southern Gem',
      es: 'Joya del sur',
      fr: 'Joyau du Sud',
    },
    title: {
      ru: 'Гранд-маршрут Сары-Челек и Арсланбоб',
      en: 'Grand South: Sary-Chelek & Arslanbob',
      es: 'Gran Sur: Sary-Chelek y Arslanbob',
      fr: 'Grand Sud : Sary-Chelek & Arslanbob',
    },
    subtitle: {
      ru: 'Семь высокогорных озёр ЮНЕСКО и древнейшие ореховые леса в одной программе.',
      en: 'Seven UNESCO alpine lakes paired with the world’s largest natural walnut forests.',
      es: 'Siete lagos alpinos de la UNESCO y los bosques de nogales más antiguos del planeta.',
      fr: 'Sept lacs alpins UNESCO et les plus anciennes forêts de noyers au monde.',
    },
    priceLabel: { ru: 'от 21 500 сом', en: 'from 21,500 KGS', es: 'desde 21.500 KGS', fr: 'dès 21 500 KGS' },
    duration: { ru: '5 дней / 4 ночи', en: '5 days / 4 nights', es: '5 días / 4 noches', fr: '5 jours / 4 nuits' },
    image: '/src/assets/images/reel_horse_trekking_1796399070877.jpg',
  },
  {
    id: 'spec-turkey',
    tourId: 'tour-abroad-turkey',
    tag: {
      ru: 'За рубеж · Прямой рейс',
      en: 'Abroad · Direct Flight',
      es: 'Extranjero · Vuelo directo',
      fr: 'Étranger · Vol direct',
    },
    title: {
      ru: 'Турция: Стамбул, Анталья и Бодрум',
      en: 'Turkey Escapes: Istanbul, Antalya & Bodrum',
      es: 'Escapadas a Turquía: Estambul, Antalya y Bodrum',
      fr: 'Turquie : Istanbul, Antalya & Bodrum',
    },
    subtitle: {
      ru: 'Удобные вылеты из Бишкека, проверенные отели 5* и сопровождение на русском языке.',
      en: 'Convenient FRU departures, handpicked 5* resorts, and 24/7 concierge support.',
      es: 'Salidas cómodas desde Bishkek, hoteles 5* seleccionados y soporte continuo.',
      fr: 'Départs directs depuis Bichkek, hôtels 5* sélectionnés et assistance 24/7.',
    },
    priceLabel: { ru: 'от 54 000 сом', en: 'from 54,000 KGS', es: 'desde 54.000 KGS', fr: 'dès 54 000 KGS' },
    duration: { ru: '7 ночей', en: '7 nights', es: '7 noches', fr: '7 nuits' },
    image: '/src/assets/images/reel_skazka_canyon_1796399071328.jpg',
  },
  {
    id: 'spec-uae',
    tag: {
      ru: 'За рубеж · Виза не нужна',
      en: 'Abroad · Visa-Free',
      es: 'Extranjero · Sin visa',
      fr: 'Étranger · Sans visa',
    },
    title: {
      ru: 'ОАЭ: Дубай и Абу-Даби из Бишкека',
      en: 'UAE: Dubai & Abu Dhabi from Bishkek',
      es: 'EAU: Dubái y Abu Dabi desde Bishkek',
      fr: 'Émirats : Dubaï & Abou Dabi depuis Bichkek',
    },
    subtitle: {
      ru: 'Пляжные отели Джумейры и Марины, пустынное сафари, Бурдж-Халифа и прямой перелёт.',
      en: 'Jumeirah & Marina beachfront stays, desert safari, Burj Khalifa tickets, and direct flights.',
      es: 'Hoteles en Jumeirah y Marina, safari por el desierto y vuelos directos desde Bishkek.',
      fr: 'Hôtels à Jumeirah et Marina, safari désert, Burj Khalifa et vols directs.',
    },
    priceLabel: { ru: 'от 58 000 сом', en: 'from 58,000 KGS', es: 'desde 58.000 KGS', fr: 'dès 58 000 KGS' },
    duration: { ru: '5 ночей', en: '5 nights', es: '5 noches', fr: '5 nuits' },
    image: '/src/assets/images/reel_ala_archa_1796399070024.jpg',
  },
];

export interface FlightRouteItem {
  id: string;
  code: string;
  city: Record<Lang, string>;
  country: Record<Lang, string>;
  duration: Record<Lang, string>;
  frequency: Record<Lang, string>;
  priceUsd: number;
  priceKgs: number;
}

export const FLIGHT_ROUTES: FlightRouteItem[] = [
  {
    id: 'flt-ist',
    code: 'FRU → IST',
    city: { ru: 'Стамбул', en: 'Istanbul', es: 'Estambul', fr: 'Istanbul' },
    country: { ru: 'Турция', en: 'Turkey', es: 'Turquía', fr: 'Turquie' },
    duration: { ru: '5 ч 30 мин', en: '5h 30m', es: '5h 30m', fr: '5h 30' },
    frequency: { ru: 'Ежедневно · Прямой', en: 'Daily · Direct', es: 'Diario · Directo', fr: 'Quotidien · Direct' },
    priceUsd: 245,
    priceKgs: 21400,
  },
  {
    id: 'flt-mow',
    code: 'FRU → SVO / DME',
    city: { ru: 'Москва', en: 'Moscow', es: 'Moscú', fr: 'Moscou' },
    country: { ru: 'Россия', en: 'Russia', es: 'Rusia', fr: 'Russie' },
    duration: { ru: '4 ч 35 мин', en: '4h 35m', es: '4h 35m', fr: '4h 35' },
    frequency: { ru: 'До 5 рейсов в день', en: 'Up to 5 flights/day', es: 'Hasta 5 vuelos/día', fr: 'Jusqu’à 5 vols/jour' },
    priceUsd: 195,
    priceKgs: 17000,
  },
  {
    id: 'flt-dxb',
    code: 'FRU → DXB / SHJ',
    city: { ru: 'Дубай', en: 'Dubai', es: 'Dubái', fr: 'Dubaï' },
    country: { ru: 'ОАЭ', en: 'UAE', es: 'EAU', fr: 'EAU' },
    duration: { ru: '4 ч 15 мин', en: '4h 15m', es: '4h 15m', fr: '4h 15' },
    frequency: { ru: '4 раза в неделю', en: '4x weekly · Direct', es: '4 veces/sem · Directo', fr: '4x/sem · Direct' },
    priceUsd: 265,
    priceKgs: 23200,
  },
  {
    id: 'flt-ala',
    code: 'FRU → ALA',
    city: { ru: 'Алматы', en: 'Almaty', es: 'Almaty', fr: 'Almaty' },
    country: { ru: 'Казахстан', en: 'Kazakhstan', es: 'Kazajistán', fr: 'Kazakhstan' },
    duration: { ru: '50 мин', en: '50 min', es: '50 min', fr: '50 min' },
    frequency: { ru: 'Ежедневно', en: 'Daily · Direct', es: 'Diario · Directo', fr: 'Quotidien · Direct' },
    priceUsd: 85,
    priceKgs: 7450,
  },
  {
    id: 'flt-oss',
    code: 'FRU → OSS',
    city: { ru: 'Ош', en: 'Osh', es: 'Osh', fr: 'Och' },
    country: { ru: 'Кыргызстан', en: 'Kyrgyzstan', es: 'Kirguistán', fr: 'Kirghizistan' },
    duration: { ru: '45 мин', en: '45 min', es: '45 min', fr: '45 min' },
    frequency: { ru: '6–8 рейсов в день', en: '6–8 flights/day', es: '6–8 vuelos/día', fr: '6–8 vols/jour' },
    priceUsd: 42,
    priceKgs: 3680,
  },
];

export interface TransferRouteItem {
  id: string;
  label: Record<Lang, string>;
  distanceKm: number;
  durationText: Record<Lang, string>;
  pricesKgs: {
    sedan: number;
    minivan: number;
    sprinter: number;
  };
}

export const TRANSFER_ROUTES: TransferRouteItem[] = [
  {
    id: 'tr-manas-bishkek',
    label: {
      ru: 'Аэропорт Манас (FRU) → Бишкек (центр)',
      en: 'Manas Airport (FRU) → Bishkek City',
      es: 'Aeropuerto Manas (FRU) → Bishkek Centro',
      fr: 'Aéroport Manas (FRU) → Centre de Bichkek',
    },
    distanceKm: 32,
    durationText: { ru: '40 мин', en: '40 min', es: '40 min', fr: '40 min' },
    pricesKgs: { sedan: 1200, minivan: 2200, sprinter: 3800 },
  },
  {
    id: 'tr-bishkek-ala-archa',
    label: {
      ru: 'Бишкек → Нацпарк Ала-Арча (туда и обратно)',
      en: 'Bishkek → Ala-Archa Park (Round-trip)',
      es: 'Bishkek → Parque Ala-Archa (Ida y vuelta)',
      fr: 'Bichkek → Parc d’Ala-Archa (Aller-retour)',
    },
    distanceKm: 82,
    durationText: { ru: '1 ч в одну сторону', en: '1h each way', es: '1h por trayecto', fr: '1h par trajet' },
    pricesKgs: { sedan: 2800, minivan: 4200, sprinter: 6900 },
  },
  {
    id: 'tr-bishkek-cholpon',
    label: {
      ru: 'Бишкек / Манас → Иссык-Куль (Чолпон-Ата)',
      en: 'Bishkek / Manas → Issyk-Kul (Cholpon-Ata)',
      es: 'Bishkek / Manas → Issyk-Kul (Cholpon-Ata)',
      fr: 'Bichkek / Manas → Issyk-Koul (Tcholpon-Ata)',
    },
    distanceKm: 265,
    durationText: { ru: '3 ч 40 мин', en: '3h 40m', es: '3h 40m', fr: '3h 40' },
    pricesKgs: { sedan: 5500, minivan: 8200, sprinter: 12900 },
  },
  {
    id: 'tr-bishkek-karakol',
    label: {
      ru: 'Бишкек → Каракол / Джеты-Огуз',
      en: 'Bishkek → Karakol / Jeti-Oguz',
      es: 'Bishkek → Karakol / Jeti-Oguz',
      fr: 'Bichkek → Karakol / Jeti-Oguz',
    },
    distanceKm: 405,
    durationText: { ru: '5 ч 45 мин', en: '5h 45m', es: '5h 45m', fr: '5h 45' },
    pricesKgs: { sedan: 9500, minivan: 13500, sprinter: 18900 },
  },
  {
    id: 'tr-bishkek-sonkul',
    label: {
      ru: 'Бишкек → Озеро Сон-Куль (через Кочкор)',
      en: 'Bishkek → Son-Kul Lake (via Kochkor)',
      es: 'Bishkek → Lago Son-Kul (vía Kochkor)',
      fr: 'Bichkek → Lac Son-Koul (via Kotchkor)',
    },
    distanceKm: 345,
    durationText: { ru: '5 ч 30 мин', en: '5h 30m', es: '5h 30m', fr: '5h 30' },
    pricesKgs: { sedan: 11500, minivan: 14500, sprinter: 21500 },
  },
  {
    id: 'tr-almaty-bishkek',
    label: {
      ru: 'Алматы (граница Кордай) → Бишкек',
      en: 'Almaty / Korday Border → Bishkek',
      es: 'Almaty / Frontera Korday → Bishkek',
      fr: 'Almaty / Frontière Kordaï → Bichkek',
    },
    distanceKm: 240,
    durationText: { ru: '3 ч 30 мин', en: '3h 30m', es: '3h 30m', fr: '3h 30' },
    pricesKgs: { sedan: 7500, minivan: 10900, sprinter: 15800 },
  },
];

export type VehicleClassKey = 'sedan' | 'minivan' | 'sprinter';

export interface VehicleClassOption {
  key: VehicleClassKey;
  maxSeats: number;
  label: Record<Lang, string>;
  models: Record<Lang, string>;
}

export const VEHICLE_CLASSES: VehicleClassOption[] = [
  {
    key: 'sedan',
    maxSeats: 3,
    label: { ru: 'Седан Комфорт', en: 'Comfort Sedan', es: 'Sedán Confort', fr: 'Berline Confort' },
    models: {
      ru: 'Toyota Camry / Kia K5 (до 3 мест)',
      en: 'Toyota Camry / Kia K5 (up to 3 pax)',
      es: 'Toyota Camry / Kia K5 (hasta 3 pers.)',
      fr: 'Toyota Camry / Kia K5 (jusqu’à 3 pers.)',
    },
  },
  {
    key: 'minivan',
    maxSeats: 7,
    label: { ru: 'Минивэн 4x4', en: '4x4 Minivan', es: 'Minivan 4x4', fr: 'Minivan 4x4' },
    models: {
      ru: 'Honda Stepwgn / Hyundai Staria (4–7 мест)',
      en: 'Honda Stepwgn / Hyundai Staria (4–7 pax)',
      es: 'Honda Stepwgn / Hyundai Staria (4–7 pers.)',
      fr: 'Honda Stepwgn / Hyundai Staria (4–7 pers.)',
    },
  },
  {
    key: 'sprinter',
    maxSeats: 18,
    label: { ru: 'Mercedes Sprinter', en: 'Mercedes Sprinter', es: 'Mercedes Sprinter', fr: 'Mercedes Sprinter' },
    models: {
      ru: 'Туристический VIP-салон (8–18 мест)',
      en: 'Touring VIP Coach (8–18 pax)',
      es: 'Minibús turístico VIP (8–18 pers.)',
      fr: 'Minibus touristique VIP (8–18 pers.)',
    },
  },
];
