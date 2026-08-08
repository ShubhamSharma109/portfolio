import { Briefcase, ChevronRight } from 'lucide-react';
import { experiences } from '../data/portfolioData';
import Section from './ui/Section';
import SectionTitle from './ui/SectionTitle';
import Badge from './ui/Badge';

const Experience = () => {
  return (
    <Section id="experience">
      <SectionTitle title="Experience" subtitle="My professional journey" />
      <div className="relative pl-6 sm:pl-8">
        {/* Timeline line */}
        <div className="absolute bottom-2 left-2 top-2 w-px bg-slate-700 sm:left-3" />

        <div className="space-y-6 sm:space-y-8">
          {experiences.map((exp, i) => (
            <div key={exp.id} className="relative" data-aos="fade-up" data-aos-delay={i * 120}>
              {/* Dot */}
              <div className="absolute -left-6 top-1.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-blue-500 bg-slate-800 sm:-left-8">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500" />
              </div>

              <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-5 transition-colors hover:border-blue-500/50 sm:p-6">
                <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-2 text-lg font-semibold text-white">
                      <Briefcase size={18} className="text-blue-500" />
                      {exp.title}
                    </h3>
                    <p className="text-slate-300">
                      {exp.company} · <span className="text-slate-400">{exp.location}</span>
                    </p>
                  </div>
                  <div className="flex flex-col items-start gap-1 sm:items-end">
                    <span className="text-xs font-mono text-slate-400">{exp.period}</span>
                    {exp.current && <Badge label="Current" variant="green" />}
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.points.map((point, i) => (
                    <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-300">
                      <ChevronRight size={16} className="mt-0.5 flex-shrink-0 text-blue-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Experience;
