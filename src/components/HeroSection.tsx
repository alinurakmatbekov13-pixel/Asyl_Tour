import { useState } from 'react';
import { ArrowRight, Bot, Instagram, MessageCircle, Ticket } from 'lucide-react';
import { COMPANY_CONFIG, type Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import type { ConcertArtistItem, ConcertDateEntry } from '../data/concertsAndVisas';

interface HeroSectionProps {
  lang: Lang;
  t: TranslationBundle;
  upcomingConcerts: ConcertArtistItem[];
  onOpenAiChat: () => void;
  onSelectConcertForBooking: (concert: ConcertArtistItem, firstDate: ConcertDateEntry) => void;
}

function HeroConcertThumb({ concert }: { concert: ConcertArtistItem }) {
  const [failed, setFailed] = useState(false);

  if (failed || !concert.coverImage) {
    return (
      <div className="w-11 h-11 rounded-lg bg-cyan-900 text-white flex items-center justify-center text-xs font-bold font-mono shrink-0">
        {concert.artistInitials}
      </div>
    );
  }

  return (
    <div className="relative w-11 h-11 rounded-lg overflow-hidden bg-slate-900 shrink-0">
      <img
        src={concert.coverImage}
        alt={concert.artist}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-950/20" />
    </div>
  );
}

export function HeroSection({
  lang,
  t,
  upcomingConcerts,
  onOpenAiChat,
  onSelectConcertForBooking,
}: HeroSectionProps) {
  return (
    <section id="hero" className="bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10 lg:pt-12 lg:pb-14">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left Column: Panoramic Visual + Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-between bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
            <div className="relative h-56 sm:h-68 lg:h-72 overflow-hidden bg-slate-900">
              <img
                src="/src/assets/images/kyrgyzstan_hero_panorama_1796399069602.jpg"
                alt={t.hero.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/35 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2 text-white">
                <span className="text-xs sm:text-sm font-medium text-cyan-100">
                  {t.hero.eyebrow}
                </span>
                <span className="text-xs font-mono tabular-nums text-amber-200">
                  {COMPANY_CONFIG.shortAddress[lang]}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h1
                  className="font-bold text-slate-900 tracking-tight leading-[1.12] text-balance"
                  style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.75rem)' }}
                >
                  {t.hero.title}
                </h1>
                <p className="text-base text-slate-600 leading-relaxed max-w-2xl">
                  {t.hero.subtitle}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href="#concerts"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaConcerts}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#catalog"
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>{t.hero.ctaCatalog}</span>
                  </a>

                  <button
                    type="button"
                    onClick={onOpenAiChat}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-amber-950 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Bot className="w-4 h-4 text-amber-700" aria-hidden="true" />
                    <span>{t.hero.ctaAi}</span>
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-sm">
                  <a
                    href={COMPANY_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-cyan-800 transition-colors"
                  >
                    <Instagram className="w-4 h-4 text-amber-600" aria-hidden="true" />
                    <span>Instagram {COMPANY_CONFIG.instagramHandle}</span>
                  </a>
                  <span className="text-slate-300" aria-hidden="true">·</span>
                  <a
                    href={COMPANY_CONFIG.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-700 hover:text-cyan-800 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                    <span>WhatsApp {COMPANY_CONFIG.whatsappPhoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: 6 Upcoming Concerts & Departures */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col justify-between shadow-xs">
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-100">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-slate-900">
                  {t.hero.departuresTitle}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                  {t.hero.departuresSubtitle}
                </p>
              </div>
              <Ticket className="w-5 h-5 text-cyan-700 shrink-0 mt-0.5" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 my-4">
              {upcomingConcerts.slice(0, 6).map((concert) => {
                const firstDate = concert.dates[0];
                return (
                  <button
                    key={concert.id}
                    type="button"
                    onClick={() => onSelectConcertForBooking(concert, firstDate)}
                    className="group w-full text-left px-3 py-2.5 rounded-xl border border-slate-200 hover:border-cyan-700/60 hover:bg-cyan-50/40 transition-colors flex items-center justify-between gap-3 cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <HeroConcertThumb concert={concert} />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-slate-900 group-hover:text-cyan-900 truncate">
                          {concert.artist} · {concert.tourName}
                        </div>
                        <div className="text-xs text-slate-500 flex items-center gap-1.5 mt-0.5 truncate">
                          <span className="font-mono tabular-nums font-medium text-amber-700 shrink-0">
                            {t.hero.countdownPrefix} {concert.daysUntilNext} {t.hero.countdownDays}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="truncate">
                            {firstDate.dateText[lang]} · {firstDate.cityCountry[lang]}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="text-xs text-slate-500">{t.hero.fromPrice}</div>
                      <div className="text-sm font-bold text-cyan-800 font-mono tabular-nums">
                        ${concert.packageFromUsd}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span className="truncate">{COMPANY_CONFIG.shortAddress[lang]}</span>
              <a
                href="#concerts"
                className="font-semibold text-cyan-800 hover:underline whitespace-nowrap shrink-0 ml-2"
              >
                {t.nav.concerts} →
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Office Anchor Strip */}
        <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {t.trust.items.map((item) => (
            <div
              key={item.label}
              className="bg-white border border-slate-200 rounded-xl px-4 py-3.5 flex flex-col justify-between"
            >
              <span className="text-xs text-slate-500 font-medium">{item.label}</span>
              <span className="text-sm sm:text-base font-bold text-slate-900 mt-1 tabular-nums">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
