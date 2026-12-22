export function LogoWordmark({className = ''}: {className?: string}) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden ${className}`}
      style={{aspectRatio: '1060 / 205'}}
    >
      <img
        src="/assets/aistudio/image_79e8919f.png"
        alt="ClickBee Media"
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none mix-blend-lighten"
        style={{width: '118.3%', left: '-11.32%', top: '-251.2%'}}
      />
    </span>
  );
}

interface BeeMarkProps {
  className?: string;
}

export function BeeMark({className = ''}: BeeMarkProps) {
  return (
    <svg
      viewBox="0 0 96 84"
      aria-hidden="true"
      className={`block ${className}`}
      fill="none"
    >
      {/* Left wing */}
      <path
        d="M44 37C34 19 14 14 9 25C4 35 16 49 38 46"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Right wing */}
      <path
        d="M52 37C62 19 82 14 87 25C92 35 80 49 58 46"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.16"
      />
      {/* Antennae */}
      <path
        d="M41 18C38 11 33 8 29 9M55 18C58 11 63 8 67 9"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="48" cy="21" r="8" fill="currentColor" />
      {/* Body */}
      <path
        d="M48 29C58 29 63 39 63 51C63 63 56 72 48 77C40 72 33 63 33 51C33 39 38 29 48 29Z"
        fill="currentColor"
      />
      {/* Obsidian stripes */}
      <path
        d="M34.5 45H61.5M34 55H62M38.5 65H57.5"
        stroke="#080808"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface BuzzStampProps {
  className?: string;
}

export function BuzzStamp({className = ''}: BuzzStampProps) {
  return (
    <div
      role="img"
      aria-label="Get your brand buzzing"
      className={`stamp relative flex aspect-square items-center justify-center rounded-full bg-[#FFC400] text-[#080808] ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="stamp-ring absolute inset-0 h-full w-full"
      >
        <defs>
          <path
            id="cb-stamp-circle"
            d="M100 100 m-72 0 a72 72 0 1 1 144 0 a72 72 0 1 1 -144 0"
          />
        </defs>
        <text
          fill="currentColor"
          fontSize="17.5"
          fontWeight="700"
          letterSpacing="1.6"
          style={{fontFamily: 'Lexend, sans-serif'}}
        >
          <textPath href="#cb-stamp-circle" textLength="446" lengthAdjust="spacing">
            GET YOUR BRAND BUZZING ·
          </textPath>
        </text>
      </svg>
      <BeeMark className="relative w-[36%]" />
    </div>
  );
}
