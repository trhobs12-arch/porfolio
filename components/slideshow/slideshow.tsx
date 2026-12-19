"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";

export type PresentationSlide = {
  id: string;
  label: string;
  content: ReactNode;
};

export function Slideshow({ slides }: { slides: PresentationSlide[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const goTo = useCallback((index: number, updateHistory = true) => {
    const nextIndex = Math.max(0, Math.min(index, slides.length - 1));
    setActiveIndex(nextIndex);

    if (updateHistory && window.location.hash !== `#${slides[nextIndex].id}`) {
      window.history.pushState({ slide: slides[nextIndex].id }, "", `#${slides[nextIndex].id}`);
    }
  }, [slides]);

  useEffect(() => {
    const syncFromHash = () => {
      const index = slides.findIndex((slide) => `#${slide.id}` === window.location.hash);
      setActiveIndex(index < 0 ? 0 : index);
    };

    syncFromHash();
    window.addEventListener("popstate", syncFromHash);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.removeEventListener("popstate", syncFromHash);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, [slides]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))) return;

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(activeIndex + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(activeIndex - 1);
      } else if (event.key === "Home") {
        event.preventDefault();
        goTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        goTo(slides.length - 1);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, goTo, slides.length]);

  function handlePointerUp(event: PointerEvent<HTMLElement>) {
    if (!touchStart.current) return;
    const deltaX = event.clientX - touchStart.current.x;
    const deltaY = event.clientY - touchStart.current.y;
    touchStart.current = null;

    if (Math.abs(deltaX) < 60 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;
    goTo(activeIndex + (deltaX < 0 ? 1 : -1));
  }

  const activeSlide = slides[activeIndex];

  return (
    <main
      className="relative flex h-dvh min-h-[540px] flex-col overflow-hidden bg-[#f8fbff] text-slate-950 selection:bg-blue-200"
      onPointerDown={(event) => { touchStart.current = { x: event.clientX, y: event.clientY }; }}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => { touchStart.current = null; }}
    >
      <header className="relative z-30 shrink-0 border-b border-slate-200/70 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[76px] lg:px-12">
          <a href="#introduction" onClick={(event) => { event.preventDefault(); goTo(0); }} className="shrink-0 text-sm font-black tracking-[-0.06em] sm:text-base">TAUFIQ<span className="text-blue-600">.</span></a>
          <nav aria-label="Presentation sections" className="flex min-w-0 flex-1 items-center justify-start gap-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:gap-2">
            {slides.map((slide, index) => (
              <a
                key={slide.id}
                href={`#${slide.id}`}
                onClick={(event) => { event.preventDefault(); goTo(index); }}
                aria-current={activeIndex === index ? "page" : undefined}
                className={`shrink-0 rounded-full px-3 py-2 text-[11px] font-semibold transition-colors sm:px-3.5 sm:text-xs ${activeIndex === index ? "bg-blue-50 text-blue-800" : "text-slate-500 hover:text-slate-950"}`}
              >
                {slide.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <div role="region" aria-label="Portfolio presentation slides" className="relative min-h-0 flex-1 overflow-hidden">
        {slides.map((slide, index) => {
          const isActive = activeIndex === index;
          return (
            <section
              key={slide.id}
              id={slide.id}
              role="group"
              aria-roledescription="slide"
              aria-label={slide.label}
              aria-hidden={!isActive}
              inert={!isActive}
              className={`absolute inset-0 overflow-y-auto overscroll-contain transition-all duration-500 ease-[cubic-bezier(.22,.8,.24,1)] motion-reduce:transition-none ${isActive ? "z-10 translate-x-0 scale-100 opacity-100" : index < activeIndex ? "z-0 -translate-x-5 scale-[.99] opacity-0" : "z-0 translate-x-5 scale-[.99] opacity-0"}`}
            >
              {slide.content}
            </section>
          );
        })}
      </div>

      <footer className="relative z-30 flex shrink-0 items-center gap-4 border-t border-slate-200/70 bg-white/85 px-5 py-3 backdrop-blur-xl sm:px-8 lg:px-12">
        <div className="min-w-0 flex-1">
          <div className="mb-2 flex items-center justify-between gap-4">
            <p className="truncate text-[10px] font-bold uppercase tracking-[0.18em] text-blue-700 sm:text-[11px]">{activeSlide.label}</p>
            <span className="hidden shrink-0 text-[10px] font-medium text-slate-400 sm:inline" aria-hidden="true">Use ← → to navigate</span>
          </div>
          <div
            className="h-1 overflow-hidden rounded-full bg-slate-100"
            role="progressbar"
            aria-label="Presentation progress"
            aria-valuemin={1}
            aria-valuemax={slides.length}
            aria-valuenow={activeIndex + 1}
            aria-valuetext={`${activeSlide.label}, ${activeIndex + 1} of ${slides.length}`}
          >
            <div className="h-full rounded-full bg-gradient-to-r from-blue-700 to-cyan-500 transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${((activeIndex + 1) / slides.length) * 100}%` }} />
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => goTo(activeIndex - 1)} disabled={activeIndex === 0} aria-label="Previous section" className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-lg text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-800 disabled:cursor-not-allowed disabled:opacity-35">←</button>
          <button type="button" onClick={() => goTo(activeIndex + 1)} disabled={activeIndex === slides.length - 1} aria-label="Next section" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-950 text-lg text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-35">→</button>
        </div>
      </footer>
    </main>
  );
}
