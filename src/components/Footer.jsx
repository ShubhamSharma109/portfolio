import { Heart } from 'lucide-react';
import { personal } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="bg-[#0c0c0c] border-t border-slate-800 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm">
          © {new Date().getFullYear()} {personal.name}
        </p>
      </div>
    </footer>
  );
};

export default Footer;
