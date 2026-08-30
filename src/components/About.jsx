import { useEffect, useRef, useState } from 'react';
import { personal, aboutDecor } from '../data/portfolioData';
import Section from './ui/Section';

/**
 * Lightweight fade/slide-in on mount — local stand-in for Motion.FadeIn,
 * matching the one used in Hero. Supports x and y offsets.
 */
const FadeIn = ({ children, delay = 0, x = 0, y = 20, duration = 0.8, className = '' }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay * 1000);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={className}
      style={{
        transform: visible ? 'translate(0, 0)' : `translate(${x}px, ${y}px)`,
        opacity: visible ? 1 : 0,
        transition: `transform ${duration}s cubic-bezier(0.16, 1, 0.3, 1), opacity ${duration}s ease-out`,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Word-by-word reveal — local stand-in for Motion.AnimatedText.
 * Splits text into words and staggers their fade/slide-in on scroll into view.
 */
const AnimatedText = ({ text, className = '', style = {} }) => {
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
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = text.split(' ');

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, i) => (
        <span
          key={i}
          style={{
            display: 'inline-block',
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(12px)',
            transition: `opacity 0.5s ease-out ${i * 0.015}s, transform 0.5s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.015}s`,
          }}
        >
          {word}
          {i < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </p>
  );
};

const ContactButton = ({ href = '#contact', onClick }) => (
  <a
    href={href}
    onClick={onClick}
    className="rounded-full border border-slate-500/60 bg-white/5 px-6 py-3 font-mono text-xs uppercase tracking-widest text-slate-100 backdrop-blur transition-colors hover:border-blue-400 hover:bg-blue-400/10 hover:text-blue-300 sm:text-sm"
  >
    Let&apos;s talk →
  </a>
);

const About = ({ onContactClick }) => {
  return (
    <section
      id="about"
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#0c0c0c] px-5 py-24 sm:px-8 sm:py-28 md:px-10 md:py-32"
      style={{ overflowX: 'clip' }}
    >
      {/* Floating decor — only renders once you add these images to portfolioData.aboutDecor.
          Hidden below sm: at phone widths there isn't room for corner art without it
          colliding with the heading or the bio text, so it fades in from tablet up. */}
      {aboutDecor?.moon && (
        <FadeIn
          delay={0.1}
          x={-80}
          y={0}
          duration={0.9}
          className="pointer-events-none absolute left-[2%] top-[4%] hidden sm:block md:left-[4%]"
        >
          <img src={aboutDecor.moon} alt="" className="w-[110px] md:w-[160px] lg:w-[210px]" />
        </FadeIn>
      )}
      {aboutDecor?.bottomLeft && (
        <FadeIn
          delay={0.25}
          x={-80}
          y={0}
          duration={0.9}
          className="pointer-events-none absolute bottom-[6%] left-[3%] hidden md:block lg:left-[10%]"
        >
          <img src={aboutDecor.bottomLeft} alt="" className="w-[110px] lg:w-[180px]" />
        </FadeIn>
      )}
      {aboutDecor?.lego && (
        <FadeIn
          delay={0.15}
          x={80}
          y={0}
          duration={0.9}
          className="pointer-events-none absolute right-[2%] top-[4%] hidden sm:block md:right-[4%]"
        >
          <img src={aboutDecor.lego} alt="" className="w-[110px] md:w-[160px] lg:w-[210px]" />
        </FadeIn>
      )}
      {aboutDecor?.bottomRight && (
        <FadeIn
          delay={0.3}
          x={80}
          y={0}
          duration={0.9}
          className="pointer-events-none absolute bottom-[6%] right-[3%] hidden md:block lg:right-[10%]"
        >
          <img src={aboutDecor.bottomRight} alt="" className="w-[120px] lg:w-[220px]" />
        </FadeIn>
      )}

      <div className="relative z-10 flex w-full flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <FadeIn delay={0} y={40}>
          <h2
            className="bg-gradient-to-b from-white via-slate-200 to-slate-500 bg-clip-text text-center font-black uppercase leading-[0.95] text-transparent"
            style={{ fontSize: 'clamp(2.5rem, 9vw, 6rem)' }}
          >
            About me
          </h2>
        </FadeIn>

        <div className="flex w-full flex-col items-center gap-12 sm:gap-16 md:gap-24">
          <AnimatedText
            text={personal.about}
            className="mx-auto max-w-[42rem] text-center font-medium leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 2.2vw, 1.35rem)' }}
          />
          <FadeIn delay={0.2} y={20}>
            <ContactButton href="#contact" onClick={onContactClick} />
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default About;