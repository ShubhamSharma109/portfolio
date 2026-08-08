import { MapPin, Languages } from 'lucide-react';
import { personal, languages } from '../data/portfolioData';
import Section from './ui/Section';
import SectionTitle from './ui/SectionTitle';
import Badge from './ui/Badge';

const About = () => {
  return (
    <Section id="about">
      <SectionTitle title="About Me" subtitle="A quick introduction" />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 md:gap-8">
        <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 md:col-span-2 md:p-8" data-aos="fade-right">
          <p className="leading-relaxed text-slate-300">{personal.about}</p>
        </div>
        <div className="space-y-4" data-aos="fade-left" data-aos-delay="150">
          <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6">
            <div className="mb-2 flex items-center gap-2 text-slate-300">
              <MapPin size={18} className="text-blue-500" />
              <span className="text-sm font-medium">Location</span>
            </div>
            <p className="text-white">{personal.location}</p>
          </div>
          <div className="rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6">
            <div className="mb-3 flex items-center gap-2 text-slate-300">
              <Languages size={18} className="text-blue-500" />
              <span className="text-sm font-medium">Languages</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {languages.map((lang) => (
                <Badge key={lang} label={lang} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;
