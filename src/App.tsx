import { useMemo, useState } from 'react';
import { COMPANY_CONFIG, type InstagramVideoItem, type Lang } from './config/asylTourConfig';
import { TRANSLATIONS } from './data/translations';
import {
  CONCERTS_DATA,
  type ConcertArtistItem,
  type ConcertDateEntry,
  type VisaItem,
} from './data/concertsAndVisas';
import {
  TOURS_DATA,
  type FlightRouteItem,
  type MonthKey,
  type RegionKey,
  type SpecialProjectItem,
  type TourItem,
} from './data/toursData';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ConcertsSection } from './components/ConcertsSection';
import { VisasSection } from './components/VisasSection';
import { SearchAndSpecials, type SearchFilterState } from './components/SearchAndSpecials';
import { TourCatalog } from './components/TourCatalog';
import { ReelsShowcase } from './components/ReelsShowcase';
import { FlightsAndTransfers } from './components/FlightsAndTransfers';
import { TourWizard } from './components/TourWizard';
import { BookingModal, type BookingModalPayload } from './components/BookingModal';
import { AiAssistantWidget } from './components/AiAssistantWidget';
import { Footer } from './components/Footer';

const DEFAULT_FILTERS: SearchFilterState = {
  region: 'all',
  month: 'all',
  duration: 'all',
  format: 'all',
  tourists: 2,
};

export default function App() {
  const [lang, setLang] = useState<Lang>('ru');
  const [filters, setFilters] = useState<SearchFilterState>(DEFAULT_FILTERS);
  const [bookingPayload, setBookingPayload] = useState<BookingModalPayload | null>(null);
  const [aiChatOpen, setAiChatOpen] = useState(false);

  const t = TRANSLATIONS[lang];

  const upcomingConcerts = useMemo(
    () => [...CONCERTS_DATA].sort((a, b) => a.daysUntilNext - b.daysUntilNext).slice(0, 6),
    [],
  );

  const filteredTours = useMemo(() => {
    return TOURS_DATA.filter((tour) => {
      if (filters.region !== 'all' && tour.region !== filters.region) return false;
      if (filters.month !== 'all' && !tour.months.includes(filters.month)) return false;
      if (filters.duration !== 'all' && tour.durationBucket !== filters.duration) return false;
      if (filters.format !== 'all' && !tour.formats.includes(filters.format)) return false;
      return true;
    });
  }, [filters]);

  const handleBookConcert = (concert: ConcertArtistItem, preselectedDate?: ConcertDateEntry) => {
    const concertOptions = concert.dates.map((d) => ({
      id: d.id,
      label: `${d.dateText[lang]} — ${d.cityCountry[lang]} (${d.venue})`,
    }));
    setBookingPayload({
      subject: `${concert.artist} — ${concert.tourName} (${t.concerts.packageFrom} $${concert.packageFromUsd})`,
      concertOptions,
      defaultSelectedOptionId: preselectedDate?.id ?? concert.dates[0]?.id,
      defaultNeedVisa: preselectedDate?.region !== 'local',
      defaultPeople: filters.tourists,
    });
  };

  const handleApplyVisa = (visa: VisaItem) => {
    setBookingPayload({
      subject: `${t.nav.visas}: ${visa.title[lang]} (${visa.visaType[lang]})`,
      defaultNeedVisa: true,
      defaultPeople: 1,
    });
  };

  const handleBookTour = (tour: TourItem) => {
    setBookingPayload({
      subject: `${tour.title[lang]} (${tour.durationLabel[lang]})`,
      defaultPeople: filters.tourists,
    });
  };

  const handleBookSpecial = (project: SpecialProjectItem) => {
    setBookingPayload({
      subject: `${project.title[lang]} — ${project.priceLabel[lang]}`,
      defaultPeople: filters.tourists,
    });
  };

  const handleBookFromReel = (reel: InstagramVideoItem) => {
    if (reel.linkedConcertId) {
      const concert = CONCERTS_DATA.find((c) => c.id === reel.linkedConcertId);
      if (concert) {
        handleBookConcert(concert, concert.dates[0]);
        return;
      }
    }
    if (reel.linkedTourId) {
      const linked = TOURS_DATA.find((item) => item.id === reel.linkedTourId);
      if (linked) {
        handleBookTour(linked);
        return;
      }
    }
    setBookingPayload({
      subject: reel.title[lang],
      defaultPeople: filters.tourists,
    });
  };

  const handleBookFlight = (flight: FlightRouteItem) => {
    setBookingPayload({
      subject: `${flight.code}: ${flight.city[lang]} (${flight.country[lang]}) — ~$${flight.priceUsd}`,
      defaultPeople: 1,
    });
  };

  const handleBookTransfer = (summary: string, date: string, passengers: number) => {
    setBookingPayload({
      subject: summary,
      defaultDate: date,
      defaultPeople: passengers,
    });
  };

  const handleWizardSubmit = (summaryText: string, guestCount: number) => {
    setBookingPayload({
      subject: summaryText,
      defaultPeople: guestCount,
    });
  };

  const handleOpenWizardOrBooking = () => {
    const el = document.getElementById('wizard');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      setBookingPayload({
        subject: `${COMPANY_CONFIG.brandFullRu} — ${t.nav.pickTour}`,
        defaultPeople: 2,
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        lang={lang}
        onChangeLang={setLang}
        t={t}
        onOpenWizardOrBooking={handleOpenWizardOrBooking}
      />

      <main className="flex-1">
        <HeroSection
          lang={lang}
          t={t}
          upcomingConcerts={upcomingConcerts}
          onOpenAiChat={() => setAiChatOpen(true)}
          onSelectConcertForBooking={handleBookConcert}
        />

        <ConcertsSection lang={lang} t={t} onBookConcert={handleBookConcert} />

        <VisasSection lang={lang} t={t} onApplyVisa={handleApplyVisa} />

        <SearchAndSpecials
          lang={lang}
          t={t}
          filters={filters}
          onChangeFilters={setFilters}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onBookSpecial={handleBookSpecial}
        />

        <TourCatalog
          lang={lang}
          t={t}
          tours={filteredTours}
          filters={filters}
          onChangeRegion={(region: RegionKey | 'all') =>
            setFilters((prev) => ({ ...prev, region }))
          }
          onChangeMonth={(month: MonthKey | 'all') =>
            setFilters((prev) => ({ ...prev, month }))
          }
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onBookTour={handleBookTour}
        />

        <ReelsShowcase lang={lang} t={t} onBookFromReel={handleBookFromReel} />

        <FlightsAndTransfers
          lang={lang}
          t={t}
          onBookFlight={handleBookFlight}
          onBookTransfer={handleBookTransfer}
        />

        <TourWizard lang={lang} t={t} onSubmitWizard={handleWizardSubmit} />
      </main>

      <Footer lang={lang} t={t} />

      <BookingModal
        payload={bookingPayload}
        t={t}
        onClose={() => setBookingPayload(null)}
      />

      <AiAssistantWidget
        lang={lang}
        t={t}
        isOpen={aiChatOpen}
        onToggle={setAiChatOpen}
        onOpenBookingFromChat={() =>
          setBookingPayload({
            subject: `${COMPANY_CONFIG.brandFullRu} — ${t.aiChat.bookFromChat}`,
            defaultPeople: filters.tourists,
          })
        }
      />
    </div>
  );
}
