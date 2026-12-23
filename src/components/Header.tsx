import {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {NAV_LINKS, scrollToSection} from '../data/siteData';
import {LogoWordmark} from './BrandMarks';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [...NAV_LINKS.map((l) => l.id), 'connect'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {rootMargin: '-35% 0px -55% 0px'}
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    setActiveId(id);
    scrollToSection(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[90] border-x-0 border-b border-t-0 bg-[#080808] shadow-none outline-none ring-0 transition-colors duration-300 ${
        scrolled || menuOpen ? 'border-b-neutral-800' : 'border-b-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-[64px] max-w-[1600px] items-center justify-between gap-4 border-0 px-4 outline-none ring-0 sm:h-[72px] sm:gap-8 sm:px-6 lg:px-12"
      >
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          aria-label="ClickBee Media, back to top"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="block shrink-0 bg-transparent focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70"
        >
          <LogoWordmark className="w-[136px] sm:w-[172px]" />
        </a>

        {/* Zone 2: 4 concise single-line text links */}
        <ul className="hidden items-center gap-8 md:flex lg:gap-10">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  className={`link-underline shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/70 ${
                    isActive
                      ? 'is-active text-white'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Zone 3: 1 primary CTA */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              handleNav('connect');
            }}
            className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex"
          >
            <span>Connect Now</span>
            <ArrowUpRight size={16} strokeWidth={2.2} />
          </a>

          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-11 w-11 shrink-0 items-center justify-center border border-neutral-700 text-white transition-colors duration-200 hover:border-[#FFC400] hover:text-[#FFC400] md:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div className="max-h-[calc(100svh-64px)] overflow-y-auto border-t border-neutral-800 bg-[#080808] px-5 py-7 md:hidden">
          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNav(link.id);
                  }}
                  className={`display block py-1 text-3xl transition-colors ${
                    activeId === link.id
                      ? 'text-[#FFC400]'
                      : 'text-white hover:text-[#FFC400]'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              handleNav('connect');
            }}
            className="btn btn-primary mt-8 w-full justify-between !py-4"
          >
            <span>Connect Now</span>
            <ArrowUpRight size={18} strokeWidth={2.2} />
          </a>
        </div>
      )}
    </header>
  );
}
