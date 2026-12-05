import { useState } from 'react';
import { Car, Plane, Users } from 'lucide-react';
import type { Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import {
  FLIGHT_ROUTES,
  TRANSFER_ROUTES,
  VEHICLE_CLASSES,
  type FlightRouteItem,
  type VehicleClassKey,
} from '../data/toursData';

interface FlightsAndTransfersProps {
  lang: Lang;
  t: TranslationBundle;
  onBookFlight: (flight: FlightRouteItem) => void;
  onBookTransfer: (summary: string, date: string, passengers: number) => void;
}

export function FlightsAndTransfers({
  lang,
  t,
  onBookFlight,
  onBookTransfer,
}: FlightsAndTransfersProps) {
  const [routeId, setRouteId] = useState(TRANSFER_ROUTES[0].id);
  const [transferDate, setTransferDate] = useState('2026-12-15');
  const [passengers, setPassengers] = useState(2);
  const [vehicleClass, setVehicleClass] = useState<VehicleClassKey>('sedan');

  const activeRoute = TRANSFER_ROUTES.find((r) => r.id === routeId) ?? TRANSFER_ROUTES[0];

  // Auto-upgrade vehicle class if passengers exceed selected vehicle capacity
  const handlePassengerChange = (nextCount: number) => {
    const clamped = Math.max(1, Math.min(18, nextCount));
    setPassengers(clamped);
    if (clamped > 7) {
      setVehicleClass('sprinter');
    } else if (clamped > 3 && vehicleClass === 'sedan') {
      setVehicleClass('minivan');
    }
  };

  const handleVehicleSelect = (key: VehicleClassKey) => {
    setVehicleClass(key);
    const maxSeats = VEHICLE_CLASSES.find((v) => v.key === key)?.maxSeats ?? 18;
    if (passengers > maxSeats) {
      setPassengers(maxSeats);
    }
  };

  const totalPriceKgs = activeRoute.pricesKgs[vehicleClass];
  const perPersonKgs = Math.round(totalPriceKgs / Math.max(1, passengers));
  const selectedVehicleObj = VEHICLE_CLASSES.find((v) => v.key === vehicleClass) ?? VEHICLE_CLASSES[0];

  const handleSubmitTransfer = () => {
    const summary = `${activeRoute.label[lang]} · ${selectedVehicleObj.label[lang]} (${totalPriceKgs.toLocaleString('ru-RU')} ${t.catalog.som})`;
    onBookTransfer(summary, transferDate, passengers);
  };

  return (
    <section
      id="flights-transfers"
      className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Part 1: Flights from Bishkek (FRU) */}
        <div className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-cyan-800 tracking-wide">
              {t.flightsTransfers.flightsEyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              {t.flightsTransfers.flightsTitle}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">
              {t.flightsTransfers.flightsSubtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {FLIGHT_ROUTES.map((flight) => (
              <div
                key={flight.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-cyan-700/50 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono text-slate-500">
                    <span>{flight.code}</span>
                    <Plane className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">{flight.city[lang]}</h3>
                    <p className="text-xs text-slate-500">
                      {flight.country[lang]} · {t.flightsTransfers.fromBishkek}
                    </p>
                  </div>
                  <div className="text-xs text-slate-600 pt-1 space-y-0.5">
                    <div>{flight.duration[lang]}</div>
                    <div className="text-slate-500">{flight.frequency[lang]}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-3">
                  <div>
                    <span className="text-xs text-slate-500">{t.hero.fromPrice} </span>
                    <span className="text-lg font-bold text-slate-900 font-mono tabular-nums">
                      ${flight.priceUsd}
                    </span>
                    <div className="text-xs text-slate-500 font-mono tabular-nums">
                      ~{flight.priceKgs.toLocaleString('ru-RU')} {t.catalog.som}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onBookFlight(flight)}
                    className="w-full py-2 px-3 text-xs font-semibold text-cyan-900 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {t.flightsTransfers.requestTicket}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Interactive Transfer Calculator */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Controls */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-semibold text-amber-700 tracking-wide">
                  {t.flightsTransfers.transferEyebrow}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
                  {t.flightsTransfers.transferTitle}
                </h2>
                <p className="text-sm text-slate-600 mt-1.5">
                  {t.flightsTransfers.transferSubtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.flightsTransfers.routeLabel}
                  </label>
                  <select
                    value={routeId}
                    onChange={(e) => setRouteId(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
                  >
                    {TRANSFER_ROUTES.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.label[lang]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.flightsTransfers.dateLabel}
                  </label>
                  <input
                    type="date"
                    value={transferDate}
                    onChange={(e) => setTransferDate(e.target.value)}
                    className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {t.flightsTransfers.passengersLabel}
                  </label>
                  <div className="flex items-center h-11 bg-slate-50 border border-slate-300 rounded-xl px-2 justify-between">
                    <button
                      type="button"
                      onClick={() => handlePassengerChange(passengers - 1)}
                      className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                    >
                      −
                    </button>
                    <span className="text-sm font-bold text-slate-900 font-mono tabular-nums inline-flex items-center gap-1.5">
                      <Users className="w-4 h-4 text-cyan-700" aria-hidden="true" />
                      {passengers}
                    </span>
                    <button
                      type="button"
                      onClick={() => handlePassengerChange(passengers + 1)}
                      className="w-8 h-8 rounded-lg hover:bg-slate-200 text-slate-700 font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Vehicle Class Selector */}
              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  {t.flightsTransfers.vehicleLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {VEHICLE_CLASSES.map((vc) => {
                    const active = vehicleClass === vc.key;
                    const price = activeRoute.pricesKgs[vc.key];
                    return (
                      <button
                        key={vc.key}
                        type="button"
                        onClick={() => handleVehicleSelect(vc.key)}
                        className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex flex-col justify-between gap-2 ${
                          active
                            ? 'bg-cyan-50 border-cyan-700 text-slate-900'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold">{vc.label[lang]}</span>
                          <Car
                            className={`w-4 h-4 ${active ? 'text-cyan-800' : 'text-slate-400'}`}
                            aria-hidden="true"
                          />
                        </div>
                        <div className="text-xs text-slate-500 leading-snug">{vc.models[lang]}</div>
                        <div className="text-sm font-bold font-mono tabular-nums text-cyan-900">
                          {price.toLocaleString('ru-RU')} {t.catalog.som}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Live Calculation Summary */}
            <div className="lg:col-span-5 bg-slate-900 text-white rounded-2xl p-6 space-y-5">
              <div className="space-y-1 pb-4 border-b border-slate-800">
                <div className="text-xs text-cyan-300 font-medium">
                  {selectedVehicleObj.label[lang]} · {passengers} {t.flightsTransfers.seatsUnit}
                </div>
                <div className="text-base font-bold leading-snug">{activeRoute.label[lang]}</div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <div className="text-xs text-slate-400">{t.flightsTransfers.distanceLabel}</div>
                  <div className="font-mono font-semibold tabular-nums mt-0.5">
                    {activeRoute.distanceKm} km
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">{t.flightsTransfers.durationLabel}</div>
                  <div className="font-semibold mt-0.5">{activeRoute.durationText[lang]}</div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    {t.flightsTransfers.totalVehicleLabel}
                  </span>
                  <span className="text-2xl font-bold font-mono tabular-nums text-amber-300">
                    {totalPriceKgs.toLocaleString('ru-RU')} {t.catalog.som}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="text-xs text-slate-400">
                    {t.flightsTransfers.perPersonLabel}
                  </span>
                  <span className="text-base font-semibold font-mono tabular-nums text-white">
                    {perPersonKgs.toLocaleString('ru-RU')} {t.catalog.som}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSubmitTransfer}
                className="w-full py-3.5 px-5 text-sm font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 rounded-xl transition-colors cursor-pointer"
              >
                {t.flightsTransfers.bookTransferBtn}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
