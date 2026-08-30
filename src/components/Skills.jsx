import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { skills } from '../data/portfolioData';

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
const Skills = () => {
  return (
    <div className='bg-[#0c0c0c]'>
    <section
      id="capabilities"
      className="rounded-t-[40px] bg-white px-5 py-20 sm:rounded-t-[50px] sm:px-8 sm:py-24 md:rounded-t-[60px] md:px-10 md:py-32"
    >
      {/* Capabilities heading */}
      <div className="mb-14 flex flex-col gap-6 sm:mb-16 md:flex-row md:items-end md:justify-between md:gap-10">
        <h2
          className="font-black uppercase leading-[0.95] tracking-tight text-slate-950"
          style={{ fontSize: 'clamp(2.75rem, 8vw, 6rem)' }}
        >
          Capabilities
        </h2>

        <p className="max-w-sm font-light leading-relaxed text-slate-600 sm:text-lg">
          A practical engineering range shaped by real-time systems, payment
          integrations, and production delivery.
        </p>
      </div>

      {/* Rows */}
      <div className="mx-auto max-w-7xl border-t border-slate-200">
        {skills.map((group, i) => (
          <FadeIn
            key={group.category}
            delay={i * 0.08}
            y={24}
            className="group flex flex-col gap-4 border-b border-slate-200 py-8 sm:flex-row sm:items-center sm:gap-8 sm:py-10 md:py-12"
          >
            {/* Number */}
            <span className="font-mono text-sm text-slate-400 sm:w-12 sm:flex-shrink-0">
              {String(i + 1).padStart(2, '0')}
            </span>

            <div className="flex-1">
              {group.kicker && (
                <p className="mb-1.5 font-mono text-xs uppercase tracking-[0.15em] text-slate-500">
                  {group.kicker}
                </p>
              )}

              {/* Category */}
              <h3 className="text-xl font-semibold uppercase tracking-tight text-slate-950 sm:text-2xl md:text-3xl">
                {group.category}
              </h3>

              {group.description && (
                <p className="mt-3 max-w-xl font-light leading-relaxed text-slate-600">
                  {group.description}
                </p>
              )}

              {/* Skills */}
              <div className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="cursor-default rounded-full border border-slate-300 bg-slate-100 px-3.5 py-1.5 text-sm text-slate-700 transition-all duration-200 hover:border-slate-500 hover:bg-slate-200 hover:text-slate-950"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}
      </div>
    </section>
    </div>
  );
};
export default Skills;