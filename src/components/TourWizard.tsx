import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
import type { Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import { TOURS_DATA, type MonthKey } from '../data/toursData';

interface TourWizardProps {
  lang: Lang;
  t: TranslationBundle;
  onSubmitWizard: (summaryText: string, guestCount: number) => void;
}

const SEASON_MONTHS: MonthKey[] = ['dec', 'jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug'];

export function TourWizard({ lang, t, onSubmitWizard }: TourWizardProps) {
  const [step, setStep] = useState(1);
  const [where, setWhere] = useState(t.wizard.steps.whereOptions[0].id);
  const [format, setFormat] = useState(t.wizard.steps.formatOptions[0].id);
  const [duration, setDuration] = useState(t.wizard.steps.durationOptions[1].id);
  const [month, setMonth] = useState<MonthKey>('jun');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [tier, setTier] = useState(t.wizard.steps.tierOptions[1].id);

  const totalSteps = 5;

  const whereObj =
    t.wizard.steps.whereOptions.find((o) => o.id === where) ?? t.wizard.steps.whereOptions[0];
  const formatObj =
    t.wizard.steps.formatOptions.find((o) => o.id === format) ?? t.wizard.steps.formatOptions[0];
  const durationObj =
    t.wizard.steps.durationOptions.find((o) => o.id === duration) ??
    t.wizard.steps.durationOptions[0];
  const tierObj =
    t.wizard.steps.tierOptions.find((o) => o.id === tier) ?? t.wizard.steps.tierOptions[0];

  const matchedTours = TOURS_DATA.filter((tour) => tour.region === where).slice(0, 3);
  const recommendations = matchedTours.length > 0 ? matchedTours : TOURS_DATA.slice(0, 3);

  const handleFinish = () => {
    const summary = [
      `${whereObj.label}`,
      `${formatObj.label}`,
      `${durationObj.label} (${t.catalog.months[month]})`,
      `${adults} + ${children}`,
      `${tierObj.label}`,
    ].join(' · ');
    onSubmitWizard(summary, adults + children);
  };

  const resetWizard = () => {
    setStep(1);
    setWhere(t.wizard.steps.whereOptions[0].id);
    setFormat(t.wizard.steps.formatOptions[0].id);
    setDuration(t.wizard.steps.durationOptions[1].id);
    setMonth('jun');
    setAdults(2);
    setChildren(0);
    setTier(t.wizard.steps.tierOptions[1].id);
  };

  return (
    <section id="wizard" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-xs font-semibold text-cyan-800 tracking-wide">
            {t.wizard.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            {t.wizard.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.wizard.subtitle}</p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-6">
          {/* Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600">
              <span className="font-mono tabular-nums">
                {t.wizard.stepOf} {step} / {totalSteps}
              </span>
              <button
                type="button"
                onClick={resetWizard}
                className="inline-flex items-center gap-1 text-slate-500 hover:text-slate-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.wizard.restart}</span>
              </button>
            </div>
            <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyan-800 transition-all duration-200"
                style={{ width: `${(step / totalSteps) * 100}%` }}
              />
            </div>
          </div>

          {/* Step 1: Where */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">{t.wizard.steps.whereTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.wizard.steps.whereOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWhere(opt.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      where === opt.id
                        ? 'bg-white border-cyan-700 ring-1 ring-cyan-700'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{opt.label}</span>
                      {where === opt.id && (
                        <Check className="w-4 h-4 text-cyan-800 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Format */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900">{t.wizard.steps.formatTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.wizard.steps.formatOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFormat(opt.id)}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      format === opt.id
                        ? 'bg-white border-cyan-700 ring-1 ring-cyan-700'
                        : 'bg-white border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-bold text-slate-900">{opt.label}</span>
                      {format === opt.id && (
                        <Check className="w-4 h-4 text-cyan-800 shrink-0" aria-hidden="true" />
                      )}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Duration & Season */}
          {step === 3 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-slate-900">{t.wizard.steps.durationTitle}</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {t.wizard.steps.durationOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDuration(opt.id)}
                    className={`p-3.5 rounded-xl border text-left text-sm font-semibold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                      duration === opt.id
                        ? 'bg-white border-cyan-700 text-cyan-950 ring-1 ring-cyan-700'
                        : 'bg-white border-slate-200 text-slate-800 hover:border-slate-300'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {duration === opt.id && (
                      <Check className="w-4 h-4 text-cyan-800 shrink-0" aria-hidden="true" />
                    )}
                  </button>
                ))}
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  {t.wizard.steps.seasonLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SEASON_MONTHS.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMonth(m)}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                        month === m
                          ? 'bg-amber-50 border-amber-500 text-amber-900'
                          : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                      }`}
                    >
                      {t.catalog.months[m]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Travelers & Tier */}
          {step === 4 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-slate-900">{t.wizard.steps.travelersTitle}</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800">
                    {t.wizard.steps.adultsLabel}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.max(1, v - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-mono font-bold tabular-nums w-6 text-center">
                      {adults}
                    </span>
                    <button
                      type="button"
                      onClick={() => setAdults((v) => Math.min(20, v + 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="bg-white border border-slate-200 rounded-xl p-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800">
                    {t.wizard.steps.childrenLabel}
                  </span>
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.max(0, v - 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                    >
                      −
                    </button>
                    <span className="font-mono font-bold tabular-nums w-6 text-center">
                      {children}
                    </span>
                    <button
                      type="button"
                      onClick={() => setChildren((v) => Math.min(15, v + 1))}
                      className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-slate-200 font-bold cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-slate-700">
                  {t.wizard.steps.tierLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {t.wizard.steps.tierOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setTier(opt.id)}
                      className={`p-3.5 rounded-xl border text-left cursor-pointer ${
                        tier === opt.id
                          ? 'bg-white border-cyan-700 ring-1 ring-cyan-700'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="text-sm font-bold text-slate-900">{opt.label}</div>
                      <div className="text-xs text-slate-600 mt-1">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 5: Summary & Recommended Tours */}
          {step === 5 && (
            <div className="space-y-5">
              <h3 className="text-lg font-bold text-slate-900">{t.wizard.steps.summaryTitle}</h3>

              <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-100 text-sm">
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{t.wizard.steps.summaryDirection}</span>
                  <span className="font-semibold text-slate-900 text-right">{whereObj.label}</span>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{t.wizard.steps.summaryFormat}</span>
                  <span className="font-semibold text-slate-900 text-right">{formatObj.label}</span>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{t.wizard.steps.summaryDuration}</span>
                  <span className="font-semibold text-slate-900 text-right">
                    {durationObj.label} · {t.catalog.months[month]}
                  </span>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{t.wizard.steps.summaryTravelers}</span>
                  <span className="font-semibold text-slate-900 font-mono tabular-nums text-right">
                    {adults} + {children}
                  </span>
                </div>
                <div className="px-4 py-2.5 flex justify-between gap-4">
                  <span className="text-slate-500">{t.wizard.steps.summaryTier}</span>
                  <span className="font-semibold text-slate-900 text-right">{tierObj.label}</span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-slate-700">
                  {t.wizard.steps.recommendedToursTitle}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {recommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="bg-white border border-slate-200 rounded-xl p-3.5 flex flex-col justify-between gap-2"
                    >
                      <div className="text-xs font-bold text-slate-900 leading-snug">
                        {rec.title[lang]}
                      </div>
                      <div className="text-xs font-mono font-bold text-cyan-800 tabular-nums">
                        {t.hero.fromPrice} {rec.priceSingle.toLocaleString('ru-RU')} {t.catalog.som}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Wizard Navigation Footer */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
              className="px-4 py-2.5 text-sm font-semibold rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
            >
              {t.wizard.back}
            </button>

            {step < totalSteps ? (
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                className="px-6 py-2.5 text-sm font-semibold rounded-xl bg-cyan-800 hover:bg-cyan-900 text-white cursor-pointer"
              >
                {t.wizard.next}
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="px-6 py-2.5 text-sm font-semibold rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 cursor-pointer"
              >
                {t.wizard.submitSummary}
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
