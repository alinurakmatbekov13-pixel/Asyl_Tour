import { useState } from 'react';
import { ChevronDown, ChevronUp, Compass, Mountain, Users } from 'lucide-react';
import type { Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import type { MonthKey, RegionKey, TourItem } from '../data/toursData';
import type { SearchFilterState } from './SearchAndSpecials';

interface TourCatalogProps {
  lang: Lang;
  t: TranslationBundle;
  tours: TourItem[];
  filters: SearchFilterState;
  onChangeRegion: (region: RegionKey | 'all') => void;
  onChangeMonth: (month: MonthKey | 'all') => void;
  onResetFilters: () => void;
  onBookTour: (tour: TourItem) => void;
}

const REGION_TABS: (RegionKey | 'all')[] = [
  'all',
  'near_bishkek',
  'issyk_kul',
  'highlands',
  'abroad',
  'events',
];

const MONTH_TABS: (MonthKey | 'all')[] = [
  'all',
  'dec',
  'jan',
  'feb',
  'mar',
  'apr',
  'may',
  'jun',
  'jul',
  'aug',
];

function ScenicHeaderFallback({ tour, lang }: { tour: TourItem; lang: Lang }) {
  const toneClasses =
    tour.accentTone === 'amber'
      ? 'from-amber-900 via-amber-800 to-slate-900'
      : 'from-cyan-900 via-teal-800 to-slate-900';

  return (
    <div
      className={`relative h-44 w-full bg-gradient-to-br ${toneClasses} overflow-hidden flex flex-col justify-end p-5 text-white`}
    >
      {/* Clean geometric Tian Shan mountain linework */}
      <svg
        viewBox="0 0 400 140"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
      >
        <path
          d="M0 120 L75 52 L135 92 L215 28 L295 86 L345 48 L400 105 L400 140 L0 140 Z"
          fill="currentColor"
          className="text-white/25"
        />
        <path
          d="M0 132 L110 78 L185 110 L265 60 L340 102 L400 76"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-amber-200/70"
        />
      </svg>
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-cyan-100">{tour.regionLabel[lang]}</span>
        <Mountain className="w-5 h-5 text-amber-300 shrink-0" aria-hidden="true" />
      </div>
    </div>
  );
}

export function TourCatalog({
  lang,
  t,
  tours,
  filters,
  onChangeRegion,
  onChangeMonth,
  onResetFilters,
  onBookTour,
}: TourCatalogProps) {
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleExpand = (tourId: string) => {
    setExpandedCards((prev) => ({ ...prev, [tourId]: !prev[tourId] }));
  };

  const hasActiveFilters =
    filters.region !== 'all' ||
    filters.month !== 'all' ||
    filters.duration !== 'all' ||
    filters.format !== 'all';

  return (
    <section id="catalog" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header & Live Count */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-cyan-800 tracking-wide">
              {t.catalog.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              {t.catalog.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.catalog.subtitle}</p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-sm font-medium text-slate-700 tabular-nums">
              {t.catalog.foundPrefix}{' '}
              <span className="font-bold text-cyan-800">{tours.length}</span>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="text-xs font-semibold text-cyan-800 hover:underline cursor-pointer"
              >
                {t.catalog.resetFilters}
              </button>
            )}
          </div>
        </div>

        {/* Region Filter Tabs */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 bg-white p-1.5 rounded-xl border border-slate-200">
            {REGION_TABS.map((regionKey) => {
              const active = filters.region === regionKey;
              return (
                <button
                  key={regionKey}
                  type="button"
                  onClick={() => onChangeRegion(regionKey)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-cyan-800 text-white'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {t.catalog.regions[regionKey]}
                </button>
              );
            })}
          </div>

          {/* Month Filter Strip */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {MONTH_TABS.map((mKey) => {
              const active = filters.month === mKey;
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => onChangeMonth(mKey)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-50 border-amber-500 text-amber-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {t.catalog.months[mKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Catalog Grid */}
        {tours.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <Compass className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <h3 className="text-lg font-bold text-slate-900">{t.catalog.emptyTitle}</h3>
            <p className="text-sm text-slate-600 max-w-md mx-auto">{t.catalog.emptyText}</p>
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl cursor-pointer"
            >
              {t.catalog.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tours.map((tour) => {
              const isExpanded = Boolean(expandedCards[tour.id]);
              const extraList = tour.extraDates[lang];

              return (
                <article
                  key={tour.id}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between shadow-xs hover:border-cyan-700/50 transition-colors"
                >
                  <div>
                    {/* Visual Media Header */}
                    {tour.image ? (
                      <div className="relative h-44 w-full bg-slate-900 overflow-hidden">
                        <img
                          src={tour.image}
                          alt={tour.title[lang]}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white font-medium">
                          <span>{tour.regionLabel[lang]}</span>
                          <span className="font-mono tabular-nums text-amber-200">
                            {t.hero.countdownPrefix} {tour.daysUntil} {t.hero.countdownDays}
                          </span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative">
                        <ScenicHeaderFallback tour={tour} lang={lang} />
                        <span className="absolute top-3 right-4 font-mono tabular-nums text-xs font-semibold text-amber-200">
                          {t.hero.countdownPrefix} {tour.daysUntil} {t.hero.countdownDays}
                        </span>
                      </div>
                    )}

                    {/* Body */}
                    <div className="p-5 space-y-4">
                      <div>
                        <div className="text-xs text-slate-500 flex items-center gap-1.5">
                          <span>{tour.durationLabel[lang]}</span>
                          <span aria-hidden="true">·</span>
                          <span>{tour.regionLabel[lang]}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900 mt-1 leading-snug">
                          {tour.title[lang]}
                        </h3>
                        <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                          {tour.description[lang]}
                        </p>
                      </div>

                      {/* Pricing Split: Single vs Group 6+ */}
                      <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100">
                        <div>
                          <div className="text-xs text-slate-500">{t.catalog.priceSingle}</div>
                          <div className="text-base font-bold text-slate-900 font-mono tabular-nums mt-0.5">
                            {tour.priceSingle.toLocaleString('ru-RU')} {t.catalog.som}
                          </div>
                        </div>
                        <div>
                          <div className="text-xs text-cyan-800 font-medium flex items-center gap-1">
                            <Users className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t.catalog.priceGroup6}</span>
                          </div>
                          <div className="text-base font-bold text-cyan-800 font-mono tabular-nums mt-0.5">
                            {tour.priceGroup6.toLocaleString('ru-RU')} {t.catalog.som}
                          </div>
                        </div>
                      </div>

                      {/* Upcoming Dates & Locations */}
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-slate-700">
                          {t.catalog.nearestDates}
                        </div>
                        <ul className="space-y-1 text-xs text-slate-600">
                          {tour.primaryDates[lang].map((line) => (
                            <li key={line} className="leading-snug">
                              • {line}
                            </li>
                          ))}
                          {isExpanded &&
                            extraList.map((line) => (
                              <li key={line} className="leading-snug text-cyan-900 font-medium">
                                • {line}
                              </li>
                            ))}
                        </ul>

                        {extraList.length > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(tour.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-800 hover:text-cyan-950 cursor-pointer pt-1"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.catalog.hideDates}</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>
                                  {t.catalog.moreDatesPrefix} +{extraList.length}
                                </span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-5 pb-5 pt-2 space-y-3">
                    <div className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{t.catalog.includedLabel}</span>{' '}
                      {tour.included[lang]}
                    </div>
                    <button
                      type="button"
                      onClick={() => onBookTour(tour)}
                      className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors cursor-pointer"
                    >
                      {t.catalog.wantTour}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
