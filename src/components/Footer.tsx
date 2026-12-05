import { Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG, type Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  lang: Lang;
  t: TranslationBundle;
}

export function Footer({ lang, t }: FooterProps) {
  return (
    <footer id="contacts" className="bg-slate-900 text-slate-300 pt-12 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {/* Brand & Summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-3 text-white">
              <BrandLogo sizeClass="w-10 h-10" />
              <div>
                <div className="text-lg font-bold tracking-tight">
                  {lang === 'ru' ? COMPANY_CONFIG.brandFullRu : COMPANY_CONFIG.brandNameIntl}
                </div>
                <div className="text-xs text-slate-400">{COMPANY_CONFIG.city[lang]}</div>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-md">{t.footer.about}</p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={COMPANY_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-xl transition-colors"
              >
                <Instagram className="w-4 h-4 text-amber-400" aria-hidden="true" />
                <span>{t.footer.instagramBtn}</span>
              </a>
              <a
                href={COMPANY_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.footer.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">{t.footer.navTitle}</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#concerts" className="hover:text-white transition-colors">
                  {t.nav.concerts}
                </a>
              </li>
              <li>
                <a href="#visas" className="hover:text-white transition-colors">
                  {t.nav.visas}
                </a>
              </li>
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  {t.nav.domestic}
                </a>
              </li>
              <li>
                <a href="#reels" className="hover:text-white transition-colors">
                  {t.nav.reels}
                </a>
              </li>
              <li>
                <a href="#flights-transfers" className="hover:text-white transition-colors">
                  {t.nav.flightsTransfers}
                </a>
              </li>
              <li>
                <a href="#wizard" className="hover:text-white transition-colors">
                  {t.nav.pickTour}
                </a>
              </li>
            </ul>
          </div>

          {/* Bishkek Office Contacts */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-sm font-bold text-white">{t.footer.contactsTitle}</h3>
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span className="leading-relaxed">{COMPANY_CONFIG.address[lang]}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-1 tabular-nums">
                  <a href={`tel:+${COMPANY_CONFIG.whatsappPhoneRaw}`} className="hover:text-white">
                    {COMPANY_CONFIG.whatsappPhoneDisplay}
                  </a>
                  <span className="text-slate-600" aria-hidden="true">/</span>
                  <span>{COMPANY_CONFIG.phoneSecondary}</span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" aria-hidden="true" />
                <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-white">
                  {COMPANY_CONFIG.email}
                </a>
              </li>
              <li className="text-xs text-slate-400 pt-1">
                <span className="font-semibold text-slate-300">{t.footer.hoursLabel}:</span>{' '}
                {COMPANY_CONFIG.workingHours[lang]}
              </li>
            </ul>
          </div>
        </div>

        {/* Legal Concert Disclaimer */}
        <div className="p-4 rounded-xl bg-slate-800/70 border border-slate-800 text-xs text-slate-400 leading-relaxed">
          {COMPANY_CONFIG.concertDisclaimer[lang]}
        </div>

        <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>{t.footer.copyright}</span>
          <span>{COMPANY_CONFIG.shortAddress[lang]}</span>
        </div>
      </div>
    </footer>
  );
}
