import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { CATEGORIES_15, getToolCountForCategory15 } from '../data/categories15';
import { PUBLISHED_TOOLS } from '../data/tools';
import { CategoryIllustration3D } from './CategoryIllustration3D';

export const CategoryCarousel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const lastTsRef = useRef<number>(0);
  const pausedUntilRef = useRef<number>(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);
  const dragMovedRef = useRef(false);
  const inViewRef = useRef(true);
  const prefersReducedRef = useRef(false);
  const halfWidthRef = useRef(0);

  const [activeDot, setActiveDot] = useState(0);

  const publishedSlugSet = useMemo(
    () => new Set(PUBLISHED_TOOLS.map((t) => t.slug)),
    []
  );

  // Duplicate list once for seamless infinite looping with zero jump/gap
  const items = useMemo(() => [...CATEGORIES_15, ...CATEGORIES_15], []);

  const dotCount = 5;

  const applyTransform = useCallback(() => {
    const track = trackRef.current;
    const hw = halfWidthRef.current;
    if (!track || hw <= 0) return;

    // Seamless modulo wrap inside [0, hw)
    let x = offsetRef.current % hw;
    if (x < 0) x += hw;
    offsetRef.current = x;
    track.style.transform = `translate3d(${-x}px, 0, 0)`;

    const idx = Math.floor((x / hw) * dotCount) % dotCount;
    setActiveDot(idx);
  }, []);

  const measureHalfWidth = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    halfWidthRef.current = track.scrollWidth / 2;
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    prefersReducedRef.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    measureHalfWidth();
    const ro = new ResizeObserver(() => measureHalfWidth());
    if (trackRef.current) ro.observe(trackRef.current);

    const io = new IntersectionObserver(
      (entries) => {
        inViewRef.current = entries.some((entry) => entry.isIntersecting);
      },
      { threshold: 0.05 }
    );
    if (containerRef.current) io.observe(containerRef.current);

    const handleVisibility = () => {
      if (document.hidden) lastTsRef.current = 0;
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const speedPxPerSec = 38; // Smooth slow luxury marquee (~38-42s full cycle across 15 cards)

    const tick = (ts: number) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = Math.min(64, ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;

      const hw = halfWidthRef.current;
      const paused =
        prefersReducedRef.current ||
        document.hidden ||
        !inViewRef.current ||
        isHoveredRef.current ||
        isDraggingRef.current ||
        ts < pausedUntilRef.current;

      if (!paused && hw > 0) {
        offsetRef.current += speedPxPerSec * dt;
        applyTransform();
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [applyTransform, measureHalfWidth]);

  const pauseTemporarily = (ms = 3600) => {
    pausedUntilRef.current = performance.now() + ms;
  };

  const stepCarousel = (direction: -1 | 1) => {
    pauseTemporarily(4200);
    const stepPx = window.innerWidth < 640 ? 220 : 340;
    offsetRef.current += direction * stepPx;
    applyTransform();
  };

  const jumpToDot = (dotIndex: number) => {
    pauseTemporarily(4500);
    if (halfWidthRef.current <= 0) measureHalfWidth();
    offsetRef.current = (dotIndex / dotCount) * halfWidthRef.current;
    applyTransform();
  };

  const handlePointerDown = (e: React.PointerEvent) => {
    isDraggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
    pauseTemporarily(4000);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) dragMovedRef.current = true;
    offsetRef.current = dragStartOffsetRef.current - dx;
    applyTransform();
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    pauseTemporarily(3200);
  };

  return (
    <div
      ref={containerRef}
      className="relative group"
      onMouseEnter={() => {
        isHoveredRef.current = true;
      }}
      onMouseLeave={() => {
        isHoveredRef.current = false;
        isDraggingRef.current = false;
      }}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={() => stepCarousel(-1)}
        aria-label="Scroll categories left"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white shadow-md hover:border-[#9333EA] hover:text-[#9333EA] absolute -left-2 lg:-left-5 top-[42%] -translate-y-1/2 z-20 transition-all cursor-pointer"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Viewport */}
      <div
        className="overflow-hidden cursor-grab active:cursor-grabbing touch-pan-y select-none py-2 px-0.5"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div
          ref={trackRef}
          className="flex gap-3 sm:gap-4 will-change-transform"
          style={{ width: 'max-content' }}
        >
          {items.map((cat, idx) => {
            const count = getToolCountForCategory15(cat.slug, publishedSlugSet);
            return (
              <Link
                key={`${cat.slug}-${idx}`}
                to={`/all-tools?category=${cat.slug}`}
                draggable={false}
                onClick={(e) => {
                  if (dragMovedRef.current) {
                    e.preventDefault();
                  }
                }}
                className={`group/card flex flex-col items-center text-center justify-between w-[144px] sm:w-[198px] md:w-[216px] lg:w-[232px] shrink-0 p-3 sm:p-4 rounded-2xl bg-gradient-to-b ${cat.cardGradient} border-2 ${cat.cardBorder} shadow-[0_8px_22px_-12px_rgba(126,34,206,0.22)] hover:-translate-y-1 hover:shadow-[0_14px_26px_-10px_rgba(147,51,234,0.3)] transition-all duration-200`}
              >
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-white/85 dark:bg-[#0B0E1D]/60 shadow-inner border border-white/80 dark:border-slate-700/60 shrink-0 mb-2.5">
                  <CategoryIllustration3D
                    slug={cat.slug}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col justify-between w-full">
                  <div>
                    <h3 className="text-[11px] sm:text-sm font-extrabold leading-snug text-[#172554] dark:text-white group-hover/card:text-[#7E22CE] dark:group-hover/card:text-[#C084FC] transition-colors line-clamp-2">
                      {cat.name}
                    </h3>
                    <p className="mt-1 text-[10px] sm:text-[11px] leading-snug text-[#64748B] dark:text-slate-300 line-clamp-2">
                      {cat.shortDescription}
                    </p>
                  </div>
                  <p className={`mt-2 font-numeric text-[10px] sm:text-xs font-bold ${cat.countColor}`}>
                    {count} {count === 1 ? 'Tool' : 'Tools'}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={() => stepCarousel(1)}
        aria-label="Scroll categories right"
        className="hidden sm:flex items-center justify-center w-10 h-10 rounded-full bg-white dark:bg-[#161A33] border border-[#E9D5FF] dark:border-slate-700 text-[#172554] dark:text-white shadow-md hover:border-[#9333EA] hover:text-[#9333EA] absolute -right-2 lg:-right-5 top-[42%] -translate-y-1/2 z-20 transition-all cursor-pointer"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Pagination Dots */}
      <div className="mt-4 flex items-center justify-center gap-2" aria-label="Carousel pagination">
        {Array.from({ length: dotCount }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => jumpToDot(i)}
            aria-label={`Jump to categories segment ${i + 1}`}
            className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer ${
              activeDot === i
                ? 'w-6 bg-[#F97316]'
                : 'w-2.5 bg-[#E9D5FF] dark:bg-slate-700 hover:bg-[#9333EA]/60'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
