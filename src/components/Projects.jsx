import { useRef, useState, useEffect, useCallback } from 'react';
import { projects } from '../data/portfolioData';
import Section from './ui/Section';
import SectionTitle from './ui/SectionTitle';
import Badge from './ui/Badge';

const ProjectCard = ({ project }) => (
  <article className="group bg-slate-800/50 border border-slate-700/60 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1 w-full sm:w-[300px] lg:w-[360px] flex-shrink-0">
    <div className="relative h-44 overflow-hidden bg-slate-700">
      <img
        src={project.image}
        alt={project.title}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />
    </div>
    <div className="p-6">
      <h3 className="text-lg font-semibold text-white mb-3">{project.title}</h3>
      <ul className="space-y-2 mb-4">
        {project.points.map((point, i) => (
          <li key={i} className="text-slate-300 text-sm leading-relaxed flex gap-2">
            <span className="text-blue-500 mt-0.5">›</span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="flex flex-wrap gap-2">
        {project.tech.map((t) => (
          <Badge key={t} label={t} variant="blue" />
        ))}
      </div>
    </div>
  </article>
);

const ARROW_PATHS = {
  left: '15 18 9 12 15 6',
  right: '9 18 15 12 9 6',
  up: '18 15 12 9 6 15',
  down: '6 9 12 15 18 9',
};

const ArrowButton = ({ direction, onClick, disabled }) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={
      direction === 'left' || direction === 'up' ? 'Previous projects' : 'Next projects'
    }
    className="flex items-center justify-center w-10 h-10 rounded-full bg-slate-800/80 border border-slate-700/60 text-slate-200 hover:bg-slate-700 hover:border-blue-500/50 hover:text-white transition-colors duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-slate-800/80 disabled:hover:border-slate-700/60"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="w-5 h-5"
    >
      <polyline points={ARROW_PATHS[direction]} />
    </svg>
  </button>
);

const Projects = () => {
  const trackRef = useRef(null);
  const [isDesktop, setIsDesktop] = useState(
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 640px)').matches : true
  );
  const [canScrollBack, setCanScrollBack] = useState(false);
  const [canScrollForward, setCanScrollForward] = useState(false);

  const showNav = projects.length > 3;

  // Track breakpoint so we know which axis to scroll/measure.
  useEffect(() => {
    const mql = window.matchMedia('(min-width: 640px)');
    const handler = (e) => setIsDesktop(e.matches);
    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  const updateScrollState = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    if (isDesktop) {
      setCanScrollBack(el.scrollLeft > 4);
      setCanScrollForward(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    } else {
      setCanScrollBack(el.scrollTop > 4);
      setCanScrollForward(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
    }
  }, [isDesktop]);

  useEffect(() => {
    if (!showNav) return;
    updateScrollState();
    const el = trackRef.current;
    if (!el) return;

    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [showNav, updateScrollState, isDesktop]);

  const scrollBack = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('article');
    if (isDesktop) {
      const cardWidth = card ? card.offsetWidth + 24 : 320;
      el.scrollBy({ left: -cardWidth, behavior: 'smooth' });
    } else {
      const cardHeight = card ? card.offsetHeight + 24 : 320;
      el.scrollBy({ top: -cardHeight, behavior: 'smooth' });
    }
  };

  const scrollForward = () => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector('article');
    if (isDesktop) {
      const cardWidth = card ? card.offsetWidth + 24 : 320;
      el.scrollBy({ left: cardWidth, behavior: 'smooth' });
    } else {
      const cardHeight = card ? card.offsetHeight + 24 : 320;
      el.scrollBy({ top: cardHeight, behavior: 'smooth' });
    }
  };

  return (
    <Section id="projects" className="bg-slate-900/40">
      <SectionTitle title="Projects" subtitle="Selected work I've shipped" />
      <div className="flex items-center justify-between gap-4 mb-2">

        {showNav && (
          <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
            <ArrowButton direction="left" onClick={scrollBack} disabled={!canScrollBack} />
            <ArrowButton direction="right" onClick={scrollForward} disabled={!canScrollForward} />
          </div>
        )}
      </div>

      <div className="relative flex gap-3">
        <div className="relative flex-1 min-w-0">
          {/* Edge fades: horizontal on desktop, vertical on mobile — only when scrollable */}
          {showNav && (
            <>
              <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-slate-950 to-transparent z-10" />
              <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-slate-950 to-transparent z-10" />
              <div className="pointer-events-none sm:hidden absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-slate-950 to-transparent z-10" />
              <div className="pointer-events-none sm:hidden absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-slate-950 to-transparent z-10" />
            </>
          )}

          <div
            ref={trackRef}
            className={[
              'flex gap-6',
              // Mobile: always stacked vertically. If scrollable, constrain height
              // so the list scrolls within itself instead of pushing the page down.
              'flex-col',
              showNav
                ? 'max-h-[560px] overflow-y-auto pr-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
                : '',
              // sm+: horizontal row; scrollable only if there are enough projects
              'sm:flex-row sm:max-h-none sm:overflow-y-visible',
              showNav
                ? 'sm:overflow-x-auto sm:scroll-smooth sm:pb-2 sm:[scrollbar-width:none] sm:[&::-webkit-scrollbar]:hidden'
                : 'sm:flex-wrap sm:justify-center',
            ].join(' ')}
          >
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>

        {/* Mobile vertical nav, sits beside the scroll area */}
        {showNav && (
          <div className="flex sm:hidden flex-col items-center justify-center gap-3 flex-shrink-0">
            <ArrowButton direction="up" onClick={scrollBack} disabled={!canScrollBack} />
            <ArrowButton direction="down" onClick={scrollForward} disabled={!canScrollForward} />
          </div>
        )}
      </div>
    </Section>
  );
};

export default Projects;