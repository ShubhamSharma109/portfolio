import { GraduationCap, Award } from 'lucide-react';
import { education, certifications } from '../data/portfolioData';
import Section from './ui/Section';
import SectionTitle from './ui/SectionTitle';
import Badge from './ui/Badge';

const Education = () => {
  return (
    <Section id="education">
      <SectionTitle title="Education & Certifications" subtitle="Academic background and achievements" />

      <div className="grid gap-6 md:grid-cols-2 md:gap-8">
        {/* Education */}
        <div data-aos="fade-right">
          <h3 className="mb-5 flex items-center gap-2 font-semibold text-white">
            <GraduationCap className="text-blue-500" size={20} />
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <div
                key={edu.id}
                className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                  <h4 className="font-medium text-white">{edu.degree}</h4>
                  {edu.current && <Badge label="Current" variant="green" />}
                </div>
                <p className="text-sm text-slate-300">{edu.institution}</p>
                <div className="mt-3 flex flex-wrap gap-4 text-sm">
                  <span className="font-mono text-slate-400">{edu.period}</span>
                  <span className="font-medium text-blue-400">{edu.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div data-aos="fade-left" data-aos-delay="100">
          <h3 className="mb-5 flex items-center gap-2 font-semibold text-white">
            <Award className="text-blue-500" size={20} />
            Certifications
          </h3>
          <div className="space-y-3">
            {certifications.map((cert, i) => (
              <div
                key={cert.id}
                className="flex items-center gap-4 rounded-2xl border border-slate-700/60 bg-slate-800/50 p-5"
                data-aos="fade-up"
                data-aos-delay={i * 100}
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                  <Award size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-white">{cert.title}</h4>
                  <p className="mt-0.5 text-xs text-slate-400">{cert.issuer}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Education;
