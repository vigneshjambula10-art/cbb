import {MARQUEE_WORDS} from '../data/siteData';

export function Marquee() {
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden border-y border-neutral-800 bg-[#080808] py-7 sm:py-10"
    >
      <div className="marquee-track">
        {repeated.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center">
            <span
              className={`display px-6 text-4xl sm:px-10 sm:text-6xl lg:text-7xl ${
                index % 2 === 1 ? 'outline-text' : 'text-white'
              }`}
            >
              {word}
            </span>
            <span className="h-3 w-3 rotate-45 bg-[#FFC400] sm:h-4 sm:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}
