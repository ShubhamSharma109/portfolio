import { useEffect, useRef, useState } from 'react';
import { Award } from 'lucide-react';
import { education, certifications } from '../data/portfolioData';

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

const Education = () => {
  return (
    <section id="education" className="bg-[#0c0c0c] px-5 py-20 sm:px-8 sm:py-24 md:px-10 md:py-32">

      {/* Heading */}
      <FadeIn y={30} className="w-full">
        <div className="relative w-full overflow-hidden text-center">

          {/* Gradient text */}
          <h2
            className="relative z-10 whitespace-nowrap bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text font-black uppercase leading-[0.9] tracking-[-0.04em] text-transparent"
            style={{
              fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
            }}
          >
            Build on
          </h2>

          {/* Outlined text */}
          <h2
            className="relative z-20 -mt-[0.5vw] whitespace-nowrap font-black uppercase leading-[0.9] tracking-[-0.04em] text-transparent"
            style={{
              fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
              WebkitTextStroke: '1.5px #D7E2EA',
            }}
          >
            A real base
          </h2>

        </div>
      </FadeIn>


      <div className="mx-auto mt-6 grid max-w-7xl gap-20 md:grid-cols-2 sm:mt-8">
        {/* Education */}
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Education</p>
          <div className="border-t border-white/10">
            {education.map((edu, i) => (
              <FadeIn
                key={edu.id}
                delay={i * 0.1}
                y={20}
                className="border-b border-white/10 py-7"
              >
                <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                  <h3 className="text-base font-semibold text-white sm:text-lg">{edu.degree}</h3>
                  {edu.current && (
                    <span className="w-fit flex-shrink-0 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
                      Current
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-400">{edu.institution}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <span className="font-mono text-slate-500">{edu.period}</span>
                  <span className="font-medium text-slate-300">{edu.score}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div>
          <p className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-slate-500">Certifications</p>
          <div className="border-t border-white/10">
            {certifications.map((cert, i) => (
              <FadeIn
                key={cert.id}
                delay={0.15 + i * 0.08}
                y={20}
                className="group flex items-center gap-4 border-b border-white/10 py-5"
              >
                <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-slate-400 transition-colors group-hover:border-white/20 group-hover:text-white">
                  <Award size={16} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{cert.title}</h4>
                  <p className="mt-0.5 text-xs text-slate-500">{cert.issuer}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;