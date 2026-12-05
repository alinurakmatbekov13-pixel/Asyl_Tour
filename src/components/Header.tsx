import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_CONFIG, type Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
  t: TranslationBundle;
  onOpenWizardOrBooking: () => void;
}

const LANGS: Lang[] = ['ru', 'en', 'es', 'fr'];

export function Header({ lang, onChangeLang, t, onOpenWizardOrBooking }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { href: '#concerts', label: t.nav.concerts },
    { href: '#visas', label: t.nav.visas },
    { href: '#catalog', label: t.nav.domestic },
    { href: '#reels', label: t.nav.reels },
    { href: '#flights-transfers', label: t.nav.flightsTransfers },
    { href: '#contacts', label: t.nav.contacts },
  ];

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Clean single-line Brand logo + wordmark */}
        <a
          href="#hero"
          className="inline-flex items-center gap-2.5 text-slate-900 hover:text-cyan-800 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-700 rounded-md"
        >
          <BrandLogo sizeClass="w-9 h-9" />
          <span className="font-bold text-base sm:text-lg tracking-tight">
            {lang === 'ru' ? COMPANY_CONFIG.brandFullRu : COMPANY_CONFIG.brandNameIntl}
          </span>
        </a>

        {/* Zone 2: Clean single-line typography navigation */}
        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-5">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-cyan-800 transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Primary CTA */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200"
          >
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => onChangeLang(code)}
                className={`px-2 py-1 text-xs font-semibold uppercase rounded-md transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  lang === code
                    ? 'bg-white text-cyan-800 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onOpenWizardOrBooking}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            {t.nav.pickTour}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileMenuOpen}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="px-3 py-2.5 text-sm font-medium text-slate-700 hover:text-cyan-800 hover:bg-slate-50 rounded-lg transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
            <a
              href={COMPANY_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold text-cyan-800 hover:underline"
            >
              Instagram {COMPANY_CONFIG.instagramHandle}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWizardOrBooking();
              }}
              className="px-4 py-2 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-lg cursor-pointer"
            >
              {t.nav.pickTour}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
