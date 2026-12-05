import { useMemo, useState } from 'react';
import { Calendar, ChevronDown, ChevronUp, Info, MapPin, Music, Search, Ticket, X } from 'lucide-react';
import { COMPANY_CONFIG, type Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import {
  CONCERTS_DATA,
  type ConcertArtistItem,
  type ConcertDateEntry,
  type ConcertMonthKey,
  type ConcertRegionKey,
} from '../data/concertsAndVisas';

interface ConcertsSectionProps {
  lang: Lang;
  t: TranslationBundle;
  onBookConcert: (concert: ConcertArtistItem, preselectedDate?: ConcertDateEntry) => void;
}

const REGION_KEYS: ConcertRegionKey[] = ['all', 'local', 'asia', 'europe', 'americas_oceania'];
const MONTH_KEYS: ConcertMonthKey[] = [
  'all',
  '2026-12',
  '2027-01',
  '2027-02',
  '2027-03',
  '2027-04',
  '2027-05',
  '2027-06',
  '2027-07',
];

function ConcertThumb({
  src,
  alt,
  initials,
  tone,
}: {
  src: string;
  alt: string;
  initials: string;
  tone: ConcertArtistItem['accentTone'];
}) {
  const [failed, setFailed] = useState(false);
  const bgClass =
    tone === 'amber'
      ? 'bg-amber-900 text-amber-100'
      : tone === 'turquoise'
        ? 'bg-cyan-900 text-cyan-100'
        : 'bg-slate-900 text-slate-100';

  if (failed || !src) {
    return (
      <div
        className={`w-14 h-14 rounded-xl shrink-0 flex items-center justify-center font-bold text-sm tracking-tight ${bgClass}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-slate-900">
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-slate-950/25" />
      <span className="absolute bottom-1 right-1 text-[10px] font-bold font-mono text-white/95 bg-slate-950/75 px-1 py-0.5 rounded">
        {initials}
      </span>
    </div>
  );
}

function ConcertCardCover({
  artist,
  lang,
  t,
}: {
  artist: ConcertArtistItem;
  lang: Lang;
  t: TranslationBundle;
}) {
  const [failed, setFailed] = useState(false);
  const fallbackBg =
    artist.accentTone === 'amber'
      ? 'from-amber-950 via-slate-900 to-slate-950'
      : artist.accentTone === 'turquoise'
        ? 'from-cyan-950 via-slate-900 to-slate-950'
        : 'from-slate-800 via-slate-900 to-slate-950';

  return (
    <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
      {!failed ? (
        <img
          src={artist.coverImage}
          alt={`${artist.artist} — ${artist.tourName}`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div
          className={`w-full h-full bg-gradient-to-br ${fallbackBg} flex items-center justify-center`}
        >
          <span className="text-4xl font-bold tracking-tight text-white/25 font-mono">
            {artist.artistInitials}
          </span>
        </div>
      )}

      {/* Scrim for guaranteed legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/40 to-slate-950/20" />

      {/* Top row: Region · Genre + Countdown */}
      <div className="absolute top-3.5 left-4 right-4 flex items-center justify-between gap-2 text-xs">
        <span className="text-white/90 font-medium truncate drop-shadow-xs">
          {artist.regionLabel[lang]} · {artist.genreTag[lang]}
        </span>
        <span className="font-mono tabular-nums font-semibold text-amber-300 shrink-0 bg-slate-950/65 px-2 py-0.5 rounded-md backdrop-blur-xs">
          {t.hero.countdownPrefix} {artist.daysUntilNext} {t.hero.countdownDays}
        </span>
      </div>

      {/* Bottom row: Monogram Emblem + Artist Name & Tour */}
      <div className="absolute bottom-3.5 left-4 right-4 flex items-end gap-3">
        <div className="w-11 h-11 rounded-full bg-white/15 border border-white/30 backdrop-blur-sm flex items-center justify-center text-white font-bold text-xs font-mono tracking-tight shrink-0">
          {artist.artistInitials}
        </div>
        <div className="min-w-0">
          <h3 className="text-xl font-bold text-white leading-tight truncate">
            {artist.artist}
          </h3>
          <p className="text-xs sm:text-sm font-medium text-cyan-200 truncate">
            {artist.tourName}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ConcertsSection({ lang, t, onBookConcert }: ConcertsSectionProps) {
  const [regionFilter, setRegionFilter] = useState<ConcertRegionKey>('all');
  const [monthFilter, setMonthFilter] = useState<ConcertMonthKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedArtists, setExpandedArtists] = useState<Record<string, boolean>>({});

  const topSixConcerts = useMemo(
    () => [...CONCERTS_DATA].sort((a, b) => a.daysUntilNext - b.daysUntilNext).slice(0, 6),
    [],
  );

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredConcerts = useMemo(() => {
    return CONCERTS_DATA.filter((artist) => {
      const matchingDates = artist.dates.filter((d) => {
        const regionOk = regionFilter === 'all' || d.region === regionFilter;
        const monthOk = monthFilter === 'all' || d.month === monthFilter;
        return regionOk && monthOk;
      });
      if (matchingDates.length === 0) return false;

      if (!normalizedQuery) return true;

      const artistMatch =
        artist.artist.toLowerCase().includes(normalizedQuery) ||
        artist.tourName.toLowerCase().includes(normalizedQuery) ||
        artist.genreTag[lang].toLowerCase().includes(normalizedQuery) ||
        artist.regionLabel[lang].toLowerCase().includes(normalizedQuery);

      if (artistMatch) return true;

      return matchingDates.some(
        (d) =>
          d.cityCountry[lang].toLowerCase().includes(normalizedQuery) ||
          d.venue.toLowerCase().includes(normalizedQuery) ||
          d.dateText[lang].toLowerCase().includes(normalizedQuery),
      );
    });
  }, [regionFilter, monthFilter, normalizedQuery, lang]);

  const toggleExpand = (artistId: string) => {
    setExpandedArtists((prev) => ({ ...prev, [artistId]: !prev[artistId] }));
  };

  const resetFilters = () => {
    setRegionFilter('all');
    setMonthFilter('all');
    setSearchQuery('');
  };

  return (
    <section id="concerts" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Heading + Live Counter */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-amber-700 tracking-wide">
              {t.concerts.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              {t.concerts.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.concerts.subtitle}</p>
          </div>

          <div className="text-xs sm:text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 px-3.5 py-2 rounded-xl tabular-nums">
            {t.concerts.counterPrefix}{' '}
            <span className="font-bold text-cyan-800">{CONCERTS_DATA.length}</span>{' '}
            <span aria-hidden="true">·</span>{' '}
            <span className="text-slate-500">{t.concerts.updatedLabel}</span>
          </div>
        </div>

        {/* Top 6 Upcoming Concerts Showcase */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {t.concerts.topShowcaseTitle}
              </h3>
              <p className="text-xs sm:text-sm text-slate-500">{t.concerts.topShowcaseSubtitle}</p>
            </div>
            <Music className="w-5 h-5 text-amber-600 shrink-0" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {topSixConcerts.map((item) => {
              const firstDate = item.dates[0];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onBookConcert(item, firstDate)}
                  className="text-left bg-white border border-slate-200 hover:border-cyan-700/60 rounded-xl p-4 transition-colors flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-start gap-3">
                    <ConcertThumb
                      src={item.coverImage}
                      alt={item.artist}
                      initials={item.artistInitials}
                      tone={item.accentTone}
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-medium text-slate-500 truncate">
                          {item.regionLabel[lang]}
                        </span>
                        <span className="font-mono tabular-nums font-semibold text-amber-700 shrink-0">
                          {t.hero.countdownPrefix} {item.daysUntilNext} {t.hero.countdownDays}
                        </span>
                      </div>
                      <div className="text-sm sm:text-base font-bold text-slate-900 leading-snug line-clamp-2">
                        {item.artist} — <span className="font-semibold text-slate-700">{item.tourName}</span>
                      </div>
                      <div className="text-xs text-slate-600 truncate">
                        {firstDate.dateText[lang]} · {firstDate.cityCountry[lang]}
                      </div>
                      <div className="text-xs text-slate-500 truncate">{firstDate.venue}</div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-cyan-800 tabular-nums">
                      {t.concerts.packageFrom} ${item.packageFromUsd}
                    </span>
                    <span className="font-semibold text-cyan-800">{t.concerts.wantConcert} →</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filters: Search + Regions + Months */}
        <div className="space-y-3">
          <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
            <div className="flex flex-wrap items-center gap-1.5 bg-slate-50 p-1.5 rounded-xl border border-slate-200">
              {REGION_KEYS.map((key) => {
                const active = regionFilter === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setRegionFilter(key)}
                    className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-cyan-800 text-white'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white'
                    }`}
                  >
                    {t.concerts.regions[key]}
                  </button>
                );
              })}
            </div>

            <div className="relative lg:w-80 xl:w-96">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.concerts.searchPlaceholder}
                aria-label={t.concerts.searchPlaceholder}
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-slate-50 border border-slate-200 focus:border-cyan-700 focus:bg-white rounded-xl outline-none transition-colors text-slate-900 placeholder:text-slate-400"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label={t.concerts.searchClear}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {MONTH_KEYS.map((mKey) => {
              const active = monthFilter === mKey;
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => setMonthFilter(mKey)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-amber-50 border-amber-500 text-amber-900 font-semibold'
                      : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                  }`}
                >
                  {t.concerts.months[mKey]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Artists Grid */}
        {filteredConcerts.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-10 text-center space-y-3">
            <h3 className="text-lg font-bold text-slate-900">{t.concerts.emptyTitle}</h3>
            <p className="text-sm text-slate-600">{t.concerts.emptyText}</p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl cursor-pointer"
            >
              {t.concerts.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredConcerts.map((artist) => {
              const matchingDates = artist.dates.filter((d) => {
                const rOk = regionFilter === 'all' || d.region === regionFilter;
                const mOk = monthFilter === 'all' || d.month === monthFilter;
                return rOk && mOk;
              });
              const isExpanded = Boolean(expandedArtists[artist.id]);
              const visibleCount = 4;
              const shownDates = isExpanded
                ? matchingDates
                : matchingDates.slice(0, visibleCount);
              const hiddenCount = Math.max(0, matchingDates.length - visibleCount);

              return (
                <article
                  key={artist.id}
                  className="group bg-slate-50 border border-slate-200 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-cyan-700/50 transition-colors"
                >
                  <div>
                    {/* Stage / Artist Visual Cover */}
                    <ConcertCardCover artist={artist} lang={lang} t={t} />

                    <div className="p-5 space-y-4">
                      {/* Package Anchor + Visa Hint */}
                      <div className="flex items-baseline justify-between gap-3 pb-3 border-b border-slate-200">
                        <div>
                          <span className="text-xs text-slate-500 block">
                            {t.concerts.packageFrom}
                          </span>
                          <span className="text-lg font-bold text-slate-900 font-mono tabular-nums">
                            ${artist.packageFromUsd}
                          </span>
                        </div>
                        <div className="text-right text-xs text-slate-600 max-w-[62%]">
                          <span className="font-semibold text-slate-700">
                            {t.concerts.visaHintLabel}{' '}
                          </span>
                          {artist.visaRequiredNote[lang]}
                        </div>
                      </div>

                      {/* Exact Dates, Cities & Venues */}
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-slate-700">
                          {t.concerts.scheduleTitle}
                        </div>
                        <ul className="space-y-2">
                          {shownDates.map((d) => (
                            <li
                              key={d.id}
                              className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs space-y-0.5"
                            >
                              <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                                <Calendar className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
                                <span className="tabular-nums">{d.dateText[lang]}</span>
                              </div>
                              <div className="flex items-start gap-1.5 text-slate-600">
                                <MapPin className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
                                <span>
                                  {d.cityCountry[lang]} · <span className="text-slate-500">{d.venue}</span>
                                </span>
                              </div>
                            </li>
                          ))}
                        </ul>

                        {hiddenCount > 0 && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(artist.id)}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-800 hover:text-cyan-950 cursor-pointer pt-1"
                          >
                            {isExpanded ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>{t.concerts.hideDates}</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                                <span>
                                  {t.concerts.moreDatesPrefix} +{hiddenCount}
                                </span>
                              </>
                            )}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Primary CTA */}
                  <div className="px-5 pb-5 pt-1">
                    <button
                      type="button"
                      onClick={() => onBookConcert(artist, matchingDates[0])}
                      className="w-full py-3 px-4 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Ticket className="w-4 h-4" aria-hidden="true" />
                      <span>{t.concerts.wantConcert}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* How It Works in 4 Steps */}
        <div className="pt-4 space-y-5">
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              {t.concerts.howItWorksTitle}
            </h3>
            <p className="text-sm text-slate-600 mt-1">{t.concerts.howItWorksSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {t.concerts.howSteps.map((st) => (
              <div
                key={st.num}
                className="bg-slate-50 border border-slate-200 rounded-2xl p-5 space-y-2"
              >
                <div className="font-mono text-sm font-bold text-cyan-800 tabular-nums">
                  {st.num}.
                </div>
                <h4 className="text-base font-bold text-slate-900">{st.title}</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Legal Concert Disclaimer */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl px-4 py-3.5 flex items-start gap-3 text-xs text-slate-600 leading-relaxed">
          <Info className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" aria-hidden="true" />
          <p>{COMPANY_CONFIG.concertDisclaimer[lang]}</p>
        </div>
      </div>
    </section>
  );
}
