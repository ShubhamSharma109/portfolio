import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, ArrowUpRight } from 'lucide-react';
import { personal } from '../data/portfolioData';
import { LinkedinIcon } from './ui/BrandIcons';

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
        transition: `
          transform 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s,
          opacity 0.8s ease-out ${delay}s
        `,
      }}
    >
      {children}
    </div>
  );
};

const ContactButton = ({ onClick }) => (
  <button
    onClick={onClick}
    className="group inline-flex items-center cursor-pointer gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 font-mono text-sm uppercase tracking-widest text-white transition-colors hover:border-blue-400/50 hover:bg-blue-400/10 hover:text-blue-300"
  >
    Contact Me

    <ArrowUpRight
      size={18}
      className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  </button>
);

const Contact = ({ onPhoneClick }) => {
  return (
    <section
      id="contact"
      className="bg-[#0c0c0c] flex min-h-screen flex-col items-center justify-center px-5 py-20 text-center sm:px-8 sm:py-24 md:px-10 md:py-32"
    >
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
            Let&apos;s make
          </h2>

          {/* Outlined text */}
          <h2
            className="relative z-20 -mt-[0.5vw] whitespace-nowrap font-black uppercase leading-[0.9] tracking-[-0.04em] text-transparent"
            style={{
              fontSize: 'clamp(2.75rem, 9vw, 6.5rem)',
              WebkitTextStroke: '1.5px #D7E2EA',
            }}
          >
            Something real
          </h2>

        </div>
      </FadeIn>
      {/* Description */}
      <FadeIn
        delay={0.1}
        y={20}
        className="mt-6 flex justify-center sm:mt-8"
      >
        <p className="max-w-md font-light leading-relaxed text-slate-400 sm:text-lg">
          Have a product, system, or idea that needs a senior
          engineering hand? Let&apos;s talk through the shape of it.
        </p>
      </FadeIn>

      {/* Button */}
      <FadeIn
        delay={0.2}
        y={20}
        className="mt-9 flex justify-center sm:mt-10"
      >
        <ContactButton onClick={onPhoneClick} />
      </FadeIn>

      {/* Contact information */}
      <FadeIn
        delay={0.3}
        y={20}
        className="mt-14 flex w-full max-w-4xl justify-center border-t border-white/10 pt-8 sm:mt-16 sm:pt-10"
      >
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:flex-wrap sm:gap-x-10 sm:gap-y-5">

          {/* Email */}
          <a
            href={`mailto:${personal.email}`}
            className="flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <Mail size={17} className="text-slate-500" />
            {personal.email}
          </a>

          {/* Phone */}
          <button
            onClick={onPhoneClick}
            className="flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <Phone size={17} className="text-slate-500" />
            {personal.phone}
          </button>

          {/* LinkedIn */}
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
          >
            <LinkedinIcon
              size={17}
              className="text-slate-500"
            />
            LinkedIn
          </a>

        </div>
      </FadeIn>
    </section>
  );
};

export default Contact;