import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '../data/portfolioData';

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setOpen(false);
  };

  return (
    <nav
      className={`absolute inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled
        ? 'pb-3 backdrop-blur-md'
        : 'bg-transparent'
        }`}
    >
      {/* Desktop / Tablet */}
      <div className="hidden items-center justify-between px-6 pt-3 md:flex md:px-10">
        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-sm font-medium uppercase tracking-wider opacity-100 transition-opacity duration-200 hover:opacity-60 md:text-base lg:text-[1.15rem]"
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* Mobile */}
      <div className="flex items-center justify-between px-5 py-5 md:hidden">
        <a
          href="#home"
          onClick={closeMenu}
          className="text-sm font-semibold uppercase tracking-wider"
        >
          Shubham
        </a>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          className="transition-opacity hover:opacity-60 cursor-pointer"
        >
          {open ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden transition-all duration-500 md:hidden ${open
          ? 'max-h-[500px] opacity-100'
          : 'max-h-0 opacity-0'
          }`}
      >
        <div className="border-t border-white/10 px-6 py-6 backdrop-blur-md">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="text-sm font-medium uppercase tracking-wider transition-opacity duration-200 hover:opacity-60"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;