'use client';

import { useRef, useState, useEffect, useCallback } from 'react';
import { projects } from '../data/portfolioData';

// Signature accent — a CRT-amber readout color, used only for the
// progress rail, index badges, and hover states. Everything else
// stays neutral so the accent stays legible as "this is live/active".
const ACCENT = '#F5A623';

const ProjectCard = ({ project, index, total }) => (
  <article
    className="group flex w-[85vw] flex-shrink-0 snap-start scroll-ml-5 flex-col overflow-hidden rounded-2xl border border-white/15 bg-white/[0.03] transition-all duration-300 hover:-translate-y-1 hover:border-[#F5A623]/40 hover:bg-white/[0.05] hover:shadow-[0_24px_48px_-24px_rgba(245,166,35,0.25)] sm:w-[340px] sm:scroll-ml-8 lg:w-[380px]"
  >
    <div className="relative h-48 overflow-hidden bg-slate-900 sm:h-52">
      <img
        src={project.image}
        alt={project.title}
        className="h-full w-full object-cover grayscale-[35%] transition-all duration-500 group-hover:scale-105 group-hover:grayscale-0"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/10 to-transparent" />
    </div>
    <div className="flex flex-1 flex-col p-6">
      <h3 className="mb-3 text-lg font-semibold tracking-tight text-white">{project.title}</h3>
      <ul className="mb-4 space-y-2">
        {project.points.map((point, i) => (
          <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-400">
            <span className="mt-0.5 flex-shrink-0" style={{ color: ACCENT }}>
              ›
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-2">
        {project.tech.map((t) => (
          <span
            key={t}
            className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[11px] text-slate-300 transition-colors group-hover:border-white/20"
          >
            {t}
          </span>
        ))}
      </div>
    </div>
  </article>
);

const ARROW_PATHS = { left: '15 18 9 12 15 6', right: '9 18 15 12 9 6' };

const ArrowButton = ({ direction, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={direction === 'left' ? 'Scroll to previous projects' : 'Scroll to next projects'}
    className="pointer-events-auto flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full border border-white/15 bg-black/60 text-slate-200 backdrop-blur-md transition-all duration-200 hover:border-[#F5A623]/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]/60 disabled:pointer-events-none disabled:opacity-0"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <polyline points={ARROW_PATHS[direction]} />
    </svg>
  </button>
);

/**
 * Lightweight fade/slide-in on scroll into view — local stand-in for
 * Motion.FadeIn, matching the one used elsewhere in the site.
 */
const FadeIn = ({ children, delay = 0, y = 20, className = '' }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
        transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s, opacity 0.8s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};


const Projects = () => {
  const trackRef = useRef(null);
  const total = projects.length;

  const [hasOverflow, setHasOverflow] = useState(false);
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);
  const [progress, setProgress] = useState({ width: 100, offset: 0 });
  const [activeIndex, setActiveIndex] = useState(0);

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const overflow = el.scrollWidth > el.clientWidth + 4;
    setHasOverflow(overflow);
    setCanScrollBack(el.scrollLeft > 4);
    setCanScrollForward(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);

    const widthPct = Math.min(100, (el.clientWidth / el.scrollWidth) * 100);
    const offsetPct = (el.scrollLeft / el.scrollWidth) * 100;
    setProgress({ width: widthPct, offset: offsetPct });

    const card = el.querySelector('article');
    if (card) {
      const step = card.offsetWidth + 24; // card width + gap-6
      setActiveIndex(Math.min(total - 1, Math.round(el.scrollLeft / step)));
    }
  }, [total]);

  // Real overflow detection instead of a hardcoded project-count guess —
  // this stays correct across breakpoints and if project count changes.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    el.addEventListener('scroll', measure, { passive: true });
    window.addEventListener('resize', measure);

    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', measure);
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  const scrollByCard = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('article');
    const step = (card ? card.offsetWidth : 340) + 24;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') scrollByCard(1);
    if (e.key === 'ArrowLeft') scrollByCard(-1);
  };

  return (
    <section id="projects" className="bg-[#0c0c0c] rounded-t-[40px] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">
      <div className="mb-10 flex flex-col gap-6 sm:mb-12 md:flex-row md:items-end md:justify-between md:gap-10">
        <FadeIn y={30} className="w-full">
          <h2
            className="bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-center font-black uppercase leading-[0.95] text-transparent"
            style={{
              fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
            }}
          >
            Projects
          </h2>
        </FadeIn>
      </div>
      <div className="flex justify-end mb-8 text-center text-sm text-slate-400 sm:text-base md:text-left">
        {hasOverflow && (
          <div className="flex flex-shrink-0 items-center gap-4">
            <span className="hidden font-mono text-xs tabular-nums text-slate-500 sm:inline">
              {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
            </span>
            <div className="flex items-center gap-2">
              <ArrowButton direction="left" onClick={() => scrollByCard(-1)} disabled={!canScrollBack} />
              <ArrowButton direction="right" onClick={() => scrollByCard(1)} disabled={!canScrollForward} />
            </div>
          </div>
        )}
      </div>

      <div className="relative">
        {hasOverflow && (
          <>
            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#0A0A0B] to-transparent sm:w-20" />
            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#0A0A0B] to-transparent sm:w-20" />
          </>
        )}

        <div
          ref={trackRef}
          role="region"
          aria-label="Projects, scrollable"
          tabIndex={hasOverflow ? 0 : -1}
          onKeyDown={handleKeyDown}
          className="flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-2 pl-5 pr-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623]/50 [scrollbar-width:none] sm:pl-8 sm:pr-8 md:pl-10 md:pr-10 [&::-webkit-scrollbar]:hidden"
        >
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} total={total} />
          ))}
        </div>

        {hasOverflow && (
          <div className="relative mt-6 h-px overflow-hidden rounded-full bg-white/10">
            <div
              className="absolute inset-y-0 rounded-full transition-[left,width] duration-150"
              style={{ width: `${progress.width}%`, left: `${progress.offset}%`, backgroundColor: ACCENT }}
            />
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;