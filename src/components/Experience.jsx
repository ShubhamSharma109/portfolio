import { useEffect, useRef, useState } from 'react';
import { experiences } from '../data/portfolioData';

const FadeIn = ({
  children,
  delay = 0,
  y = 20,
  className = '',
}) => {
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
        transform: visible
          ? 'translateY(0)'
          : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
        transition: `transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s,
          opacity 0.8s ease-out ${delay}s`,
      }}
    >
      {children}
    </div>
  );
};

const Experience = () => {
  return (
    <div className='bg-[#0c0c0c]'>
      <section
        id="experience"
        className="rounded-t-[40px] bg-white px-5 py-20
        sm:rounded-t-[50px] sm:px-8 sm:py-24
        md:rounded-t-[60px] md:px-10 md:py-32"
      >
        {/* Heading */}
        <FadeIn
          y={30}
          className="mb-14 w-full sm:mb-16"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-10">

            {/* Heading */}
            <div className="relative w-full overflow-hidden text-center md:text-left">

              {/* Solid text */}
              <h2
                className="relative z-10 whitespace-nowrap font-black uppercase leading-[0.9] tracking-[-0.04em] text-slate-950"
                style={{
                  fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
                }}
              >
                Work
              </h2>

              {/* Outlined text */}
              <h2
                className="relative z-20 -mt-[0.5vw] whitespace-nowrap font-black uppercase leading-[0.9] tracking-[-0.04em] text-transparent"
                style={{
                  fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
                  WebkitTextStroke: '1.5px #0c0c0c',
                }}
              >
                Experience
              </h2>
            </div>

            {/* Description */}
            <p className="max-w-sm font-light leading-relaxed text-slate-600 sm:text-lg md:pb-1">
              A journey through professional experience, building scalable
              applications, real-time systems, and production-ready solutions
              for international clients.
            </p>

          </div>
        </FadeIn>

        {/* Rows */}
        <div className="mx-auto max-w-7xl border-t border-slate-200">
          {experiences.map((exp, i) => (
            <FadeIn
              key={exp.id}
              delay={i * 0.1}
              y={24}
              className="flex flex-col gap-4 border-b border-slate-200 py-8
              sm:py-10 md:flex-row md:gap-10 md:py-12"
            >
              {/* Meta: period + status */}
              <div className="flex flex-row gap-3 md:w-48 md:flex-shrink-0 md:flex-col md:gap-2">

                <span className="font-mono text-sm text-slate-500">
                  {exp.period}
                </span>

                <span
                  className={`w-fit rounded-full border px-2.5 py-0.5 text-xs font-medium ${exp.current
                    ? 'border-emerald-500/30 bg-emerald-50 text-emerald-600'
                    : 'border-slate-300 bg-slate-100 text-slate-500'
                    }`}
                >
                  {exp.current ? 'Current' : 'Completed'}
                </span>
              </div>

              {/* Role + points */}
              <div className="flex-1">

                <div className="mb-4">
                  <h3 className="text-xl font-semibold text-slate-950 sm:text-2xl">
                    {exp.title}
                  </h3>

                  <p className="mt-1 text-slate-600">
                    {exp.company}
                    <span className="text-slate-400"> · </span>
                    {exp.location}
                  </p>
                </div>

                <ul className="space-y-2.5">
                  {exp.points.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex gap-3 font-light leading-relaxed text-slate-700"
                    >
                      <span className="mt-2.5 h-1 w-1 flex-shrink-0 rounded-full bg-slate-400" />

                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Experience;