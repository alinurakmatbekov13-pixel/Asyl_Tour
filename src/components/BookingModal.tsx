import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle, X } from 'lucide-react';
import { COMPANY_CONFIG } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import { BrandLogo } from './BrandLogo';

export interface BookingModalPayload {
  subject: string;
  defaultDate?: string;
  defaultPeople?: number;
  concertOptions?: { id: string; label: string }[];
  defaultSelectedOptionId?: string;
  defaultNeedVisa?: boolean;
}

interface BookingModalProps {
  payload: BookingModalPayload | null;
  t: TranslationBundle;
  onClose: () => void;
}

export function BookingModal({ payload, t, onClose }: BookingModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('2026-12-15');
  const [people, setPeople] = useState(2);
  const [selectedConcertOption, setSelectedConcertOption] = useState('');
  const [needVisa, setNeedVisa] = useState(false);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (payload) {
      setDate(payload.defaultDate || '2026-12-15');
      setPeople(payload.defaultPeople || 2);
      setSelectedConcertOption(
        payload.defaultSelectedOptionId || payload.concertOptions?.[0]?.id || '',
      );
      setNeedVisa(Boolean(payload.defaultNeedVisa));
      setError('');
      setSubmitted(false);
    }
  }, [payload]);

  if (!payload) return null;

  const selectedOptionLabel =
    payload.concertOptions?.find((opt) => opt.id === selectedConcertOption)?.label || '';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/[^\d+]/g, '');
    if (name.trim().length < 2 || cleanPhone.length < 7) {
      setError(t.bookingModal.validationError);
      return;
    }
    setError('');
    setSubmitted(true);
  };

  const whatsappMessage = encodeURIComponent(
    `${COMPANY_CONFIG.brandFullRu} (${COMPANY_CONFIG.instagramHandle})\n` +
      `${t.bookingModal.selectedSubject}: ${payload.subject}\n` +
      (selectedOptionLabel ? `${t.bookingModal.cityDateLabel}: ${selectedOptionLabel}\n` : '') +
      `${t.bookingModal.needVisaLabel}: ${needVisa ? 'YES' : 'NO'}\n` +
      `${t.bookingModal.nameLabel}: ${name}\n` +
      `${t.bookingModal.phoneLabel}: ${phone}\n` +
      `${t.bookingModal.dateLabel}: ${date}\n` +
      `${t.bookingModal.peopleLabel}: ${people}\n` +
      (comment.trim() ? `${t.bookingModal.commentLabel}: ${comment}` : ''),
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.bookingModal.title}
      className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-slate-200 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <BrandLogo sizeClass="w-11 h-11" />
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {t.bookingModal.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t.bookingModal.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.bookingModal.closeBtn}
            className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-100 inline-flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-cyan-50 border border-cyan-200 rounded-xl px-4 py-3">
          <div className="text-xs font-medium text-cyan-800">{t.bookingModal.selectedSubject}</div>
          <div className="text-sm font-bold text-slate-900 mt-0.5">{payload.subject}</div>
        </div>

        {submitted ? (
          <div className="py-4 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-cyan-700 mx-auto" aria-hidden="true" />
            <div className="space-y-1.5">
              <h3 className="text-lg font-bold text-slate-900">{t.bookingModal.successTitle}</h3>
              <p className="text-sm text-slate-600">{t.bookingModal.successDesc}</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <a
                href={`https://wa.me/${COMPANY_CONFIG.whatsappPhoneRaw}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>{t.bookingModal.whatsappSendBtn}</span>
              </a>
              <button
                type="button"
                onClick={onClose}
                className="py-3 px-4 text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
              >
                {t.bookingModal.closeBtn}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {payload.concertOptions && payload.concertOptions.length > 0 && (
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bookingModal.cityDateLabel}
                </label>
                <select
                  value={selectedConcertOption}
                  onChange={(e) => setSelectedConcertOption(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
                >
                  {payload.concertOptions.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.bookingModal.nameLabel} *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.bookingModal.namePlaceholder}
                className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.bookingModal.phoneLabel} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={t.bookingModal.phonePlaceholder}
                className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bookingModal.dateLabel}
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {t.bookingModal.peopleLabel}
                </label>
                <input
                  type="number"
                  min={1}
                  max={40}
                  value={people}
                  onChange={(e) => setPeople(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full h-11 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 tabular-nums focus:outline-none focus:border-cyan-700"
                />
              </div>
            </div>

            <label className="flex items-center gap-2.5 px-3 py-2.5 bg-amber-50/70 border border-amber-200 rounded-xl cursor-pointer">
              <input
                type="checkbox"
                checked={needVisa}
                onChange={(e) => setNeedVisa(e.target.checked)}
                className="w-4 h-4 accent-cyan-800 rounded"
              />
              <span className="text-xs sm:text-sm font-medium text-slate-800">
                {t.bookingModal.needVisaLabel}
              </span>
            </label>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {t.bookingModal.commentLabel}
              </label>
              <textarea
                rows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder={t.bookingModal.commentPlaceholder}
                className="w-full p-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700 resize-none"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="text-xs font-semibold text-rose-700 bg-rose-50 px-3 py-2 rounded-lg"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors cursor-pointer"
            >
              {t.bookingModal.submitBtn}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
