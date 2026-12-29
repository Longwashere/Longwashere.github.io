import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

export interface CarouselSlide {
  src: string;
  alt: string;
  caption?: string;
  objectPosition?: 'top' | 'center';
  type?: 'image' | 'video';
  poster?: string;
}

interface ImageCarouselProps {
  slides: CarouselSlide[];
  aspectClass?: string;
  intervalMs?: number;
  href?: string;
  showCaptionBar?: boolean;
}

export const ImageCarousel: React.FC<ImageCarouselProps> = ({
  slides,
  aspectClass = 'aspect-[16/10]',
  intervalMs = 2400,
  href,
  showCaptionBar = true,
}) => {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = slides.length;
  const safeIndex = count > 0 ? index % count : 0;
  const active = slides[safeIndex];

  // Auto-advance (pauses on hover or while lightbox is open; gives video slides longer dwell time)
  useEffect(() => {
    if (count <= 1 || paused || lightboxOpen) return;

    const delay = active?.type === 'video' ? Math.max(intervalMs, 8000) : intervalMs;
    const id = window.setTimeout(() => {
      setIndex((prev) => (prev + 1) % count);
    }, delay);

    return () => window.clearTimeout(id);
  }, [count, paused, lightboxOpen, intervalMs, safeIndex, active?.type]);

  // Keyboard navigation + body scroll lock when lightbox is open
  useEffect(() => {
    if (!lightboxOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxOpen(false);
      } else if (e.key === 'ArrowLeft' && count > 1) {
        setIndex((i) => (i - 1 + count) % count);
      } else if (e.key === 'ArrowRight' && count > 1) {
        setIndex((i) => (i + 1) % count);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, count]);

  if (count === 0) return null;

  const prev = () => setIndex((i) => (i - 1 + count) % count);
  const next = () => setIndex((i) => (i + 1) % count);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || count <= 1) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      if (dx > 0) prev();
      else next();
    }
  };

  return (
    <>
      <div
        className="group relative"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="relative overflow-hidden rounded-xl border border-stone-200/90 bg-stone-100/70 dark:border-stone-800/90 dark:bg-stone-900/60">
          {/* Slides track */}
          <div
            className="flex transition-transform duration-300 ease-out"
            style={{ transform: `translateX(-${safeIndex * 100}%)` }}
          >
            {slides.map((slide, idx) => (
              <div key={`${slide.src}-${idx}`} className="w-full shrink-0">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label={`Zoom ${slide.alt}`}
                  className="block w-full cursor-zoom-in text-left focus:outline-none"
                >
                  {slide.type === 'video' ? (
                    <video
                      src={`${import.meta.env.BASE_URL}${slide.src}`}
                      poster={slide.poster ? `${import.meta.env.BASE_URL}${slide.poster}` : undefined}
                      autoPlay
                      loop
                      muted
                      playsInline
                      className={`${aspectClass} w-full object-cover transition-transform duration-300 group-hover:scale-[1.01] ${
                        slide.objectPosition === 'center' ? 'object-center' : 'object-top'
                      }`}
                    />
                  ) : (
                    <img
                      src={`${import.meta.env.BASE_URL}${slide.src}`}
                      alt={slide.alt}
                      loading="lazy"
                      className={`${aspectClass} w-full object-cover transition-transform duration-300 group-hover:scale-[1.01] ${
                        slide.objectPosition === 'center' ? 'object-center' : 'object-top'
                      }`}
                    />
                  )}
                </button>
              </div>
            ))}
          </div>

          {/* Subtle zoom hint badge on hover */}
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen preview"
            className="absolute right-2.5 top-2.5 rounded-lg border border-stone-200/80 bg-white/90 p-1.5 text-stone-700 opacity-0 shadow-sm backdrop-blur-sm transition-opacity hover:bg-white hover:text-stone-950 group-hover:opacity-100 focus:opacity-100 dark:border-stone-700/80 dark:bg-stone-900/85 dark:text-stone-200 dark:hover:bg-stone-900"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>

          {/* Prev / Next arrows (only when multiple slides) */}
          {count > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                aria-label="Previous image"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 rounded-full border border-stone-200/80 bg-white/90 p-1.5 text-stone-700 opacity-90 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:text-stone-950 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100 dark:border-stone-700/80 dark:bg-stone-900/85 dark:text-stone-200 dark:hover:bg-stone-900"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next image"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full border border-stone-200/80 bg-white/90 p-1.5 text-stone-700 opacity-90 shadow-sm backdrop-blur-sm transition-all hover:bg-white hover:text-stone-950 sm:opacity-0 sm:group-hover:opacity-100 sm:focus:opacity-100 dark:border-stone-700/80 dark:bg-stone-900/85 dark:text-stone-200 dark:hover:bg-stone-900"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              {/* Bottom progress dots */}
              <div className="absolute bottom-2.5 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-stone-950/55 px-2.5 py-1 backdrop-blur-sm">
                {slides.map((s, i) => (
                  <button
                    key={`${s.src}-dot-${i}`}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View slide ${i + 1}`}
                    aria-current={i === safeIndex ? 'true' : undefined}
                    className={`h-1.5 rounded-full transition-all ${
                      i === safeIndex ? 'w-4 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Caption bar */}
        {showCaptionBar && active?.caption && (
          <div className="mt-2 flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span>{active.caption}</span>
            {count > 1 && (
              <span className="shrink-0 font-mono text-[11px] text-stone-400 dark:text-stone-500">
                {safeIndex + 1}/{count}
              </span>
            )}
          </div>
        )}
      </div>

      {/* Full-Screen Click-to-Zoom Lightbox */}
      {lightboxOpen &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={active.alt}
            onClick={() => setLightboxOpen(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-stone-950/90 p-4 backdrop-blur-sm sm:p-8"
          >
            {/* Top Bar */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="mb-3 flex w-full max-w-6xl items-center justify-between gap-4 text-xs text-stone-300"
            >
              <div className="flex items-center gap-3 truncate">
                {count > 1 && (
                  <span className="shrink-0 font-mono text-stone-400">
                    {safeIndex + 1} / {count}
                  </span>
                )}
                <span className="truncate">{active.caption || active.alt}</span>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {href && (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-stone-700 bg-stone-900 px-2.5 py-1 text-xs font-medium text-stone-100 transition-colors hover:bg-stone-800"
                  >
                    <span>Visit live</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setLightboxOpen(false)}
                  aria-label="Close preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-stone-700 bg-stone-900 text-stone-200 transition-colors hover:bg-stone-800 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Image Stage */}
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[82vh] w-full max-w-6xl items-center justify-center"
            >
              {active.type === 'video' ? (
                <video
                  src={`${import.meta.env.BASE_URL}${active.src}`}
                  poster={active.poster ? `${import.meta.env.BASE_URL}${active.poster}` : undefined}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="max-h-[82vh] max-w-full rounded-xl border border-stone-800 bg-stone-900 object-contain shadow-2xl"
                />
              ) : (
                <img
                  src={`${import.meta.env.BASE_URL}${active.src}`}
                  alt={active.alt}
                  className="max-h-[82vh] max-w-full rounded-xl border border-stone-800 bg-stone-900 object-contain shadow-2xl"
                />
              )}

              {count > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Previous image"
                    className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-stone-700 bg-stone-900/90 p-2 text-stone-100 shadow-lg transition-colors hover:bg-stone-800 sm:left-4"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Next image"
                    className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-stone-700 bg-stone-900/90 p-2 text-stone-100 shadow-lg transition-colors hover:bg-stone-800 sm:right-4"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            {/* Bottom Dot Strip */}
            {count > 1 && (
              <div
                onClick={(e) => e.stopPropagation()}
                className="mt-4 flex items-center gap-2"
              >
                {slides.map((s, i) => (
                  <button
                    key={`${s.src}-lb-dot-${i}`}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`View slide ${i + 1}`}
                    aria-current={i === safeIndex ? 'true' : undefined}
                    className={`h-2 rounded-full transition-all ${
                      i === safeIndex ? 'w-6 bg-white' : 'w-2 bg-stone-600 hover:bg-stone-400'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>,
          document.body
        )}
    </>
  );
};
