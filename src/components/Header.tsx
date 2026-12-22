import {useEffect, useState} from 'react';
import {ArrowUpRight, Menu, X} from 'lucide-react';
import {NAV_LINKS, scrollToSection} from '../data/siteData';
import {LogoWordmark} from './BrandMarks';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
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
      {rootMargin: '-42% 0px -52% 0px'}
    );

    sectionIds.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  const handleNav = (id: string) => {
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-[#FFC400]"
        style={{transform: `scaleX(${progress})`}}
      />

      <header
        className={`fixed inset-x-0 top-0 z-[60] border-b transition-colors duration-300 ${
          scrolled || menuOpen
            ? 'border-neutral-800 bg-[#080808]/95 backdrop-blur-sm'
            : 'border-transparent bg-transparent'
        }`}
      >
        <nav
          aria-label="Primary"
          className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-8 px-6 lg:px-12"
        >
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#home"
            aria-label="ClickBee Media, back to top"
            onClick={(e) => {
              e.preventDefault();
              handleNav('home');
            }}
            className="block shrink-0"
          >
            <LogoWordmark className="w-[148px] sm:w-[172px]" />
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
                    className={`link-underline shrink-0 whitespace-nowrap text-sm font-medium transition-colors duration-200 ${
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
          <div className="border-t border-neutral-800 bg-[#080808] px-6 py-8 md:hidden">
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(link.id);
                    }}
                    className={`display block py-1 text-3xl transition-colors ${
                      activeId === link.id ? 'text-[#FFC400]' : 'text-white hover:text-[#FFC400]'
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
    </>
  );
}
