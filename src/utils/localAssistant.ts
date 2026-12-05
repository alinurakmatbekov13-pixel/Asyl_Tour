import { COMPANY_CONFIG, INSTAGRAM_KNOWLEDGE_BASE, type Lang } from '../config/asylTourConfig';
import { CONCERTS_DATA } from '../data/concertsAndVisas';

function detectLanguage(text: string, fallback: Lang): Lang {
  const lower = text.toLowerCase();
  if (/[а-яё]/i.test(text)) {
    return 'ru';
  }
  if (/[ñ¿¡áéíóú]/i.test(text) || /\b(hola|precio|quiero|viaje|concierto|visa|vuelo)\b/i.test(lower)) {
    return 'es';
  }
  if (/[àâçéèêëîïôûùüÿœ]/i.test(text) || /\b(bonjour|prix|circuit|concert|visa|transfert|vol)\b/i.test(lower)) {
    return 'fr';
  }
  if (/\b(hello|hi|price|tour|concert|bts|stray|bruno|visa|flight|transfer|beren|bishkek)\b/i.test(lower)) {
    return 'en';
  }
  return fallback;
}

export function getLocalKnowledgeReply(userMessage: string, uiLang: Lang): string {
  const lang = detectLanguage(userMessage, uiLang);
  const q = userMessage.toLowerCase();

  // Check if user asks about a specific concert artist
  const matchedArtist = CONCERTS_DATA.find((c) =>
    q.includes(c.artist.toLowerCase()) ||
    (c.id === 'concert-pcd' && /pussycat|pcd|zhashtyk|жаштык/.test(q)) ||
    (c.id === 'concert-straykids' && /stray|skz|стрей/.test(q)) ||
    (c.id === 'concert-brunomars' && /bruno|бруно/.test(q)) ||
    (c.id === 'concert-shakira' && /shakira|шакира|гиз|giza/.test(q)) ||
    (c.id === 'concert-adela' && /adela|adéla|адела/.test(q)) ||
    (c.id === 'concert-katseye' && /katseye|кэтсай/.test(q)) ||
    (c.id === 'concert-ironmaiden' && /maiden|мейден/.test(q)) ||
    (c.id === 'concert-oliviarodrigo' && /olivia|оливия/.test(q)) ||
    (c.id === 'concert-charlixcx' && /charli|чарли/.test(q)) ||
    (c.id === 'concert-foofighters' && /foo|фу файтерс/.test(q)) ||
    (c.id === 'concert-blackpink' && /blackpink|блэкпинк/.test(q)) ||
    (c.id === 'concert-coldplay' && /coldplay|колдплей/.test(q)) ||
    (c.id === 'concert-dimash' && /dimash|димаш/.test(q)) ||
    (c.id === 'concert-weeknd' && /weeknd|уикнд/.test(q)) ||
    (c.id === 'concert-taylorswift' && /taylor|тейлор|свифт|swift/.test(q)) ||
    (c.id === 'concert-billieeilish' && /billie|билли|eilish|айлиш/.test(q)) ||
    (c.id === 'concert-dualipa' && /dua|дуа|lipa|липа/.test(q)) ||
    (c.id === 'concert-edsheeran' && /sheeran|ширан|эд ширан/.test(q)) ||
    (c.id === 'concert-ladygaga' && /gaga|гага|леди гага/.test(q)) ||
    (c.id === 'concert-imaginedragons' && /imagine|драгонс|имаджин/.test(q)) ||
    (c.id === 'concert-sabrinacarpenter' && /sabrina|сабрина|carpenter/.test(q)) ||
    (c.id === 'concert-badbunny' && /bad bunny|бед банни|бад банни/.test(q)) ||
    (c.id === 'concert-seventeen' && /seventeen|севентин|svt/.test(q))
  );

  const isConcertsGeneral = /концерт|афиш|звёзд|звезд|concert|concierto|tour|шоу/.test(q);
  const isVisa = /виз|шенген|коре|япон|сша|великобрит|австрал|таиланд|египет|visa|schengen|korea|japan|usa/.test(q);
  const isOffice = /офис|адрес|beren|берен|чуй|усенбаев|цум|где вы|office|address|dirección|adresse|рассроч/.test(q);
  const isDomestic = /сон-куль|сонкуль|son-kul|ала-арча|ala-archa|иссык|issyk|кыргыз|kyrgyz|бишкек|bishkek|тур|трансфер|авиа|билет/.test(q);

  if (matchedArtist) {
    const sampleDates = matchedArtist.dates
      .slice(0, 4)
      .map((d) => `• ${d.dateText[lang]} — ${d.cityCountry[lang]} (${d.venue})`)
      .join('\n');
    const moreCount = matchedArtist.dates.length > 4 ? matchedArtist.dates.length - 4 : 0;

    if (lang === 'ru') {
      return `${matchedArtist.artist} — ${matchedArtist.tourName} (${matchedArtist.dates.length} дат в афише):\n${sampleDates}${moreCount > 0 ? `\n...и ещё ${moreCount} шоу в расписании!` : ''}\n\nПакет (билет + перелёт из Бишкека + отель рядом с площадкой) от $${matchedArtist.packageFromUsd}. Виза: ${matchedArtist.visaRequiredNote.ru}.\nНажмите «Хочу на концерт» в афише или оставьте заявку здесь!`;
    }
    if (lang === 'es') {
      return `${matchedArtist.artist} — ${matchedArtist.tourName}:\n${sampleDates}\n\nPaquete desde $${matchedArtist.packageFromUsd} (entrada + vuelo desde Bishkek + hotel cercano). Visa: ${matchedArtist.visaRequiredNote.es}.`;
    }
    if (lang === 'fr') {
      return `${matchedArtist.artist} — ${matchedArtist.tourName} :\n${sampleDates}\n\nPack voyage dès $${matchedArtist.packageFromUsd} (billet + vol depuis Bichkek + hôtel proche). Visa : ${matchedArtist.visaRequiredNote.fr}.`;
    }
    return `${matchedArtist.artist} — ${matchedArtist.tourName} (${matchedArtist.dates.length} shows):\n${sampleDates}\n\nPackages from $${matchedArtist.packageFromUsd} (ticket + FRU flight + venue-adjacent hotel). Visa: ${matchedArtist.visaRequiredNote.en}.`;
  }

  if (isOffice) {
    if (lang === 'ru') {
      return `Наш офис «${COMPANY_CONFIG.brandFullRu}» находится по адресу:\n📍 ${COMPANY_CONFIG.address.ru}\n🕒 ${COMPANY_CONFIG.workingHours.ru}\n📞 WhatsApp: ${COMPANY_CONFIG.whatsappPhoneDisplay} / ${COMPANY_CONFIG.phoneSecondary}\n📱 Instagram: ${COMPANY_CONFIG.instagramHandle}\n\nМы также оформляем туры в рассрочку и дистанционно по WhatsApp!`;
    }
    return `Office (${COMPANY_CONFIG.brandNameIntl}):\n${COMPANY_CONFIG.address[lang]}\nHours: ${COMPANY_CONFIG.workingHours[lang]}\nWhatsApp: ${COMPANY_CONFIG.whatsappPhoneDisplay} · Instagram: ${COMPANY_CONFIG.instagramHandle}`;
  }

  if (isVisa) {
    if (lang === 'ru') {
      return `Оформляем визы в Бишкеке (ТЦ Beren Gold, 5 этаж, бутик 501) по 8 направлениям:\n${INSTAGRAM_KNOWLEDGE_BASE.visas8Directions.slice(0, 6).join('\n')}\n• 7. Таиланд / Индия (e-Visa) и 8. ОАЭ (без визы) / Египет / Сингапур.\n\nНажмите «Оформить визу» в разделе виз или напишите нам в WhatsApp ${COMPANY_CONFIG.whatsappPhoneDisplay}!`;
    }
    if (lang === 'es') {
      return `Gestionamos 8 tipos de visas en Bishkek (CC Beren Gold, piso 5, #501): Corea del Sur (C-3-9), Japón, EE.UU. (B1/B2), Schengen, Reino Unido, Australia, Tailandia/India y EAU/Egipto/Singapur.\nContáctanos por WhatsApp ${COMPANY_CONFIG.whatsappPhoneDisplay}.`;
    }
    if (lang === 'fr') {
      return `Nous préparons 8 types de visas à Bichkek (CC Beren Gold, 5e ét., #501) : Corée du Sud, Japon, États-Unis, Schengen, Royaume-Uni, Australie, Thaïlande/Inde et Émirats/Égypte/Singapour.\nContact WhatsApp : ${COMPANY_CONFIG.whatsappPhoneDisplay}.`;
    }
    return `We handle 8 visa destinations from our Beren Gold Mall office in Bishkek: South Korea (C-3-9), Japan, USA (B1/B2), Schengen Europe, UK, Australia, Thailand/India, and UAE/Egypt/Singapore.\nClick "Apply for Visa" or message WhatsApp ${COMPANY_CONFIG.whatsappPhoneDisplay}.`;
  }

  if (isConcertsGeneral) {
    if (lang === 'ru') {
      return `В афише «Асыл Тур КейДжи» сейчас 24 мировых тура (обновлено 04.12.2026):\n• Ближайшие: BTS (Бангкок 5–6 дек), Stray Kids (Гонконг 5 дек, Сеул 1–2 янв), Bruno Mars, The Pussycat Dolls в Бишкеке (17 янв 2027, Zhashtyk Arena)!\n• Также в расписании: Taylor Swift, Billie Eilish, Dua Lipa, Ed Sheeran, Lady Gaga, Imagine Dragons, Sabrina Carpenter, Bad Bunny, SEVENTEEN, Katseye, Adéla, Shakira, Foo Fighters, Charli XCX, Olivia Rodrigo, Iron Maiden, BLACKPINK, Coldplay, Dimash и The Weeknd.\n\nВоспользуйтесь поиском по артисту в разделе концертов и нажмите «Хочу на концерт»!`;
    }
    return `We currently feature 24 global concert tours including The Pussycat Dolls in Bishkek (Jan 17, 2027), BTS, Stray Kids, Bruno Mars, Taylor Swift, Billie Eilish, Dua Lipa, Ed Sheeran, Lady Gaga, Imagine Dragons, Sabrina Carpenter, Bad Bunny, SEVENTEEN, Shakira, BLACKPINK, Coldplay, Dimash & The Weeknd.\nPick any city & date in the Concert Calendar for a full flight + hotel + visa quote!`;
  }

  if (isDomestic) {
    if (lang === 'ru') {
      return `По Кыргызстану и зарубежным турам из Бишкека:\n• Однодневные: Ала-Арча (от 1 500 сом), Аламедин (от 1 700 сом), Бурана и Конорчек (от 2 200 сом), Кой-Таш конный (от 2 900 сом).\n• Многодневные: Сон-Куль в юртах (от 7 900 сом), Юг Иссык-Куля + Сказка (от 6 500 сом), Джеты-Огуз + Алтын-Арашан (от 11 900 сом), Сары-Челек (от 15 500 сом).\n• Турция (от 54 000 сом) и ОАЭ Дубай (от 58 000 сом), рассрочка.\n• Трансферы из Манаса от 1 200 сом.\n\nЖдём вас в ТЦ Beren Gold (5 эт., бутик 501) или в WhatsApp ${COMPANY_CONFIG.whatsappPhoneDisplay}!`;
    }
    return `Kyrgyzstan & Outbound Tours from Bishkek:\n• Day trips from 1,500 KGS (Ala-Archa, Burana, Koy-Tash, Alamedin).\n• Multi-day: Son-Kul yurts (7,900 KGS), Issyk-Kul South (6,500 KGS), Karakol & Altyn-Arashan (11,900 KGS), Sary-Chelek (15,500 KGS).\n• Manas Airport transfers from 1,200 KGS. Office: ${COMPANY_CONFIG.shortAddress[lang]}.`;
  }

  if (lang === 'ru') {
    return `${COMPANY_CONFIG.brandFullRu} — ${COMPANY_CONFIG.slogan.ru}.\n\nМы находимся в Бишкеке: ${COMPANY_CONFIG.shortAddress.ru}.\nПомогаем по трём ключевым направлениям:\n1. Концерты 24 мировых звёзд (BTS, Taylor Swift, Stray Kids, Billie Eilish, Bruno Mars, Dua Lipa, Pussycat Dolls в Бишкеке, Shakira и др.).\n2. Визы под ключ в 8 стран (Корея, Япония, США, Шенген, UK, Австралия, Таиланд, ОАЭ/Египет).\n3. Туры по Кыргызстану, авиабилеты и трансферы.\n\nЧто именно вас интересует?`;
  }
  return `${COMPANY_CONFIG.brandNameIntl} — ${COMPANY_CONFIG.slogan[lang]}.\nOffice: ${COMPANY_CONFIG.shortAddress[lang]}.\nAsk me about our 24 world-star concerts, 8 visa services, or Kyrgyzstan tours & transfers!`;
}
