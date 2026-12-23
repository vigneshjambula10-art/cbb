import {useEffect, useState} from 'react';
import {NAV_LINKS, scrollToSection} from '../data/siteData';

const RAIL_SECTIONS = [
  ...NAV_LINKS,
  {id: 'connect', label: 'Connect'},
];

export function SectionRail() {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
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

    RAIL_SECTIONS.forEach((section) => {
      const node = document.getElementById(section.id);
      if (node) observer.observe(node);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Page sections"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {RAIL_SECTIONS.map((section, idx) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => {
              setActiveId(section.id);
              scrollToSection(section.id);
            }}
            aria-label={`Jump to ${section.label}`}
            aria-current={isActive ? 'true' : undefined}
            className="group flex cursor-pointer items-center gap-2.5 py-0.5 focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFC400]"
          >
            <span
              className={`font-mono text-[10px] tracking-[0.14em] transition-opacity duration-200 ${
                isActive
                  ? 'text-[#FFC400] opacity-100'
                  : 'text-neutral-400 opacity-0 group-hover:opacity-100'
              }`}
            >
              0{idx + 1} · {section.label}
            </span>
            <span
              aria-hidden="true"
              className={`block h-[2px] transition-all duration-200 ${
                isActive
                  ? 'w-7 bg-[#FFC400]'
                  : 'w-3 bg-neutral-600 group-hover:w-5 group-hover:bg-neutral-300'
              }`}
            />
          </button>
        );
      })}
    </nav>
  );
}
