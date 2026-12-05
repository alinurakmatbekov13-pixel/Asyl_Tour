import type { Lang } from '../config/asylTourConfig';

export interface TranslationBundle {
  langLabel: string;
  nav: {
    concerts: string;
    visas: string;
    domestic: string;
    reels: string;
    flightsTransfers: string;
    contacts: string;
    pickTour: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaConcerts: string;
    ctaCatalog: string;
    ctaAi: string;
    departuresTitle: string;
    departuresSubtitle: string;
    countdownPrefix: string;
    countdownDays: string;
    fromPrice: string;
  };
  trust: {
    items: { label: string; value: string }[];
  };
  concerts: {
    eyebrow: string;
    title: string;
    subtitle: string;
    topShowcaseTitle: string;
    topShowcaseSubtitle: string;
    counterPrefix: string;
    updatedLabel: string;
    regions: {
      all: string;
      local: string;
      asia: string;
      europe: string;
      americas_oceania: string;
    };
    months: {
      all: string;
      '2026-12': string;
      '2027-01': string;
      '2027-02': string;
      '2027-03': string;
      '2027-04': string;
      '2027-05': string;
      '2027-06': string;
      '2027-07': string;
    };
    packageFrom: string;
    scheduleTitle: string;
    moreDatesPrefix: string;
    hideDates: string;
    wantConcert: string;
    visaHintLabel: string;
    searchPlaceholder: string;
    searchClear: string;
    emptyTitle: string;
    emptyText: string;
    resetFilters: string;
    howItWorksTitle: string;
    howItWorksSubtitle: string;
    howSteps: { num: string; title: string; desc: string }[];
  };
  visas: {
    eyebrow: string;
    title: string;
    subtitle: string;
    processingLabel: string;
    forConcertsLabel: string;
    applyBtn: string;
  };
  search: {
    heading: string;
    destinationLabel: string;
    allDestinations: string;
    dateLabel: string;
    allMonths: string;
    durationLabel: string;
    allDurations: string;
    dur1Day: string;
    dur23Days: string;
    dur4Plus: string;
    formatLabel: string;
    allFormats: string;
    fmtGroup: string;
    fmtPrivate: string;
    fmtActive: string;
    fmtResort: string;
    touristsLabel: string;
    findBtn: string;
    resetBtn: string;
  };
  specials: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bookProject: string;
    prev: string;
    next: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    foundPrefix: string;
    foundPrograms: string;
    resetFilters: string;
    regions: {
      all: string;
      near_bishkek: string;
      issyk_kul: string;
      highlands: string;
      abroad: string;
      events: string;
    };
    months: {
      all: string;
      dec: string;
      jan: string;
      feb: string;
      mar: string;
      apr: string;
      may: string;
      jun: string;
      jul: string;
      aug: string;
    };
    priceSingle: string;
    priceGroup6: string;
    som: string;
    nearestDates: string;
    moreDatesPrefix: string;
    hideDates: string;
    wantTour: string;
    includedLabel: string;
    emptyTitle: string;
    emptyText: string;
  };
  reels: {
    eyebrow: string;
    title: string;
    subtitle: string;
    followBtn: string;
    watchVideo: string;
    openInstagram: string;
    viewsLabel: string;
    likesLabel: string;
    modalWatchNote: string;
    modalBookRoute: string;
    modalOpenIg: string;
    close: string;
    playing: string;
    paused: string;
  };
  flightsTransfers: {
    flightsEyebrow: string;
    flightsTitle: string;
    flightsSubtitle: string;
    fromBishkek: string;
    requestTicket: string;
    transferEyebrow: string;
    transferTitle: string;
    transferSubtitle: string;
    routeLabel: string;
    dateLabel: string;
    passengersLabel: string;
    vehicleLabel: string;
    distanceLabel: string;
    durationLabel: string;
    totalVehicleLabel: string;
    perPersonLabel: string;
    bookTransferBtn: string;
    seatsUnit: string;
  };
  wizard: {
    eyebrow: string;
    title: string;
    subtitle: string;
    stepOf: string;
    back: string;
    next: string;
    restart: string;
    submitSummary: string;
    steps: {
      whereTitle: string;
      whereOptions: { id: string; label: string; desc: string }[];
      formatTitle: string;
      formatOptions: { id: string; label: string; desc: string }[];
      durationTitle: string;
      durationOptions: { id: string; label: string }[];
      seasonLabel: string;
      travelersTitle: string;
      adultsLabel: string;
      childrenLabel: string;
      tierLabel: string;
      tierOptions: { id: string; label: string; desc: string }[];
      summaryTitle: string;
      summaryDirection: string;
      summaryFormat: string;
      summaryDuration: string;
      summaryTravelers: string;
      summaryTier: string;
      recommendedToursTitle: string;
    };
  };
  bookingModal: {
    title: string;
    subtitle: string;
    selectedSubject: string;
    cityDateLabel: string;
    needVisaLabel: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dateLabel: string;
    peopleLabel: string;
    commentLabel: string;
    commentPlaceholder: string;
    submitBtn: string;
    validationError: string;
    successTitle: string;
    successDesc: string;
    whatsappSendBtn: string;
    closeBtn: string;
  };
  aiChat: {
    floatingTitle: string;
    statusOnline: string;
    headerTitle: string;
    headerSubtitle: string;
    welcomeMsg: string;
    inputPlaceholder: string;
    sendBtn: string;
    thinking: string;
    geminiBadge: string;
    localBadge: string;
    quickChips: string[];
    bookFromChat: string;
    openWhatsapp: string;
  };
  footer: {
    about: string;
    navTitle: string;
    contactsTitle: string;
    hoursLabel: string;
    copyright: string;
    instagramBtn: string;
    whatsappBtn: string;
  };
}

export const TRANSLATIONS: Record<Lang, TranslationBundle> = {
  ru: {
    langLabel: 'Русский',
    nav: {
      concerts: 'Концерты',
      visas: 'Визы',
      domestic: 'Туры и КР',
      reels: 'Видео Reels',
      flightsTransfers: 'Авиа и трансфер',
      contacts: 'Контакты',
      pickTour: 'Подобрать тур',
    },
    hero: {
      eyebrow: 'Асыл Тур КейДжи · ТЦ Beren Gold, Бишкек',
      title: 'Ваши путешествия и концерты мировых звёзд — наша забота',
      subtitle:
        'Полная организация поездок из Бишкека: концертные пакеты на BTS, Stray Kids, Bruno Mars, The Pussycat Dolls и Shakira, оформление 8 видов виз, туры по Кыргызстану, авиабилеты и отели рядом с площадкой.',
      ctaConcerts: 'Афиша концертов',
      ctaCatalog: 'Туры по КР и миру',
      ctaAi: 'Спросить ИИ-консультанта',
      departuresTitle: 'Ближайшие концерты и выезды',
      departuresSubtitle: 'Билеты, перелёт из Бишкека, отель и виза под ключ',
      countdownPrefix: 'через',
      countdownDays: 'дн.',
      fromPrice: 'от',
    },
    trust: {
      items: [
        { label: 'Офис в центре Бишкека', value: 'ТЦ Beren Gold, 5 эт., 501' },
        { label: 'Мировая афиша', value: '24 тура · 2026–2027' },
        { label: 'Визовая поддержка', value: '8 направлений под ключ' },
        { label: 'Поддержка и рассрочка', value: 'WhatsApp 24/7' },
      ],
    },
    concerts: {
      eyebrow: 'Концертный туризм из Бишкека',
      title: 'Концерты мировых звёзд: летим вместе',
      subtitle:
        'Выберите артиста, город и дату — мы рассчитаем перелёт из Бишкека, отель рядом со стадионом, входной билет, визу и страховку.',
      topShowcaseTitle: 'Топ-6 ближайших концертов в афише',
      topShowcaseSubtitle: 'Нажмите на карточку, чтобы забронировать поездку или уточнить стоимость пакета',
      counterPrefix: 'Событий в афише:',
      updatedLabel: 'обновлено 04.12.2026',
      regions: {
        all: 'Все',
        local: 'Рядом с нами / Бишкек',
        asia: 'Азия',
        europe: 'Европа',
        americas_oceania: 'Америка и Австралия',
      },
      months: {
        all: 'Любой месяц',
        '2026-12': 'Декабрь 2026',
        '2027-01': 'Январь 2027',
        '2027-02': 'Февраль 2027',
        '2027-03': 'Март 2027',
        '2027-04': 'Апрель 2027',
        '2027-05': 'Май 2027',
        '2027-06': 'Июнь 2027',
        '2027-07': 'Июль 2027',
      },
      packageFrom: 'Турпакет от',
      scheduleTitle: 'Даты, города и площадки:',
      moreDatesPrefix: 'Ещё дат и городов:',
      hideDates: 'Свернуть список дат',
      wantConcert: 'Хочу на концерт',
      visaHintLabel: 'Виза:',
      searchPlaceholder: 'Поиск артиста, города или жанра (BTS, Taylor Swift, Дубай, Сеул...)',
      searchClear: 'Очистить',
      emptyTitle: 'Нет концертов по выбранным фильтрам',
      emptyText: 'Сбросьте регион, месяц или поиск, чтобы увидеть все 24 тура мировой афиши.',
      resetFilters: 'Сбросить фильтры',
      howItWorksTitle: 'Как это работает — От афиши до концерта за 4 шага',
      howItWorksSubtitle: 'Берём всю логистику на себя, чтобы вы просто наслаждались шоу',
      howSteps: [
        {
          num: '01',
          title: 'Выбираете артиста и город',
          desc: 'Отмечаете удобную дату в афише — в Бишкеке, Алматы, Азии, Европе, США или Австралии.',
        },
        {
          num: '02',
          title: 'Подбираем билеты и перелёт',
          desc: 'Находим оптимальные стыковки из аэропорта Манас (FRU) и проверенные категории билетов.',
        },
        {
          num: '03',
          title: 'Отель рядом с площадкой и виза',
          desc: 'Бронируем отель в пешей доступности от арены и оформляем нужную визу + страховку.',
        },
        {
          num: '04',
          title: 'Поддержка 24/7 на всём пути',
          desc: 'Выдаём памятку маршрута и остаёмся на связи в WhatsApp до вашего возвращения домой.',
        },
      ],
    },
    visas: {
      eyebrow: 'Визовый отдел ТЦ Beren Gold',
      title: 'Визовая поддержка по 8 направлениям',
      subtitle:
        'Готовим анкеты, переводы, маршруты, бронирования отелей и запись в визовые центры под концертные поездки и туризм.',
      processingLabel: 'Срок:',
      forConcertsLabel: 'Подходит для туров:',
      applyBtn: 'Оформить визу',
    },
    search: {
      heading: 'Быстрый подбор туров по Кыргызстану и миру',
      destinationLabel: 'Направление',
      allDestinations: 'Все направления (КР и мир)',
      dateLabel: 'Месяц поездки',
      allMonths: 'Любой месяц',
      durationLabel: 'Длительность',
      allDurations: 'Любая длительность',
      dur1Day: '1 день (из Бишкека)',
      dur23Days: '2–3 дня (уикенд)',
      dur4Plus: '4+ дней (экспедиции и море)',
      formatLabel: 'Формат',
      allFormats: 'Любой формат',
      fmtGroup: 'Сборная группа',
      fmtPrivate: 'Индивидуальный / Джип',
      fmtActive: 'Треккинг и кони',
      fmtResort: 'Пляж и экскурсии',
      touristsLabel: 'Туристов',
      findBtn: 'Показать туры',
      resetBtn: 'Сбросить',
    },
    specials: {
      eyebrow: 'Спецпроекты «Асыл Тур КейДжи»',
      title: 'Нет в поиске? Есть у нас',
      subtitle: 'Фирменные экспедиции по Кыргызстану и пакетные туры за рубеж без скрытых доплат.',
      bookProject: 'Запросить программу',
      prev: 'Назад',
      next: 'Вперёд',
    },
    catalog: {
      eyebrow: 'Туры по Кыргызстану и миру',
      title: 'Каталог туров, экскурсий и фестивалей',
      subtitle:
        'Живое расписание выездов из Бишкека. Выберите регион или месяц — для компаний от 6 человек действует спеццена.',
      foundPrefix: 'Найдено программ:',
      foundPrograms: 'программ',
      resetFilters: 'Сбросить фильтры',
      regions: {
        all: 'Все',
        near_bishkek: 'Рядом с Бишкеком',
        issyk_kul: 'Иссык-Куль',
        highlands: 'Высокогорье и юг КР',
        abroad: 'За рубеж',
        events: 'События и концерты',
      },
      months: {
        all: 'Все месяцы',
        dec: 'Декабрь',
        jan: 'Январь',
        feb: 'Февраль',
        mar: 'Март',
        apr: 'Апрель',
        may: 'Май',
        jun: 'Июнь',
        jul: 'Июль',
        aug: 'Август',
      },
      priceSingle: 'За 1 чел.',
      priceGroup6: 'От 6 чел.',
      som: 'сом',
      nearestDates: 'Ближайшие даты и выезды:',
      moreDatesPrefix: 'Ещё дат и маршрутов:',
      hideDates: 'Скрыть дополнительные даты',
      wantTour: 'Хочу в тур',
      includedLabel: 'Включено:',
      emptyTitle: 'По выбранным фильтрам туров не найдено',
      emptyText: 'Попробуйте сбросить фильтры или спросите нашего ИИ-консультанта.',
    },
    reels: {
      eyebrow: 'Instagram @asyl_tour_kg',
      title: 'Лучшие видео и обзоры из нашего Instagram',
      subtitle:
        'Вертикальные обзоры туров по Кыргызстану, концертных направлений и визовых советов. Нажмите на ролик для просмотра.',
      followBtn: 'Подписаться на @asyl_tour_kg',
      watchVideo: 'Смотреть видео',
      openInstagram: 'Instagram',
      viewsLabel: 'просм.',
      likesLabel: 'лайков',
      modalWatchNote: 'Видео-превью из ленты Instagram @asyl_tour_kg',
      modalBookRoute: 'Хочу такой же тур / билет',
      modalOpenIg: 'Смотреть оригинал в Instagram',
      close: 'Закрыть',
      playing: 'Воспроизведение',
      paused: 'Пауза',
    },
    flightsTransfers: {
      flightsEyebrow: 'Авиакасса в ТЦ Beren Gold',
      flightsTitle: 'Авиабилеты из Бишкека (FRU)',
      flightsSubtitle:
        'Прямые и стыковочные тарифы под туры, концерты и деловые поездки с багажом и поддержкой 24/7.',
      fromBishkek: 'из Бишкека',
      requestTicket: 'Запросить билет',
      transferEyebrow: 'Собственный автопарк по КР',
      transferTitle: 'Калькулятор трансферов из Бишкека и Манаса',
      transferSubtitle:
        'Точный расчёт поездки на седане, минивэне или Mercedes Sprinter по маршрутам Кыргызстана и до границы с Алматы.',
      routeLabel: 'Маршрут трансфера',
      dateLabel: 'Дата поездки',
      passengersLabel: 'Пассажиров',
      vehicleLabel: 'Класс автомобиля',
      distanceLabel: 'Расстояние',
      durationLabel: 'В пути',
      totalVehicleLabel: 'Стоимость за машину',
      perPersonLabel: 'На 1 пассажира',
      bookTransferBtn: 'Забронировать трансфер',
      seatsUnit: 'мест',
    },
    wizard: {
      eyebrow: 'Интерактивный подбор',
      title: 'Подбор тура за 2 минуты',
      subtitle: 'Ответьте на 4 вопроса и получите персональную подборку с расчётом.',
      stepOf: 'Шаг',
      back: 'Назад',
      next: 'Далее',
      restart: 'Заново',
      submitSummary: 'Отправить подборку менеджеру',
      steps: {
        whereTitle: 'Куда хотите отправиться?',
        whereOptions: [
          { id: 'near_bishkek', label: 'Горы рядом с Бишкеком', desc: 'Однодневные выезды: Ала-Арча, Бурана, Кой-Таш' },
          { id: 'issyk_kul', label: 'Иссык-Куль', desc: 'Пляжи, каньон Сказка, Каракол и термоисточники' },
          { id: 'highlands', label: 'Сон-Куль и юг КР', desc: 'Юрты на 3016 м, Сары-Челек, Арсланбоб' },
          { id: 'abroad', label: 'За рубеж или на концерт', desc: 'Турция, Дубай, Азия, Европа и концерты звёзд' },
        ],
        formatTitle: 'Какой формат поездки вам ближе?',
        formatOptions: [
          { id: 'group', label: 'Сборная группа', desc: 'Выгодная цена и готовое расписание' },
          { id: 'private', label: 'Индивидуально / 4x4', desc: 'Свой темп, отдельный гид и машина' },
          { id: 'active', label: 'Треккинг и кони', desc: 'Горные перевалы, водопады и конные тропы' },
          { id: 'family', label: 'Семья и концерты', desc: 'Комфортные отели рядом с морем или стадионом' },
        ],
        durationTitle: 'Сколько дней планируете и в какой месяц?',
        durationOptions: [
          { id: '1day', label: '1 день (утром выезд, вечером в Бишкеке)' },
          { id: '2-3days', label: '2–3 дня (уикенд или концерт)' },
          { id: '4-7days', label: '4–7 дней (большое путешествие)' },
          { id: '7plus', label: '7+ дней (экспедиция, море или тур)' },
        ],
        seasonLabel: 'Предпочтительный месяц',
        travelersTitle: 'Состав группы и уровень комфорта',
        adultsLabel: 'Взрослых',
        childrenLabel: 'Детей',
        tierLabel: 'Уровень размещения',
        tierOptions: [
          { id: 'standard', label: 'Стандарт', desc: 'Гостевые дома, юрты, Sprinter' },
          { id: 'comfort', label: 'Комфорт', desc: 'Отели 3–4*, юрты с удобствами, минивэн' },
          { id: 'vip', label: 'Премиум VIP', desc: 'Отели 5*, 4x4, VIP-билеты на концерт' },
        ],
        summaryTitle: 'Ваша заявка сформирована',
        summaryDirection: 'Направление',
        summaryFormat: 'Формат',
        summaryDuration: 'Длительность и сезон',
        summaryTravelers: 'Состав',
        summaryTier: 'Уровень',
        recommendedToursTitle: 'Рекомендуемые программы:',
      },
    },
    bookingModal: {
      title: 'Заявка в «Асыл Тур КейДжи»',
      subtitle: 'Менеджер в ТЦ Beren Gold свяжется с вами в WhatsApp за 10 минут и отправит расчёт.',
      selectedSubject: 'Выбранное событие / программа',
      cityDateLabel: 'Выберите город и дату концерта',
      needVisaLabel: 'Нужна виза и страховка под эту поездку',
      nameLabel: 'Ваше имя',
      namePlaceholder: 'Например: Айгерим или Тимур',
      phoneLabel: 'Телефон / WhatsApp',
      phonePlaceholder: '+996 555 000 000',
      dateLabel: 'Желаемая дата',
      peopleLabel: 'Количество человек',
      commentLabel: 'Пожелания (сектор, класс отеля, перелёт)',
      commentPlaceholder: 'Например: фан-зона, отель 4* рядом со стадионом, рассрочка...',
      submitBtn: 'Отправить заявку',
      validationError: 'Пожалуйста, укажите имя и корректный номер телефона.',
      successTitle: 'Заявка принята!',
      successDesc: 'Мы уже получили ваш запрос. Нажмите кнопку ниже, чтобы сразу открыть чат WhatsApp с готовыми деталями.',
      whatsappSendBtn: 'Отправить детали в WhatsApp',
      closeBtn: 'Закрыть',
    },
    aiChat: {
      floatingTitle: 'Asyl Tour AI Консультант',
      statusOnline: 'Онлайн',
      headerTitle: 'Asyl Tour AI Консультант',
      headerSubtitle: 'Концерты, визы (8 стран) и туры · RU / EN / ES / FR',
      welcomeMsg:
        'Салам! Я AI-консультант «Асыл Тур КейДжи» (офис в Бишкеке, ТЦ Beren Gold, 5 этаж, бутик 501). Подскажу по 24 концертам мировых звёзд (BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Dua Lipa и др.), визам в Корею, Японию, США и Европу, а также турам из Бишкека. Чем помочь?',
      inputPlaceholder: 'Спросите про BTS, Pussycat Dolls, визу в Корею...',
      sendBtn: 'Отправить',
      thinking: 'Готовлю ответ...',
      geminiBadge: 'Gemini AI Консультант',
      localBadge: 'Локальная база Асыл Тур',
      quickChips: [
        'Концерты мировых звёзд',
        'Визы (Корея, Япония, США, Европа...)',
        'Подобрать тур из Бишкека',
        'Офис в ТЦ Beren Gold',
      ],
      bookFromChat: 'Оставить заявку',
      openWhatsapp: 'WhatsApp',
    },
    footer: {
      about:
        '«Асыл Тур» («Асыл Тур КейДжи» / Asyl Tour KG) — туристическое агентство в Бишкеке. Ваши путешествия и концерты мировых звёзд — наша забота.',
      navTitle: 'Навигация',
      contactsTitle: 'Офис в Бишкеке',
      hoursLabel: 'График работы',
      copyright: '© 2026 Асыл Тур КейДжи (Asyl Tour KG). Все права защищены.',
      instagramBtn: 'Instagram @asyl_tour_kg',
      whatsappBtn: 'Написать в WhatsApp',
    },
  },

  en: {
    langLabel: 'English',
    nav: {
      concerts: 'Concerts',
      visas: 'Visas',
      domestic: 'Tours & KG',
      reels: 'Reels',
      flightsTransfers: 'Flights & Transfers',
      contacts: 'Contacts',
      pickTour: 'Plan a Tour',
    },
    hero: {
      eyebrow: 'Asyl Tour KG · Beren Gold Mall, Bishkek',
      title: 'Your journeys and world-star concerts — our care',
      subtitle:
        'Complete travel planning from Bishkek: concert packages for BTS, Stray Kids, Bruno Mars, The Pussycat Dolls & Shakira, 8 visa services, Kyrgyzstan tours, flights, and venue-adjacent hotels.',
      ctaConcerts: 'World Concert Calendar',
      ctaCatalog: 'Kyrgyzstan & World Tours',
      ctaAi: 'Ask AI Consultant',
      departuresTitle: 'Upcoming Concerts & Departures',
      departuresSubtitle: 'Tickets, FRU flights, hotel & visa under one roof',
      countdownPrefix: 'in',
      countdownDays: 'days',
      fromPrice: 'from',
    },
    trust: {
      items: [
        { label: 'Bishkek Office', value: 'Beren Gold, 5th fl., #501' },
        { label: 'Global Concert Board', value: '24 Tours · 2026–2027' },
        { label: 'Visa Department', value: '8 Destinations Full-Service' },
        { label: 'Support & Installments', value: 'WhatsApp 24/7' },
      ],
    },
    concerts: {
      eyebrow: 'Concert Travel from Bishkek',
      title: 'World Star Concerts: Let’s Fly Together',
      subtitle:
        'Pick your artist, city, and date — we arrange flights from Bishkek, stadium-side hotels, tickets, visas, and travel insurance.',
      topShowcaseTitle: 'Top 6 Upcoming Concerts on the Calendar',
      topShowcaseSubtitle: 'Click any show to open booking with city & date selection',
      counterPrefix: 'Events listed:',
      updatedLabel: 'updated 04.12.2026',
      regions: {
        all: 'All',
        local: 'Nearby / Bishkek',
        asia: 'Asia',
        europe: 'Europe',
        americas_oceania: 'Americas & Australia',
      },
      months: {
        all: 'Any Month',
        '2026-12': 'December 2026',
        '2027-01': 'January 2027',
        '2027-02': 'February 2027',
        '2027-03': 'March 2027',
        '2027-04': 'April 2027',
        '2027-05': 'May 2027',
        '2027-06': 'June 2027',
        '2027-07': 'July 2027',
      },
      packageFrom: 'Trip package from',
      scheduleTitle: 'Dates, Cities & Venues:',
      moreDatesPrefix: 'More dates & cities:',
      hideDates: 'Hide extra dates',
      wantConcert: 'Go to Concert',
      visaHintLabel: 'Visa:',
      searchPlaceholder: 'Search artist, city or genre (BTS, Taylor Swift, Seoul, London...)',
      searchClear: 'Clear',
      emptyTitle: 'No concerts match these filters',
      emptyText: 'Reset the region, month, or search query to view all 24 world tours.',
      resetFilters: 'Reset filters',
      howItWorksTitle: 'How It Works — From Lineup to Concert in 4 Steps',
      howItWorksSubtitle: 'We handle flights, hotels, and paperwork while you enjoy the show',
      howSteps: [
        { num: '01', title: 'Choose Artist & City', desc: 'Pick your date in Bishkek, Almaty, Asia, Europe, the Americas, or Australia.' },
        { num: '02', title: 'Flights & Tickets', desc: 'We source the best FRU flight connections and verified seating options.' },
        { num: '03', title: 'Hotel & Visa', desc: 'Book walking-distance hotels near the stadium plus full visa & insurance filing.' },
        { num: '04', title: '24/7 Support', desc: 'Receive your travel dossier and stay connected with our Bishkek team via WhatsApp.' },
      ],
    },
    visas: {
      eyebrow: 'Beren Gold Visa Desk',
      title: 'Visa Support Across 8 Destinations',
      subtitle:
        'Application forms, certified translations, flight/hotel itineraries, and embassy appointments tailored for concerts and holidays.',
      processingLabel: 'Processing:',
      forConcertsLabel: 'Great for tours:',
      applyBtn: 'Apply for Visa',
    },
    search: {
      heading: 'Quick Kyrgyzstan & World Tour Finder',
      destinationLabel: 'Destination',
      allDestinations: 'All Destinations (KG & World)',
      dateLabel: 'Travel Month',
      allMonths: 'Any Month',
      durationLabel: 'Duration',
      allDurations: 'Any Duration',
      dur1Day: '1 Day (from Bishkek)',
      dur23Days: '2–3 Days (Weekend)',
      dur4Plus: '4+ Days (Expeditions & Sea)',
      formatLabel: 'Style',
      allFormats: 'Any Style',
      fmtGroup: 'Small Group',
      fmtPrivate: 'Private / 4x4 Jeep',
      fmtActive: 'Trekking & Horseback',
      fmtResort: 'Beach & Sightseeing',
      touristsLabel: 'Travelers',
      findBtn: 'Show Tours',
      resetBtn: 'Reset',
    },
    specials: {
      eyebrow: 'Asyl Tour KG Signature Projects',
      title: 'Not in standard search? We craft it.',
      subtitle: 'Curated Kyrgyzstan expeditions and outbound holidays with transparent pricing.',
      bookProject: 'Request Itinerary',
      prev: 'Previous',
      next: 'Next',
    },
    catalog: {
      eyebrow: 'Kyrgyzstan & International Tours',
      title: 'Catalog of Tours, Excursions & Festivals',
      subtitle:
        'Live departures from Bishkek. Filter by region or month — group discounts apply for 6+ guests.',
      foundPrefix: 'Showing:',
      foundPrograms: 'programs',
      resetFilters: 'Reset filters',
      regions: {
        all: 'All',
        near_bishkek: 'Near Bishkek',
        issyk_kul: 'Issyk-Kul',
        highlands: 'Highlands & South KG',
        abroad: 'Abroad',
        events: 'Events & Concerts',
      },
      months: {
        all: 'All Months',
        dec: 'December',
        jan: 'January',
        feb: 'February',
        mar: 'March',
        apr: 'April',
        may: 'May',
        jun: 'June',
        jul: 'July',
        aug: 'August',
      },
      priceSingle: 'Per person',
      priceGroup6: 'Group 6+',
      som: 'KGS',
      nearestDates: 'Upcoming dates & pickup:',
      moreDatesPrefix: 'More dates & routes:',
      hideDates: 'Hide extra dates',
      wantTour: 'Book This Tour',
      includedLabel: 'Included:',
      emptyTitle: 'No tours match these filters',
      emptyText: 'Clear a filter or ask our AI Consultant for a tailored itinerary.',
    },
    reels: {
      eyebrow: 'Instagram @asyl_tour_kg',
      title: 'Best Videos & Reels from Our Instagram',
      subtitle:
        'Vertical reels showcasing Kyrgyzstan mountain routes, concert travel tips, and visa briefings.',
      followBtn: 'Follow @asyl_tour_kg',
      watchVideo: 'Watch Video',
      openInstagram: 'Instagram',
      viewsLabel: 'views',
      likesLabel: 'likes',
      modalWatchNote: 'Reel preview from Instagram @asyl_tour_kg',
      modalBookRoute: 'Book Similar Tour / Ticket',
      modalOpenIg: 'Watch Original on Instagram',
      close: 'Close',
      playing: 'Playing',
      paused: 'Paused',
    },
    flightsTransfers: {
      flightsEyebrow: 'Beren Gold Air Ticketing',
      flightsTitle: 'Flights from Bishkek (FRU)',
      flightsSubtitle:
        'Direct and connecting fares for concerts, holidays, and corporate trips with baggage and 24/7 care.',
      fromBishkek: 'from Bishkek',
      requestTicket: 'Request Fare',
      transferEyebrow: 'Private Fleet Across Kyrgyzstan',
      transferTitle: 'Transfer Calculator from Bishkek & Manas',
      transferSubtitle:
        'Live rate calculator for Sedan, Minivan, or Mercedes Sprinter transfers across Kyrgyzstan and Almaty border.',
      routeLabel: 'Transfer Route',
      dateLabel: 'Travel Date',
      passengersLabel: 'Passengers',
      vehicleLabel: 'Vehicle Class',
      distanceLabel: 'Distance',
      durationLabel: 'Drive Time',
      totalVehicleLabel: 'Total per Vehicle',
      perPersonLabel: 'Per Passenger',
      bookTransferBtn: 'Book Transfer',
      seatsUnit: 'seats',
    },
    wizard: {
      eyebrow: 'Interactive Trip Builder',
      title: 'Match Your Tour in 2 Minutes',
      subtitle: 'Answer 4 quick steps to get personalized Kyrgyzstan & concert trip matches.',
      stepOf: 'Step',
      back: 'Back',
      next: 'Next',
      restart: 'Restart',
      submitSummary: 'Send Selection to Manager',
      steps: {
        whereTitle: 'Where would you like to travel?',
        whereOptions: [
          { id: 'near_bishkek', label: 'Mountains near Bishkek', desc: 'Day trips: Ala-Archa, Burana, Koy-Tash' },
          { id: 'issyk_kul', label: 'Issyk-Kul Lake', desc: 'Beaches, Skazka Canyon, Karakol & hot springs' },
          { id: 'highlands', label: 'Son-Kul & South KG', desc: 'Yurt stays at 3,016 m, Sary-Chelek, Arslanbob' },
          { id: 'abroad', label: 'Abroad or World Concert', desc: 'Turkey, Dubai, Asia, Europe & world-star tours' },
        ],
        formatTitle: 'Which travel style fits you best?',
        formatOptions: [
          { id: 'group', label: 'Small Group', desc: 'Great value and fixed departure dates' },
          { id: 'private', label: 'Private / 4x4', desc: 'Your own pace, private vehicle & guide' },
          { id: 'active', label: 'Trekking & Horses', desc: 'Mountain passes, waterfalls & riding' },
          { id: 'family', label: 'Family & Concerts', desc: 'Comfortable hotels near beaches or arenas' },
        ],
        durationTitle: 'Trip length and preferred month?',
        durationOptions: [
          { id: '1day', label: '1 Day (morning out, back in Bishkek by evening)' },
          { id: '2-3days', label: '2–3 Days (weekend or concert trip)' },
          { id: '4-7days', label: '4–7 Days (extended circuit)' },
          { id: '7plus', label: '7+ Days (full expedition or resort holiday)' },
        ],
        seasonLabel: 'Preferred Month',
        travelersTitle: 'Group size & comfort level',
        adultsLabel: 'Adults',
        childrenLabel: 'Children',
        tierLabel: 'Comfort Tier',
        tierOptions: [
          { id: 'standard', label: 'Standard', desc: 'Guesthouses, classic yurts, Sprinter' },
          { id: 'comfort', label: 'Comfort', desc: '3–4* hotels, en-suite yurts, Minivan' },
          { id: 'vip', label: 'Premium VIP', desc: '5* hotels, 4x4 SUV, VIP concert tickets' },
        ],
        summaryTitle: 'Your Trip Brief is Ready',
        summaryDirection: 'Direction',
        summaryFormat: 'Format',
        summaryDuration: 'Duration & Month',
        summaryTravelers: 'Travelers',
        summaryTier: 'Tier',
        recommendedToursTitle: 'Recommended Programs:',
      },
    },
    bookingModal: {
      title: 'Book with Asyl Tour KG',
      subtitle: 'Our Beren Gold team will reply on WhatsApp within 10 minutes with a complete quote.',
      selectedSubject: 'Selected Event / Tour',
      cityDateLabel: 'Select Concert City & Date',
      needVisaLabel: 'I need visa & travel insurance for this trip',
      nameLabel: 'Your Name',
      namePlaceholder: 'e.g. Aigerim or Daniel',
      phoneLabel: 'Phone / WhatsApp',
      phonePlaceholder: '+996 555 000 000',
      dateLabel: 'Preferred Date',
      peopleLabel: 'Number of Guests',
      commentLabel: 'Notes (seat section, hotel class, flights)',
      commentPlaceholder: 'e.g. floor standing, 4* hotel near stadium, installments...',
      submitBtn: 'Submit Request',
      validationError: 'Please enter your name and a valid phone number.',
      successTitle: 'Request Received!',
      successDesc: 'Your inquiry is logged. Click below to open WhatsApp with your trip details pre-filled.',
      whatsappSendBtn: 'Send Details via WhatsApp',
      closeBtn: 'Close',
    },
    aiChat: {
      floatingTitle: 'Asyl Tour AI Consultant',
      statusOnline: 'Online',
      headerTitle: 'Asyl Tour AI Consultant',
      headerSubtitle: 'Concerts, 8 Visas & Kyrgyzstan Tours · RU / EN / ES / FR',
      welcomeMsg:
        'Salam! I am the Asyl Tour KG AI Consultant (Beren Gold Mall, Bishkek, 5th floor, #501). Ask me about our 24 world-star concert tours (BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Dua Lipa & more), 8 visa services, or Kyrgyzstan trips!',
      inputPlaceholder: 'Ask about BTS, Pussycat Dolls, Korea visa...',
      sendBtn: 'Send',
      thinking: 'Checking schedules & visa rules...',
      geminiBadge: 'Gemini AI Consultant',
      localBadge: 'Asyl Tour Knowledge Base',
      quickChips: [
        'World-star concerts',
        'Visas (Korea, Japan, USA, Europe...)',
        'Pick a tour from Bishkek',
        'Office at Beren Gold Mall',
      ],
      bookFromChat: 'Request Booking',
      openWhatsapp: 'WhatsApp',
    },
    footer: {
      about:
        'Asyl Tour KG — Bishkek travel agency. Your journeys and world-star concerts — our care.',
      navTitle: 'Navigation',
      contactsTitle: 'Bishkek Office',
      hoursLabel: 'Working Hours',
      copyright: '© 2026 Asyl Tour KG. All rights reserved.',
      instagramBtn: 'Instagram @asyl_tour_kg',
      whatsappBtn: 'Message on WhatsApp',
    },
  },

  es: {
    langLabel: 'Español',
    nav: {
      concerts: 'Conciertos',
      visas: 'Visas',
      domestic: 'Tours y KG',
      reels: 'Reels',
      flightsTransfers: 'Vuelos y traslados',
      contacts: 'Contacto',
      pickTour: 'Elegir tour',
    },
    hero: {
      eyebrow: 'Asyl Tour KG · CC Beren Gold, Bishkek',
      title: 'Tus viajes y conciertos de estrellas mundiales — nuestro cuidado',
      subtitle:
        'Gestión integral desde Bishkek: paquetes para conciertos de BTS, Stray Kids, Bruno Mars, The Pussycat Dolls y Shakira, 8 tipos de visados, circuitos por Kirguistán, vuelos y hoteles junto al estadio.',
      ctaConcerts: 'Ver agenda de conciertos',
      ctaCatalog: 'Tours por KG y mundo',
      ctaAi: 'Consultar al asesor IA',
      departuresTitle: 'Próximos conciertos y salidas',
      departuresSubtitle: 'Entradas, vuelo desde Bishkek, hotel y visado',
      countdownPrefix: 'en',
      countdownDays: 'días',
      fromPrice: 'desde',
    },
    trust: {
      items: [
        { label: 'Oficina en Bishkek', value: 'CC Beren Gold, piso 5, #501' },
        { label: 'Cartelera mundial', value: '24 giras · 2026–2027' },
        { label: 'Soporte de visados', value: '8 destinos llave en mano' },
        { label: 'Atención y cuotas', value: 'WhatsApp 24/7' },
      ],
    },
    concerts: {
      eyebrow: 'Turismo de conciertos desde Bishkek',
      title: 'Conciertos de estrellas mundiales: volamos juntos',
      subtitle:
        'Elige artista, ciudad y fecha — organizamos tu vuelo desde Bishkek, hotel cercano al recinto, entrada, visado y seguro.',
      topShowcaseTitle: 'Top 6 próximos conciertos en cartelera',
      topShowcaseSubtitle: 'Pulsa cualquier concierto para reservar ciudad y fecha',
      counterPrefix: 'Eventos en cartelera:',
      updatedLabel: 'actualizado 04.12.2026',
      regions: {
        all: 'Todos',
        local: 'Cerca / Bishkek',
        asia: 'Asia',
        europe: 'Europa',
        americas_oceania: 'América y Australia',
      },
      months: {
        all: 'Cualquier mes',
        '2026-12': 'Diciembre 2026',
        '2027-01': 'Enero 2027',
        '2027-02': 'Febrero 2027',
        '2027-03': 'Marzo 2027',
        '2027-04': 'Abril 2027',
        '2027-05': 'Mayo 2027',
        '2027-06': 'Junio 2027',
        '2027-07': 'Julio 2027',
      },
      packageFrom: 'Paquete desde',
      scheduleTitle: 'Fechas, ciudades y recintos:',
      moreDatesPrefix: 'Más fechas y ciudades:',
      hideDates: 'Ocultar fechas extra',
      wantConcert: 'Quiero ir al concierto',
      visaHintLabel: 'Visa:',
      searchPlaceholder: 'Buscar artista, ciudad o género (BTS, Taylor Swift, Bad Bunny...)',
      searchClear: 'Limpiar',
      emptyTitle: 'No hay conciertos con esos filtros',
      emptyText: 'Restablece región, mes o búsqueda para ver las 24 giras disponibles.',
      resetFilters: 'Limpiar filtros',
      howItWorksTitle: 'Cómo funciona — Del cartel al concierto en 4 pasos',
      howItWorksSubtitle: 'Resolvemos toda la logística para que solo disfrutes el espectáculo',
      howSteps: [
        { num: '01', title: 'Elige artista y ciudad', desc: 'Selecciona tu fecha en Bishkek, Almaty, Asia, Europa, América o Australia.' },
        { num: '02', title: 'Entradas y vuelos FRU', desc: 'Buscamos las mejores conexiones desde Bishkek y localidades verificadas.' },
        { num: '03', title: 'Hotel y visado', desc: 'Reservamos hotel a pie del estadio y gestionamos tu visado y seguro médico.' },
        { num: '04', title: 'Asistencia 24/7', desc: 'Te acompañamos por WhatsApp desde la salida hasta tu regreso a casa.' },
      ],
    },
    visas: {
      eyebrow: 'Departamento de Visas Beren Gold',
      title: 'Gestión de visas para 8 destinos clave',
      subtitle:
        'Formularios, traducciones, reservas de itinerario y citas consulares para viajes de concierto y turismo.',
      processingLabel: 'Plazo:',
      forConcertsLabel: 'Ideal para giras:',
      applyBtn: 'Solicitar visa',
    },
    search: {
      heading: 'Buscador rápido de tours por Kirguistán y el mundo',
      destinationLabel: 'Destino',
      allDestinations: 'Todos los destinos (KG y mundo)',
      dateLabel: 'Mes de viaje',
      allMonths: 'Cualquier mes',
      durationLabel: 'Duración',
      allDurations: 'Cualquier duración',
      dur1Day: '1 día (desde Bishkek)',
      dur23Days: '2–3 días (fin de semana)',
      dur4Plus: '4+ días (expediciones y mar)',
      formatLabel: 'Formato',
      allFormats: 'Cualquier formato',
      fmtGroup: 'Grupo compartido',
      fmtPrivate: 'Privado / Jeep 4x4',
      fmtActive: 'Trekking y caballos',
      fmtResort: 'Playa y cultura',
      touristsLabel: 'Viajeros',
      findBtn: 'Ver tours',
      resetBtn: 'Restablecer',
    },
    specials: {
      eyebrow: 'Proyectos especiales Asyl Tour KG',
      title: '¿No aparece en el buscador? Lo tenemos',
      subtitle: 'Expediciones exclusivas por Kirguistán y viajes internacionales sin costes ocultos.',
      bookProject: 'Solicitar programa',
      prev: 'Anterior',
      next: 'Siguiente',
    },
    catalog: {
      eyebrow: 'Tours por Kirguistán y el mundo',
      title: 'Catálogo de tours, excursiones y festivales',
      subtitle:
        'Salidas en directo desde Bishkek. Descuentos especiales para grupos desde 6 personas.',
      foundPrefix: 'Programas encontrados:',
      foundPrograms: 'programas',
      resetFilters: 'Limpiar filtros',
      regions: {
        all: 'Todos',
        near_bishkek: 'Cerca de Bishkek',
        issyk_kul: 'Issyk-Kul',
        highlands: 'Alta montaña y sur',
        abroad: 'Extranjero',
        events: 'Eventos y conciertos',
      },
      months: {
        all: 'Todos los meses',
        dec: 'Diciembre',
        jan: 'Enero',
        feb: 'Febrero',
        mar: 'Marzo',
        apr: 'Abril',
        may: 'Mayo',
        jun: 'Junio',
        jul: 'Julio',
        aug: 'Agosto',
      },
      priceSingle: 'Por 1 pers.',
      priceGroup6: 'Grupo 6+',
      som: 'KGS',
      nearestDates: 'Próximas fechas y salidas:',
      moreDatesPrefix: 'Más fechas y rutas:',
      hideDates: 'Ocultar fechas extra',
      wantTour: 'Quiero este tour',
      includedLabel: 'Incluye:',
      emptyTitle: 'No hay tours con esos filtros',
      emptyText: 'Prueba a limpiar filtros o consulta al asesor IA.',
    },
    reels: {
      eyebrow: 'Instagram @asyl_tour_kg',
      title: 'Mejores videos y reseñas de nuestro Instagram',
      subtitle:
        'Reels verticales de Kirguistán, viajes a conciertos y consejos de visado. Pulsa para ver.',
      followBtn: 'Seguir a @asyl_tour_kg',
      watchVideo: 'Ver video',
      openInstagram: 'Instagram',
      viewsLabel: 'vistas',
      likesLabel: 'me gusta',
      modalWatchNote: 'Avance desde Instagram @asyl_tour_kg',
      modalBookRoute: 'Quiero un tour o entrada igual',
      modalOpenIg: 'Ver original en Instagram',
      close: 'Cerrar',
      playing: 'Reproduciendo',
      paused: 'Pausa',
    },
    flightsTransfers: {
      flightsEyebrow: 'Billetes aéreos CC Beren Gold',
      flightsTitle: 'Vuelos desde Bishkek (FRU)',
      flightsSubtitle:
        'Tarifas directas y con escala para conciertos, vacaciones y viajes corporativos con soporte 24/7.',
      fromBishkek: 'desde Bishkek',
      requestTicket: 'Solicitar billete',
      transferEyebrow: 'Flota propia en Kirguistán',
      transferTitle: 'Calculadora de traslados desde Bishkek y Manas',
      transferSubtitle:
        'Calcula el precio exacto de Sedán, Minivan o Mercedes Sprinter en Kirguistán y frontera con Almaty.',
      routeLabel: 'Ruta del traslado',
      dateLabel: 'Fecha',
      passengersLabel: 'Pasajeros',
      vehicleLabel: 'Vehículo',
      distanceLabel: 'Distancia',
      durationLabel: 'Duración',
      totalVehicleLabel: 'Total por vehículo',
      perPersonLabel: 'Por pasajero',
      bookTransferBtn: 'Reservar traslado',
      seatsUnit: 'plazas',
    },
    wizard: {
      eyebrow: 'Asistente interactivo',
      title: 'Elige tu tour en 2 minutos',
      subtitle: 'Responde 4 pasos y obtén una selección personalizada con presupuesto.',
      stepOf: 'Paso',
      back: 'Atrás',
      next: 'Siguiente',
      restart: 'Reiniciar',
      submitSummary: 'Enviar selección al asesor',
      steps: {
        whereTitle: '¿A dónde quieres viajar?',
        whereOptions: [
          { id: 'near_bishkek', label: 'Montañas cerca de Bishkek', desc: 'Un día: Ala-Archa, Burana, Koy-Tash' },
          { id: 'issyk_kul', label: 'Lago Issyk-Kul', desc: 'Playas, Cañón Skazka, Karakol y termas' },
          { id: 'highlands', label: 'Son-Kul y sur de KG', desc: 'Yurtas a 3.016 m, Sary-Chelek, Arslanbob' },
          { id: 'abroad', label: 'Extranjero o concierto', desc: 'Turquía, Dubái, Asia, Europa y giras mundiales' },
        ],
        formatTitle: '¿Qué formato prefieres?',
        formatOptions: [
          { id: 'group', label: 'Grupo compartido', desc: 'Mejor tarifa y fechas fijas' },
          { id: 'private', label: 'Privado / 4x4', desc: 'Ritmo propio, coche privado y guía' },
          { id: 'active', label: 'Trekking y caballos', desc: 'Pasos alpinos, cascadas y cabalgatas' },
          { id: 'family', label: 'Familia y conciertos', desc: 'Hoteles cómodos junto al mar o estadio' },
        ],
        durationTitle: '¿Cuántos días y en qué mes?',
        durationOptions: [
          { id: '1day', label: '1 día (ida y vuelta desde Bishkek)' },
          { id: '2-3days', label: '2–3 días (fin de semana o concierto)' },
          { id: '4-7days', label: '4–7 días (circuito completo)' },
          { id: '7plus', label: '7+ días (expedición o vacaciones)' },
        ],
        seasonLabel: 'Mes preferido',
        travelersTitle: 'Viajeros y nivel de confort',
        adultsLabel: 'Adultos',
        childrenLabel: 'Niños',
        tierLabel: 'Categoría',
        tierOptions: [
          { id: 'standard', label: 'Estándar', desc: 'Casas locales, yurtas, Sprinter' },
          { id: 'comfort', label: 'Confort', desc: 'Hoteles 3–4*, yurtas equipadas, Minivan' },
          { id: 'vip', label: 'Premium VIP', desc: 'Hoteles 5*, 4x4, entradas VIP' },
        ],
        summaryTitle: 'Tu resumen está listo',
        summaryDirection: 'Destino',
        summaryFormat: 'Formato',
        summaryDuration: 'Duración y mes',
        summaryTravelers: 'Viajeros',
        summaryTier: 'Nivel',
        recommendedToursTitle: 'Programas recomendados:',
      },
    },
    bookingModal: {
      title: 'Solicitud a Asyl Tour KG',
      subtitle: 'Nuestro equipo en CC Beren Gold te responderá en WhatsApp en 10 minutos.',
      selectedSubject: 'Evento / programa seleccionado',
      cityDateLabel: 'Elige ciudad y fecha del concierto',
      needVisaLabel: 'Necesito visado y seguro para este viaje',
      nameLabel: 'Tu nombre',
      namePlaceholder: 'Ej. Carlos o Aigerim',
      phoneLabel: 'Teléfono / WhatsApp',
      phonePlaceholder: '+996 555 000 000',
      dateLabel: 'Fecha deseada',
      peopleLabel: 'Personas',
      commentLabel: 'Comentarios (zona, hotel, cuotas)',
      commentPlaceholder: 'Ej. zona pista, hotel 4* cerca del estadio...',
      submitBtn: 'Enviar solicitud',
      validationError: 'Por favor, indica tu nombre y un teléfono válido.',
      successTitle: '¡Solicitud recibida!',
      successDesc: 'Ya tenemos tu consulta. Pulsa abajo para abrir WhatsApp con tus datos listos.',
      whatsappSendBtn: 'Enviar detalles por WhatsApp',
      closeBtn: 'Cerrar',
    },
    aiChat: {
      floatingTitle: 'Asyl Tour Asesor IA',
      statusOnline: 'En línea',
      headerTitle: 'Asyl Tour Asesor IA',
      headerSubtitle: 'Conciertos, 8 visas y tours · RU / EN / ES / FR',
      welcomeMsg:
        '¡Salam! Soy el asesor IA de Asyl Tour KG (Bishkek, CC Beren Gold, piso 5, #501). Te ayudo con los 24 conciertos mundiales (BTS, Taylor Swift, Bad Bunny, Billie Eilish, Shakira...), 8 visados y tours desde Bishkek.',
      inputPlaceholder: 'Pregunta por BTS, Pussycat Dolls, visa a Corea...',
      sendBtn: 'Enviar',
      thinking: 'Consultando fechas y visas...',
      geminiBadge: 'Asesor Gemini IA',
      localBadge: 'Base local Asyl Tour',
      quickChips: [
        'Conciertos de estrellas mundiales',
        'Visas (Corea, Japón, EE.UU., Europa...)',
        'Elegir tour desde Bishkek',
        'Oficina en CC Beren Gold',
      ],
      bookFromChat: 'Solicitar reserva',
      openWhatsapp: 'WhatsApp',
    },
    footer: {
      about:
        'Asyl Tour KG — Agencia de viajes en Bishkek. Tus viajes y conciertos de estrellas mundiales — nuestro cuidado.',
      navTitle: 'Navegación',
      contactsTitle: 'Oficina en Bishkek',
      hoursLabel: 'Horario',
      copyright: '© 2026 Asyl Tour KG. Todos los derechos reservados.',
      instagramBtn: 'Instagram @asyl_tour_kg',
      whatsappBtn: 'Escribir por WhatsApp',
    },
  },

  fr: {
    langLabel: 'Français',
    nav: {
      concerts: 'Concerts',
      visas: 'Visas',
      domestic: 'Circuits & KG',
      reels: 'Reels',
      flightsTransfers: 'Vols & transferts',
      contacts: 'Contacts',
      pickTour: 'Choisir un tour',
    },
    hero: {
      eyebrow: 'Asyl Tour KG · CC Beren Gold, Bichkek',
      title: 'Vos voyages et concerts de stars mondiales — notre mission',
      subtitle:
        'Organisation complète depuis Bichkek : packs concerts BTS, Stray Kids, Bruno Mars, The Pussycat Dolls et Shakira, 8 services visa, circuits au Kirghizistan, vols et hôtels proches du stade.',
      ctaConcerts: 'Agenda des concerts',
      ctaCatalog: 'Circuits KG & Monde',
      ctaAi: 'Demander au conseiller IA',
      departuresTitle: 'Prochains concerts & départs',
      departuresSubtitle: 'Billets, vol FRU, hôtel et visa clé en main',
      countdownPrefix: 'dans',
      countdownDays: 'j.',
      fromPrice: 'dès',
    },
    trust: {
      items: [
        { label: 'Bureau à Bichkek', value: 'CC Beren Gold, 5e ét., #501' },
        { label: 'Affiche mondiale', value: '24 tournées · 2026–2027' },
        { label: 'Service visas', value: '8 pays clé en main' },
        { label: 'Support & facilités', value: 'WhatsApp 24/7' },
      ],
    },
    concerts: {
      eyebrow: 'Voyages concerts depuis Bichkek',
      title: 'Concerts de stars mondiales : envolons-nous ensemble',
      subtitle:
        'Choisissez artiste, ville et date — nous réservons vol depuis Bichkek, hôtel proche de la salle, billet, visa et assurance.',
      topShowcaseTitle: 'Top 6 prochains concerts à l’affiche',
      topShowcaseSubtitle: 'Cliquez sur une carte pour sélectionner votre ville et date',
      counterPrefix: 'Événements à l’affiche :',
      updatedLabel: 'mis à jour 04.12.2026',
      regions: {
        all: 'Tous',
        local: 'Proche / Bichkek',
        asia: 'Asie',
        europe: 'Europe',
        americas_oceania: 'Amériques & Australie',
      },
      months: {
        all: 'Tous les mois',
        '2026-12': 'Décembre 2026',
        '2027-01': 'Janvier 2027',
        '2027-02': 'Février 2027',
        '2027-03': 'Mars 2027',
        '2027-04': 'Avril 2027',
        '2027-05': 'Mai 2027',
        '2027-06': 'Juin 2027',
        '2027-07': 'Juillet 2027',
      },
      packageFrom: 'Pack voyage dès',
      scheduleTitle: 'Dates, villes et salles :',
      moreDatesPrefix: 'Plus de dates et villes :',
      hideDates: 'Masquer les dates',
      wantConcert: 'Je veux y aller',
      visaHintLabel: 'Visa :',
      searchPlaceholder: 'Rechercher artiste, ville ou genre (BTS, Taylor Swift, Paris...)',
      searchClear: 'Effacer',
      emptyTitle: 'Aucun concert pour ces filtres',
      emptyText: 'Réinitialisez la région, le mois ou la recherche pour afficher les 24 tournées.',
      resetFilters: 'Réinitialiser',
      howItWorksTitle: 'Comment ça marche — De l’affiche au concert en 4 étapes',
      howItWorksSubtitle: 'Nous gérons toute la logistique pour que vous profitiez du spectacle',
      howSteps: [
        { num: '01', title: 'Choisissez artiste et ville', desc: 'Sélectionnez votre date à Bichkek, Almaty, en Asie, Europe, Amérique ou Australie.' },
        { num: '02', title: 'Billets et vols FRU', desc: 'Nous trouvons les meilleures liaisons depuis Bichkek et catégories de billets.' },
        { num: '03', title: 'Hôtel et visa', desc: 'Hôtel à pied du stade, dépôt de visa complet et assurance voyage.' },
        { num: '04', title: 'Suivi WhatsApp 24/7', desc: 'Carnet de route détaillé et assistance permanente jusqu’au retour.' },
      ],
    },
    visas: {
      eyebrow: 'Pôle Visas CC Beren Gold',
      title: 'Assistance visa pour 8 destinations',
      subtitle:
        'Formulaires, traductions, réservations de vols/hôtels et rendez-vous consulaires pour concerts et voyages.',
      processingLabel: 'Délai :',
      forConcertsLabel: 'Idéal pour :',
      applyBtn: 'Demander un visa',
    },
    search: {
      heading: 'Recherche rapide Kirghizistan & Monde',
      destinationLabel: 'Destination',
      allDestinations: 'Toutes destinations (KG & monde)',
      dateLabel: 'Mois',
      allMonths: 'Tous les mois',
      durationLabel: 'Durée',
      allDurations: 'Toute durée',
      dur1Day: '1 jour (depuis Bichkek)',
      dur23Days: '2–3 jours (week-end)',
      dur4Plus: '4+ jours (expéditions & mer)',
      formatLabel: 'Style',
      allFormats: 'Tous formats',
      fmtGroup: 'Petit groupe',
      fmtPrivate: 'Privé / 4x4',
      fmtActive: 'Trek & cheval',
      fmtResort: 'Plage & découverte',
      touristsLabel: 'Voyageurs',
      findBtn: 'Voir les circuits',
      resetBtn: 'Réinitialiser',
    },
    specials: {
      eyebrow: 'Projets Signature Asyl Tour KG',
      title: 'Introuvable ailleurs ? Nous l’organisons',
      subtitle: 'Expéditions au Kirghizistan et séjours internationaux sans frais cachés.',
      bookProject: 'Demander le programme',
      prev: 'Précédent',
      next: 'Suivant',
    },
    catalog: {
      eyebrow: 'Circuits au Kirghizistan et dans le monde',
      title: 'Catalogue des circuits, excursions et festivals',
      subtitle:
        'Départs en direct de Bichkek. Tarifs préférentiels dès 6 voyageurs.',
      foundPrefix: 'Programmes trouvés :',
      foundPrograms: 'circuits',
      resetFilters: 'Réinitialiser',
      regions: {
        all: 'Tous',
        near_bishkek: 'Autour de Bichkek',
        issyk_kul: 'Issyk-Koul',
        highlands: 'Haute montagne & Sud',
        abroad: 'Étranger',
        events: 'Événements & concerts',
      },
      months: {
        all: 'Tous les mois',
        dec: 'Décembre',
        jan: 'Janvier',
        feb: 'Février',
        mar: 'Mars',
        apr: 'Avril',
        may: 'Mai',
        jun: 'Juin',
        jul: 'Juillet',
        aug: 'Août',
      },
      priceSingle: 'Par pers.',
      priceGroup6: 'Groupe 6+',
      som: 'KGS',
      nearestDates: 'Prochaines dates et lieux :',
      moreDatesPrefix: 'Plus de dates et variantes :',
      hideDates: 'Masquer les dates',
      wantTour: 'Réserver ce tour',
      includedLabel: 'Inclus :',
      emptyTitle: 'Aucun circuit trouvé',
      emptyText: 'Modifiez les filtres ou interrogez notre conseiller IA.',
    },
    reels: {
      eyebrow: 'Instagram @asyl_tour_kg',
      title: 'Meilleures vidéos et Reels de notre Instagram',
      subtitle:
        'Aperçus verticaux de nos circuits au Kirghizistan, voyages concerts et conseils visas.',
      followBtn: 'Suivre @asyl_tour_kg',
      watchVideo: 'Voir la vidéo',
      openInstagram: 'Instagram',
      viewsLabel: 'vues',
      likesLabel: 'j’aime',
      modalWatchNote: 'Aperçu issu d’Instagram @asyl_tour_kg',
      modalBookRoute: 'Je veux ce même circuit / billet',
      modalOpenIg: 'Voir l’original sur Instagram',
      close: 'Fermer',
      playing: 'Lecture',
      paused: 'Pause',
    },
    flightsTransfers: {
      flightsEyebrow: 'Billetterie aérienne CC Beren Gold',
      flightsTitle: 'Vols au départ de Bichkek (FRU)',
      flightsSubtitle:
        'Tarifs directs et avec escale pour concerts, vacances et déplacements avec suivi 24/7.',
      fromBishkek: 'depuis Bichkek',
      requestTicket: 'Demander un tarif',
      transferEyebrow: 'Flotte privée au Kirghizistan',
      transferTitle: 'Calculateur de transferts Bichkek & Manas',
      transferSubtitle:
        'Estimez le tarif berline, minivan ou Mercedes Sprinter au Kirghizistan et vers Almaty.',
      routeLabel: 'Itinéraire',
      dateLabel: 'Date',
      passengersLabel: 'Passagers',
      vehicleLabel: 'Véhicule',
      distanceLabel: 'Distance',
      durationLabel: 'Durée',
      totalVehicleLabel: 'Total par véhicule',
      perPersonLabel: 'Par passager',
      bookTransferBtn: 'Réserver le transfert',
      seatsUnit: 'places',
    },
    wizard: {
      eyebrow: 'Assistant de voyage',
      title: 'Trouvez votre circuit en 2 minutes',
      subtitle: 'Répondez à 4 questions pour obtenir une sélection chiffrée.',
      stepOf: 'Étape',
      back: 'Retour',
      next: 'Suivant',
      restart: 'Recommencer',
      submitSummary: 'Envoyer au conseiller',
      steps: {
        whereTitle: 'Où souhaitez-vous voyager ?',
        whereOptions: [
          { id: 'near_bishkek', label: 'Montagnes près de Bichkek', desc: '1 jour : Ala-Archa, Burana, Koï-Tach' },
          { id: 'issyk_kul', label: 'Lac Issyk-Koul', desc: 'Plages, Canyon Skazka, Karakol & thermes' },
          { id: 'highlands', label: 'Son-Koul & Sud KG', desc: 'Yourtes à 3 016 m, Sary-Chelek, Arslanbob' },
          { id: 'abroad', label: 'Étranger ou concert', desc: 'Turquie, Dubaï, Asie, Europe & tournées' },
        ],
        formatTitle: 'Quel style préférez-vous ?',
        formatOptions: [
          { id: 'group', label: 'Petit groupe', desc: 'Tarif avantageux et dates fixes' },
          { id: 'private', label: 'Privé / 4x4', desc: 'Rythme libre, véhicule privé et guide' },
          { id: 'active', label: 'Trek & cheval', desc: 'Cols alpins, cascades et équitation' },
          { id: 'family', label: 'Famille & concerts', desc: 'Hôtels confort près de la mer ou du stade' },
        ],
        durationTitle: 'Durée souhaitée et mois ?',
        durationOptions: [
          { id: '1day', label: '1 jour (aller-retour depuis Bichkek)' },
          { id: '2-3days', label: '2–3 jours (week-end ou concert)' },
          { id: '4-7days', label: '4–7 jours (grand circuit)' },
          { id: '7plus', label: '7+ jours (expédition ou séjour)' },
        ],
        seasonLabel: 'Mois privilégié',
        travelersTitle: 'Participants & confort',
        adultsLabel: 'Adultes',
        childrenLabel: 'Enfants',
        tierLabel: 'Gamme',
        tierOptions: [
          { id: 'standard', label: 'Standard', desc: 'Maisons d’hôtes, yourtes, Sprinter' },
          { id: 'comfort', label: 'Confort', desc: 'Hôtels 3–4*, yourtes équipées, Minivan' },
          { id: 'vip', label: 'Premium VIP', desc: 'Hôtels 5*, 4x4, billets VIP concert' },
        ],
        summaryTitle: 'Votre fiche est prête',
        summaryDirection: 'Région',
        summaryFormat: 'Style',
        summaryDuration: 'Durée & mois',
        summaryTravelers: 'Voyageurs',
        summaryTier: 'Gamme',
        recommendedToursTitle: 'Programmes recommandés :',
      },
    },
    bookingModal: {
      title: 'Demande Asyl Tour KG',
      subtitle: 'Notre équipe à Beren Gold vous répond sur WhatsApp sous 10 minutes.',
      selectedSubject: 'Événement / circuit choisi',
      cityDateLabel: 'Choisissez ville et date du concert',
      needVisaLabel: 'J’ai besoin d’un visa et d’une assurance pour ce voyage',
      nameLabel: 'Votre nom',
      namePlaceholder: 'Ex. Camille ou Aïguel',
      phoneLabel: 'Téléphone / WhatsApp',
      phonePlaceholder: '+996 555 000 000',
      dateLabel: 'Date souhaitée',
      peopleLabel: 'Voyageurs',
      commentLabel: 'Précisions (catégorie, hôtel, facilités)',
      commentPlaceholder: 'Ex. fosse, hôtel 4* proche du stade...',
      submitBtn: 'Envoyer la demande',
      validationError: 'Veuillez saisir votre nom et un numéro valide.',
      successTitle: 'Demande enregistrée !',
      successDesc: 'Votre demande est transmise. Ouvrez WhatsApp ci-dessous avec les détails pré-remplis.',
      whatsappSendBtn: 'Envoyer sur WhatsApp',
      closeBtn: 'Fermer',
    },
    aiChat: {
      floatingTitle: 'Asyl Tour Conseiller IA',
      statusOnline: 'En ligne',
      headerTitle: 'Asyl Tour Conseiller IA',
      headerSubtitle: 'Concerts, 8 visas & circuits · RU / EN / ES / FR',
      welcomeMsg:
        'Salam ! Je suis le conseiller IA d’Asyl Tour KG (Bichkek, CC Beren Gold, 5e ét., #501). Posez-moi vos questions sur les 24 tournées mondiales (BTS, Taylor Swift, Dua Lipa, Lady Gaga...), nos 8 services visa ou nos circuits au Kirghizistan.',
      inputPlaceholder: 'Questions sur BTS, Pussycat Dolls, visa Corée...',
      sendBtn: 'Envoyer',
      thinking: 'Recherche des horaires et visas...',
      geminiBadge: 'Conseiller Gemini IA',
      localBadge: 'Base locale Asyl Tour',
      quickChips: [
        'Concerts de stars mondiales',
        'Visas (Corée, Japon, USA, Europe...)',
        'Choisir un tour de Bichkek',
        'Bureau CC Beren Gold',
      ],
      bookFromChat: 'Demander une réservation',
      openWhatsapp: 'WhatsApp',
    },
    footer: {
      about:
        'Asyl Tour KG — Agence de voyages à Bichkek. Vos voyages et concerts de stars mondiales — notre mission.',
      navTitle: 'Rubriques',
      contactsTitle: 'Bureau à Bichkek',
      hoursLabel: 'Horaires',
      copyright: '© 2026 Asyl Tour KG. Tous droits réservés.',
      instagramBtn: 'Instagram @asyl_tour_kg',
      whatsappBtn: 'Écrire sur WhatsApp',
    },
  },
};
