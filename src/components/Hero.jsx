import { useEffect, useRef, useState } from 'react';
import { personal } from '../data/portfolioData';
import Navbar from './Navbar';

/**
 * Lightweight fade/slide-in on mount.
 */
const FadeIn = ({ children, delay = 0, y = 20, className = '' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={className}
      style={{
        transform: visible ? 'translateY(0)' : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
        transition: 'transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.8s ease-out',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Cursor-following "magnet" hover.
 */
const Magnet = ({ children, padding = 120, strength = 3, className = '' }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [active, setActive] = useState(false);

  useEffect(() => {
    const handleMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = Math.max(rect.width, rect.height) / 2 + padding;

      if (dist < radius) {
        setActive(true);
        setOffset({ x: dx / strength / 10, y: dy / strength / 10 });
      } else {
        setActive(false);
        setOffset({ x: 0, y: 0 });
      }
    };
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, [padding, strength]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px)`,
        transition: active ? 'transform 0.3s ease-out' : 'transform 0.6s ease-in-out',
      }}
    >
      {children}
    </div>
  );
};

/**
 * Renders `text` at whatever font-size makes it exactly fill the width of
 * its container — full-bleed edge-to-edge, on any screen size and for any
 * name length, instead of guessing a vw ratio tuned for one specific name.
 *
 * How it works: an invisible measuring span renders the same text at a
 * fixed reference font-size so we can read its natural (unconstrained)
 * width. We then scale that reference size by (containerWidth / naturalWidth)
 * and apply the result to the visible heading. Re-measures on resize and
 * once webfonts finish loading (font swaps can change glyph widths).
 */
const FitText = ({ text, as: Tag = 'h1', className = '', minFontSize = 32, maxFontSize = 480 }) => {
  const containerRef = useRef(null);
  const measureRef = useRef(null);
  const [fontSize, setFontSize] = useState(minFontSize);

  useEffect(() => {
    const REFERENCE_PX = 100;

    const fit = () => {
      const container = containerRef.current;
      const measure = measureRef.current;
      if (!container || !measure) return;

      const containerWidth = container.offsetWidth;
      measure.style.fontSize = `${REFERENCE_PX}px`;
      const naturalWidth = measure.scrollWidth;
      if (!containerWidth || !naturalWidth) return;

      const next = (containerWidth / naturalWidth) * REFERENCE_PX;
      setFontSize(Math.min(maxFontSize, Math.max(minFontSize, next)));
    };

    fit();
    window.addEventListener('resize', fit);

    // Re-fit once the real webfont swaps in — its metrics can differ
    // slightly from the fallback font used on first paint.
    if (document.fonts?.ready) {
      document.fonts.ready.then(fit);
    }

    return () => window.removeEventListener('resize', fit);
  }, [text, minFontSize, maxFontSize]);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Invisible twin, used only to measure natural text width */}
      <Tag
        ref={measureRef}
        aria-hidden="true"
        className={`invisible absolute left-0 top-0 whitespace-nowrap ${className}`}
      >
        {text}
      </Tag>
      <Tag className={`whitespace-nowrap ${className}`} style={{ fontSize: `${fontSize}px` }}>
        {text}
      </Tag>
    </div>
  );
};

const ContactButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="group flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/20 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-blue-100 backdrop-blur transition-all hover:border-blue-400 hover:bg-blue-500/30 hover:text-white sm:px-6 sm:py-3 sm:text-sm cursor-pointer"
  >
    Let&apos;s talk
    <span className="transition-transform group-hover:translate-x-0.5">→</span>
  </button>
);

const ResumeButton = ({ href }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="group flex items-center gap-2 rounded-full border border-slate-500/50 bg-white/5 px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-slate-200 backdrop-blur transition-all hover:border-slate-400 hover:bg-white/10 hover:text-white sm:px-6 sm:py-3 sm:text-sm"
  >
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-3.5 w-3.5 opacity-70"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
      />
    </svg>
    Resume
    <span className="opacity-60">↗</span>
  </a>
);

/**
 * Static background ring decoration, ported over from the previous Hero:
 * a solid mid ring, a slightly-larger dashed outer ring, a soft blurred
 * glow core, and two small glowing orbit dots. Sized in px breakpoints
 * (rather than vw) so it scales in step with the circular portrait next
 * to it instead of the viewport.
 */
const TechCircle = () => (
  <div
    className="
      pointer-events-none absolute left-1/2 top-1/2 aspect-square
      w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full
      border border-blue-500/30
      sm:w-[380px]
      md:w-[460px]
      lg:w-[540px]
      xl:w-[600px]
    "
  >
    {/* Inner ring */}
    <div className="absolute inset-[7%] rounded-full border border-blue-400/20" />

    {/* Dashed outer ring */}
    <div className="absolute -inset-[5%] rounded-full border border-dashed border-slate-500/30" />

    {/* Glow */}
    <div className="absolute inset-[15%] rounded-full bg-blue-500/[0.08] blur-[50px]" />

    {/* Orbit dot */}
    <span className="absolute right-[5%] top-[28%] h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_18px_5px_rgba(59,130,246,0.55)]" />

    {/* Second orbit dot */}
    <span className="absolute bottom-[16%] left-[5%] h-1.5 w-1.5 rounded-full bg-blue-300 shadow-[0_0_15px_4px_rgba(59,130,246,0.45)]" />
  </div>
);

const Hero = ({ onContactClick }) => {
  const firstName = personal.name?.split(' ')[0]?.toUpperCase() ?? personal.name?.toUpperCase();

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col overflow-hidden bg-[#0c0c0c] pt-4"
    >
      <Navbar />

      {/* ========== MAIN CONTENT ========== */}
      <div className="relative z-10 flex flex-1 flex-col pt-5 sm:pt-6 md:pt-8">
        {/* Name block – left side on large screens */}
        <div className="relative px-5 pt-6 sm:px-8 sm:pt-4 md:px-10 md:pt-2 lg:pt-0">
          {/* “Hi, i’m” */}
          <FadeIn delay={0.1} y={20}>
            <p className="font-mono text-base text-slate-300 sm:text-lg md:text-xl lg:text-2xl">
              Hi, i&apos;m
            </p>
          </FadeIn>

          {/* Giant name – sits behind / overlaps the portrait, always fills full width */}
          <FadeIn delay={0.2} y={40} className="w-full">
            <FitText
              text={firstName}
              className="
                pointer-events-none select-none
                bg-gradient-to-b from-white via-slate-200 to-slate-500
                bg-clip-text font-black uppercase leading-[0.85]
                tracking-tighter text-transparent
              "
              minFontSize={40}
              maxFontSize={480}
            />
          </FadeIn>

          {/* Role tag */}
          <FadeIn delay={0.35} y={15} className="mt-1 sm:mt-2">
            <p className="font-mono text-sm text-blue-400 sm:text-base md:text-lg">
              <span className="text-slate-600">&lt;</span>
              {personal.role || 'Full Stack Developer'}
              <span className="text-slate-600"> /&gt;</span>
            </p>
          </FadeIn>
        </div>

        {/* Portrait + glowing ring – centered, magnetic */}
        {personal.profileImage && (
          <div className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center">
            <Magnet
              padding={160}
              strength={3.5}
              className="pointer-events-auto relative"
            >
              <FadeIn delay={0.5} y={30}>
                <div className="relative">
                  {/* Background tech circle (ported from previous version) */}
                  <TechCircle />

                  {/* Small accent dots */}
                  <span className="absolute -right-2 top-1/4 h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_2px_rgba(59,130,246,0.8)] sm:-right-3" />
                  <span className="absolute -left-3 bottom-1/3 h-1 w-1 rounded-full bg-blue-300 shadow-[0_0_6px_1px_rgba(96,165,250,0.7)]" />
                  <span className="absolute right-1/4 -bottom-2 h-1.5 w-1.5 rounded-full bg-cyan-400/80 shadow-[0_0_8px_2px_rgba(34,211,238,0.6)]" />

                  {/* Portrait with blue outline */}
                  <div className="relative z-10 overflow-hidden rounded-full">
                    {/* Blue rim */}
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        boxShadow:
                          '0 0 0 2px rgba(59,130,246,0.7), 0 0 25px 4px rgba(59,130,246,0.35)',
                      }}
                    />
                    <img
                      src={personal.profileImage}
                      alt={`${personal.name} portrait`}
                      draggable={false}
                      className="
                        relative z-10 object-cover object-top select-none
                        h-[240px] w-[240px]
                        sm:h-[280px] sm:w-[280px]
                        md:h-[340px] md:w-[340px]
                        lg:h-[400px] lg:w-[400px]
                        xl:h-[440px] xl:w-[440px]
                      "
                      style={{
                        maskImage:
                          'radial-gradient(circle at 50% 40%, black 55%, transparent 85%)',
                        WebkitMaskImage:
                          'radial-gradient(circle at 50% 40%, black 55%, transparent 85%)',
                        WebkitUserDrag: 'none',
                      }}
                    />
                  </div>
                </div>
              </FadeIn>
            </Magnet>
          </div>
        )}
      </div>

      {/* ========== BOTTOM ROW ========== */}
      <div className="relative z-20 mt-auto flex flex-col gap-6 px-5 pb-8 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-10 md:px-10 md:pb-12">
        {/* Tagline */}
        <FadeIn delay={0.4} y={20}>
          <p
            className="
              max-w-[180px] border-l-2 border-blue-500/60 pl-3
              font-light uppercase leading-snug tracking-wide text-slate-300
              sm:max-w-[240px] sm:pl-4
              md:max-w-[280px]
            "
            style={{ fontSize: 'clamp(0.7rem, 1.5vw, 1.15rem)' }}
          >
            {personal.tagline ||
              'I BUILD DIGITAL EXPERIENCES THAT INSPIRE & PERFORM.'}
          </p>
        </FadeIn>

        {/* CTAs */}
        <FadeIn delay={0.55} y={20} className="flex flex-wrap items-center gap-3">
          {personal.resume && <ResumeButton href={personal.resume} />}
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};

export default Hero;