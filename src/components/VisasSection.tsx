import { Clock, FileCheck2 } from 'lucide-react';
import type { Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import { VISAS_DATA, type VisaItem } from '../data/concertsAndVisas';

interface VisasSectionProps {
  lang: Lang;
  t: TranslationBundle;
  onApplyVisa: (visa: VisaItem) => void;
}

export function VisasSection({ lang, t, onApplyVisa }: VisasSectionProps) {
  return (
    <section id="visas" className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold text-cyan-800 tracking-wide">
            {t.visas.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            {t.visas.title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.visas.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {VISAS_DATA.map((visa) => (
            <article
              key={visa.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col justify-between gap-4 hover:border-cyan-700/50 transition-colors"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
                  <span className="font-mono text-xs font-bold text-cyan-800">
                    {visa.countryCode}
                  </span>
                  <span className="text-xs text-slate-500">{visa.serviceFeeLabel[lang]}</span>
                </div>

                <div>
                  <h3 className="text-lg font-bold text-slate-900">{visa.title[lang]}</h3>
                  <p className="text-xs font-medium text-amber-700 mt-0.5">{visa.visaType[lang]}</p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-600">
                  <Clock className="w-3.5 h-3.5 text-cyan-700 shrink-0" aria-hidden="true" />
                  <span>
                    {t.visas.processingLabel} <strong>{visa.processingTime[lang]}</strong>
                  </span>
                </div>

                <ul className="space-y-1.5 text-xs text-slate-600 leading-snug">
                  {visa.highlights[lang].map((line) => (
                    <li key={line}>• {line}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="text-[11px] text-slate-500 leading-snug">
                  <span className="font-semibold text-slate-700">{t.visas.forConcertsLabel}</span>{' '}
                  {visa.forConcerts}
                </div>
                <button
                  type="button"
                  onClick={() => onApplyVisa(visa)}
                  className="w-full py-2.5 px-3 text-xs font-semibold text-cyan-900 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 rounded-xl transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <FileCheck2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.visas.applyBtn}</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
