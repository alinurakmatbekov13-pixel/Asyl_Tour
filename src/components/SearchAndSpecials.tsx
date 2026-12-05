import { useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw, Search } from 'lucide-react';
import type { Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import {
  SPECIAL_PROJECTS,
  type DurationBucket,
  type FormatKey,
  type MonthKey,
  type RegionKey,
  type SpecialProjectItem,
} from '../data/toursData';

export interface SearchFilterState {
  region: RegionKey | 'all';
  month: MonthKey | 'all';
  duration: DurationBucket | 'all';
  format: FormatKey | 'all';
  tourists: number;
}

interface SearchAndSpecialsProps {
  lang: Lang;
  t: TranslationBundle;
  filters: SearchFilterState;
  onChangeFilters: (next: SearchFilterState) => void;
  onResetFilters: () => void;
  onBookSpecial: (project: SpecialProjectItem) => void;
}

export function SearchAndSpecials({
  lang,
  t,
  filters,
  onChangeFilters,
  onResetFilters,
  onBookSpecial,
}: SearchAndSpecialsProps) {
  const [slideIndex, setSlideIndex] = useState(0);

  const totalSlides = SPECIAL_PROJECTS.length;
  const activeProject = SPECIAL_PROJECTS[slideIndex];

  const handleFindClick = () => {
    const el = document.getElementById('catalog');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const prevSlide = () => {
    setSlideIndex((prev) => (prev === 0 ? totalSlides - 1 : prev - 1));
  };

  const nextSlide = () => {
    setSlideIndex((prev) => (prev === totalSlides - 1 ? 0 : prev + 1));
  };

  const monthKeys: MonthKey[] = ['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'];

  return (
    <section className="py-10 sm:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Online Tour Search Panel */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <h2 className="text-base sm:text-lg font-bold text-slate-900 flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-700" aria-hidden="true" />
              <span>{t.search.heading}</span>
            </h2>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-cyan-800 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.search.resetBtn}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 items-end">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                {t.search.destinationLabel}
              </label>
              <select
                value={filters.region}
                onChange={(e) =>
                  onChangeFilters({ ...filters, region: e.target.value as RegionKey | 'all' })
                }
                className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
              >
                <option value="all">{t.search.allDestinations}</option>
                <option value="near_bishkek">{t.catalog.regions.near_bishkek}</option>
                <option value="issyk_kul">{t.catalog.regions.issyk_kul}</option>
                <option value="highlands">{t.catalog.regions.highlands}</option>
                <option value="abroad">{t.catalog.regions.abroad}</option>
                <option value="events">{t.catalog.regions.events}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                {t.search.dateLabel}
              </label>
              <select
                value={filters.month}
                onChange={(e) =>
                  onChangeFilters({ ...filters, month: e.target.value as MonthKey | 'all' })
                }
                className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
              >
                <option value="all">{t.search.allMonths}</option>
                {monthKeys.map((m) => (
                  <option key={m} value={m}>
                    {t.catalog.months[m]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                {t.search.durationLabel}
              </label>
              <select
                value={filters.duration}
                onChange={(e) =>
                  onChangeFilters({ ...filters, duration: e.target.value as DurationBucket | 'all' })
                }
                className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
              >
                <option value="all">{t.search.allDurations}</option>
                <option value="1day">{t.search.dur1Day}</option>
                <option value="2-3days">{t.search.dur23Days}</option>
                <option value="4plus">{t.search.dur4Plus}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                {t.search.formatLabel}
              </label>
              <select
                value={filters.format}
                onChange={(e) =>
                  onChangeFilters({ ...filters, format: e.target.value as FormatKey | 'all' })
                }
                className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
              >
                <option value="all">{t.search.allFormats}</option>
                <option value="group">{t.search.fmtGroup}</option>
                <option value="private">{t.search.fmtPrivate}</option>
                <option value="active">{t.search.fmtActive}</option>
                <option value="resort">{t.search.fmtResort}</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1.5">
                {t.search.touristsLabel}
              </label>
              <input
                type="number"
                min={1}
                max={30}
                value={filters.tourists}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    tourists: Math.max(1, Math.min(30, Number(e.target.value) || 1)),
                  })
                }
                className="w-full h-11 px-3 text-sm bg-white border border-slate-300 rounded-xl text-slate-900 tabular-nums focus:outline-none focus:border-cyan-700"
              />
            </div>

            <div>
              <button
                type="button"
                onClick={handleFindClick}
                className="w-full h-11 px-4 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                {t.search.findBtn}
              </button>
            </div>
          </div>
        </div>

        {/* Special Projects Carousel ("Нет в поиске? Есть у нас") */}
        <div id="specials" className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-cyan-800 tracking-wide">
                {t.specials.eyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                {t.specials.title}
              </h2>
              <p className="text-sm sm:text-base text-slate-600 mt-1">
                {t.specials.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                {String(slideIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={prevSlide}
                  aria-label={t.specials.prev}
                  className="w-10 h-10 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 inline-flex items-center justify-center text-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  aria-label={t.specials.next}
                  className="w-10 h-10 rounded-xl border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 inline-flex items-center justify-center text-slate-700 cursor-pointer transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 bg-slate-900 text-white rounded-2xl overflow-hidden border border-slate-800">
            <div className="lg:col-span-6 relative h-64 sm:h-80 lg:h-auto min-h-[280px]">
              <img
                src={activeProject.image}
                alt={activeProject.title[lang]}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/70 via-slate-950/20 to-transparent" />
            </div>

            <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-medium text-amber-300">
                  <span>{activeProject.tag[lang]}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{activeProject.duration[lang]}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-balance">
                  {activeProject.title[lang]}
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {activeProject.subtitle[lang]}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-400 block">{t.hero.fromPrice}</span>
                  <span className="text-xl sm:text-2xl font-bold text-white font-mono tabular-nums">
                    {activeProject.priceLabel[lang]}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => onBookSpecial(activeProject)}
                  className="px-5 py-3 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t.specials.bookProject}
                </button>
              </div>
            </div>
          </div>

          {/* Direct Slide Selector Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
            {SPECIAL_PROJECTS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSlideIndex(idx)}
                className={`text-left px-3 py-2.5 rounded-xl border transition-colors cursor-pointer ${
                  idx === slideIndex
                    ? 'bg-cyan-50 border-cyan-700 text-cyan-950'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-white'
                }`}
              >
                <div className="text-[11px] font-mono tabular-nums text-slate-500">
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="text-xs font-semibold truncate mt-0.5">{item.title[lang]}</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
