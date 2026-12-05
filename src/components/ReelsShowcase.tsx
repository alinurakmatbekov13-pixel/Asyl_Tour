import { useEffect, useState } from 'react';
import { ExternalLink, Eye, Heart, Instagram, Pause, Play, X } from 'lucide-react';
import {
  INSTAGRAM_VIDEOS,
  SITE_CONFIG,
  type InstagramVideoItem,
  type Lang,
} from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';

interface ReelsShowcaseProps {
  lang: Lang;
  t: TranslationBundle;
  onBookFromReel: (reel: InstagramVideoItem) => void;
}

export function ReelsShowcase({ lang, t, onBookFromReel }: ReelsShowcaseProps) {
  const [activeReel, setActiveReel] = useState<InstagramVideoItem | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!activeReel || !isPlaying) return;

    const intervalMs = 100;
    const step = (100 / (activeReel.durationSec * 10));
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev + step >= 100 ? 0 : prev + step));
    }, intervalMs);

    return () => window.clearInterval(timer);
  }, [activeReel, isPlaying]);

  const openModal = (reel: InstagramVideoItem) => {
    setActiveReel(reel);
    setProgress(0);
    setIsPlaying(true);
  };

  return (
    <section id="reels" className="py-12 sm:py-16 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Heading */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold text-amber-700 tracking-wide">
              {t.reels.eyebrow}
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
              {t.reels.title}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.reels.subtitle}</p>
          </div>

          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-amber-50 hover:bg-amber-100 border border-amber-300 rounded-xl transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4 text-amber-700" aria-hidden="true" />
            <span>{t.reels.followBtn}</span>
            <ExternalLink className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
          </a>
        </div>

        {/* 9:16 Vertical Reels Gallery (horizontal scroll on mobile, 6-col responsive grid on desktop) */}
        <div className="flex lg:grid lg:grid-cols-6 gap-4 overflow-x-auto no-scrollbar pb-2 snap-x snap-mandatory">
          {INSTAGRAM_VIDEOS.map((reel) => (
            <article
              key={reel.id}
              className="w-[220px] sm:w-[240px] lg:w-auto shrink-0 snap-start flex flex-col bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 group"
            >
              {/* 9:16 Media Container */}
              <button
                type="button"
                onClick={() => openModal(reel)}
                className="relative aspect-[9/16] w-full overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-cyan-700"
              >
                <img
                  src={reel.coverImage}
                  alt={reel.title[lang]}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/25" />

                {/* Top Duration & Play Icon */}
                <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-xs text-white">
                  <span className="font-mono tabular-nums text-[11px] bg-slate-950/60 px-2 py-0.5 rounded-md">
                    0:{String(reel.durationSec).padStart(2, '0')}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center group-hover:bg-cyan-700 transition-colors">
                    <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" aria-hidden="true" />
                  </span>
                </div>

                {/* Bottom Overlay Metadata */}
                <div className="absolute bottom-3 left-3 right-3 space-y-1.5 text-white">
                  <div className="text-[11px] font-medium text-amber-200 truncate">
                    {reel.location[lang]}
                  </div>
                  <h3 className="text-sm font-bold leading-snug line-clamp-2">
                    {reel.title[lang]}
                  </h3>
                  <div className="flex items-center gap-3 text-[11px] text-slate-200 font-mono tabular-nums pt-0.5">
                    <span className="inline-flex items-center gap-1">
                      <Eye className="w-3 h-3" aria-hidden="true" />
                      {reel.views}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Heart className="w-3 h-3 text-amber-300" aria-hidden="true" />
                      {reel.likes}
                    </span>
                  </div>
                </div>
              </button>

              {/* Card Action Strip */}
              <div className="p-2.5 bg-white border-t border-slate-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => openModal(reel)}
                  className="text-xs font-semibold text-cyan-800 hover:text-cyan-950 cursor-pointer truncate"
                >
                  {t.reels.watchVideo}
                </button>
                <a
                  href={reel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={t.reels.openInstagram}
                  className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-slate-900 shrink-0"
                >
                  <span>IG</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Video Player Modal */}
      {activeReel && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title[lang]}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveReel(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-3xl w-full overflow-hidden shadow-xl border border-slate-200 grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Left 9:16 Animated Reel Player */}
            <div className="md:col-span-5 relative bg-slate-950 aspect-[9/16] md:aspect-auto md:min-h-[460px] max-h-[65vh] md:max-h-none overflow-hidden">
              <img
                src={activeReel.coverImage}
                alt={activeReel.title[lang]}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover transition-transform duration-[4000ms] ease-linear ${
                  isPlaying ? 'scale-110' : 'scale-100'
                }`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/50" />

              {/* Top Reel Progress Bar */}
              <div className="absolute top-3 left-3 right-3 space-y-2">
                <div className="h-1 w-full bg-white/30 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-amber-400 transition-all duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-white">
                  <span className="font-semibold">{SITE_CONFIG.instagramHandle}</span>
                  <span className="font-mono tabular-nums text-[11px] text-slate-200">
                    {isPlaying ? t.reels.playing : t.reels.paused} · 0:
                    {String(activeReel.durationSec).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Center Play/Pause Button */}
              <button
                type="button"
                onClick={() => setIsPlaying((prev) => !prev)}
                aria-label={isPlaying ? t.reels.paused : t.reels.playing}
                className="absolute inset-0 flex items-center justify-center cursor-pointer group"
              >
                <span className="w-14 h-14 rounded-full bg-slate-950/55 backdrop-blur-xs border border-white/30 flex items-center justify-center text-white group-hover:bg-cyan-800/80 transition-colors">
                  {isPlaying ? (
                    <Pause className="w-6 h-6" />
                  ) : (
                    <Play className="w-6 h-6 fill-white ml-0.5" />
                  )}
                </span>
              </button>

              <div className="absolute bottom-3 left-3 right-3 text-white text-xs">
                <div className="font-medium text-amber-200">{activeReel.location[lang]}</div>
                <div className="font-mono tabular-nums text-slate-200 mt-0.5">
                  {activeReel.views} {t.reels.viewsLabel} · {activeReel.likes} {t.reels.likesLabel}
                </div>
              </div>
            </div>

            {/* Right Description & Actions */}
            <div className="md:col-span-7 p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">{t.reels.modalWatchNote}</p>
                    <h3 className="text-xl font-bold text-slate-900 mt-1">
                      {activeReel.title[lang]}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveReel(null)}
                    aria-label={t.reels.close}
                    className="w-9 h-9 rounded-lg border border-slate-200 hover:bg-slate-100 inline-flex items-center justify-center text-slate-600 cursor-pointer shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeReel.caption[lang]}
                </p>

                <div className="pt-2 border-t border-slate-100 space-y-2">
                  {activeReel.highlights[lang].map((point) => (
                    <div key={point} className="text-sm text-slate-800 flex items-start gap-2">
                      <span className="text-cyan-700 font-bold" aria-hidden="true">•</span>
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const current = activeReel;
                    setActiveReel(null);
                    onBookFromReel(current);
                  }}
                  className="flex-1 min-w-[180px] py-3 px-4 text-sm font-semibold text-white bg-cyan-800 hover:bg-cyan-900 rounded-xl transition-colors cursor-pointer"
                >
                  {t.reels.modalBookRoute}
                </button>

                <a
                  href={activeReel.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 text-sm font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap"
                >
                  <Instagram className="w-4 h-4 text-amber-700" aria-hidden="true" />
                  <span>{t.reels.modalOpenIg}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
