import {MARQUEE_WORDS} from '../data/siteData';

export function Marquee() {
  const repeated = [...MARQUEE_WORDS, ...MARQUEE_WORDS];

  return (
    <div
      aria-hidden="true"
      className="marquee-wrapper overflow-hidden border-y border-neutral-800 bg-[#080808] py-5 sm:py-10"
    >
      <div className="marquee-track">
        {repeated.map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center">
            <span
              className={`display px-5 text-3xl sm:px-10 sm:text-6xl lg:text-7xl ${
                index % 2 === 1 ? 'outline-text' : 'text-white'
              }`}
            >
              {word}
            </span>
            <span className="h-2.5 w-2.5 rotate-45 bg-[#FFC400] sm:h-4 sm:w-4" />
          </span>
        ))}
      </div>
    </div>
  );
}
