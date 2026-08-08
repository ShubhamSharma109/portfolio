import { ArrowDown } from 'lucide-react';
import { personal } from '../data/portfolioData';
import Badge from './ui/Badge';
import CodeWindow from './ui/CodeWindow';

const codeLines = [
  <span><span className="text-violet-400">const</span> <span className="text-sky-400">developer</span> = {'{'}</span>,
  <span>  <span className="text-emerald-400">name</span>: <span className="text-amber-300">'Shubham Sharma'</span>,</span>,
  <span>  <span className="text-emerald-400">role</span>: <span className="text-amber-300">'Full Stack Developer'</span>,</span>,
  <span>  <span className="text-emerald-400">stack</span>: [<span className="text-amber-300">'React'</span>, <span className="text-amber-300">'Node'</span>, <span className="text-amber-300">'PostgreSQL'</span>, <span className="text-amber-300">'MongoDB'</span>],</span>,
  <span>  <span className="text-emerald-400">status</span>: <span className="text-amber-300">'available'</span>,</span>,
  <span>  <span className="text-emerald-400">ship</span>: <span className="text-violet-400">{'() =>'}</span> <span className="text-amber-300">'production-ready code'</span>,</span>,
  <span>{'}'}</span>,
];

const Hero = ({ onContactClick }) => {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pb-14 pt-24 sm:px-6 sm:pb-16 sm:pt-28 md:pt-24 lg:px-8"
    >
      {/* Background grid + glows */}
      <div className="absolute inset-0 bg-slate-900">
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute -left-16 top-1/4 h-64 w-64 rounded-full bg-blue-500/20 blur-3xl sm:-left-24 sm:h-96 sm:w-96" />
        <div className="absolute -right-16 bottom-1/4 h-64 w-64 rounded-full bg-emerald-500/10 blur-3xl sm:-right-24 sm:h-96 sm:w-96" />
      </div>

      <div className="relative z-10 grid w-full max-w-6xl items-center gap-8 sm:gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div className="text-center md:text-left">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 sm:mb-5">
            <span className="relative flex h-2 w-2 flex-shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="font-mono text-xs text-emerald-400 sm:text-sm">$ status: available</span>
          </div>

          <h1 className="mb-3 text-4xl font-bold leading-[1.05] text-white sm:text-5xl sm:leading-[0.95] md:text-5xl lg:text-6xl xl:text-7xl break-words">
            {personal.name}
          </h1>
          <p className="mb-4 font-mono text-base font-medium text-blue-400 sm:text-lg md:text-xl lg:text-2xl">
            <span className="text-slate-500">{'<'}</span>{personal.role}<span className="text-slate-500">{' />'}</span>
          </p>
          <p className="mx-auto mb-6 max-w-lg text-sm text-slate-400 sm:text-base md:mx-0 md:text-left">
            <span className="text-slate-600">// </span>{personal.tagline}
          </p>

          <div className="mb-7 flex flex-wrap justify-center gap-2 md:justify-start">
            <Badge label="React.js" variant="blue" />
            <Badge label="Node.js" variant="blue" />
            <Badge label="MongoDB" variant="green" />
            <Badge label="PostgreSQL" variant="green" />
          </div>

          <div className="flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="w-full max-w-xs rounded-xl border border-slate-600 px-6 py-3 text-center font-mono text-sm font-medium text-slate-200 transition-colors hover:border-blue-500 hover:text-white sm:w-auto sm:max-w-none"
            >
              {'> '}view_projects
            </a>
          </div>
        </div>

        {/* Developer code window visual */}
        <div className="flex justify-center md:justify-end">
          <div className="group relative w-full max-w-[22rem] sm:max-w-[26rem] md:max-w-[24rem] lg:max-w-[28rem]">
            <div className="absolute -inset-3 rounded-2xl bg-gradient-to-tr from-blue-500/30 to-emerald-400/20 opacity-60 blur-2xl transition-opacity group-hover:opacity-100" />
            <div className="relative w-full overflow-hidden rounded-xl">
              <CodeWindow
                title="developer.js"
                avatar={personal.profileImage}
                lines={codeLines}
              />
              {personal.profileImage && (
                <div className="absolute -bottom-4 -right-4 hidden sm:block">
                  <img
                    src={personal.profileImage}
                    alt={personal.name}
                    className="h-16 w-16 rounded-xl border-2 border-slate-800 object-cover shadow-lg md:h-20 md:w-20"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;