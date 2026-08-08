import { Phone, Mail, MapPin } from 'lucide-react';
import { personal } from '../data/portfolioData';
import Section from './ui/Section';
import SectionTitle from './ui/SectionTitle';
import { LinkedinIcon } from './ui/BrandIcons';

const Contact = ({ onPhoneClick }) => {
  const contacts = [
    {
      icon: Phone,
      label: 'Phone',
      value: personal.phone,
      onClick: onPhoneClick,
      external: false,
    },
    {
      icon: Mail,
      label: 'Email',
      value: personal.email,
      href: `mailto:${personal.email}`,
      external: false,
    },
    {
      icon: LinkedinIcon,
      label: 'LinkedIn',
      value: 'Connect with me',
      href: personal.linkedin,
      external: true,
    },
  ];

  return (
    <Section id="contact" className="bg-slate-900/40">
      <SectionTitle title="Get In Touch" subtitle="Let's build something great together" />
      <div className="mx-auto grid max-w-4xl items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {contacts.map((c, i) => {
          const Inner = (
            <div
              className="group flex h-full cursor-pointer flex-col items-center gap-3 rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 text-center transition-all duration-200 hover:border-blue-500/50 hover:bg-slate-800"
              data-aos="zoom-in"
              data-aos-delay={i * 120}
            >
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400 transition-transform group-hover:scale-110">
                <c.icon size={20} />
              </div>
              <div>
                <p className="mb-0.5 text-xs text-slate-400">{c.label}</p>
                <p className="break-all text-sm font-medium text-white">{c.value}</p>
              </div>
            </div>
          );

          return c.onClick ? (
            <button key={c.label} onClick={c.onClick} className="h-full text-left">
              {Inner}
            </button>
          ) : (
            <a
              key={c.label}
              href={c.href}
              target={c.external ? '_blank' : undefined}
              rel={c.external ? 'noopener noreferrer' : undefined}
              className="block h-full"
            >
              {Inner}
            </a>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-2 text-slate-400">
        <MapPin size={16} />
        <span className="text-sm">{personal.location}</span>
      </div>
    </Section>
  );
};

export default Contact;