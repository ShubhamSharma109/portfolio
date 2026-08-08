import { skills } from '../data/portfolioData';
import Section from './ui/Section';
import SectionTitle from './ui/SectionTitle';

const Skills = () => {
  return (
    <Section id="skills" className="bg-slate-900/40">
      <SectionTitle title="Skills" subtitle="Tools and technologies I work with" />
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, i) => (
          <div
            key={group.category}
            className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 transition-colors hover:border-blue-500/50"
            data-aos="zoom-in"
            data-aos-delay={i * 100}
          >
            <h3 className="mb-4 font-semibold text-white">{group.category}</h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="cursor-default rounded-lg border border-slate-600/50 bg-slate-700/60 px-3 py-1.5 text-sm text-slate-200 transition-colors hover:border-blue-500/30 hover:bg-blue-500/15 hover:text-blue-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
