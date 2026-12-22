import type {PlateKind} from '../data/siteData';

interface EditorialPlateProps {
  kind: PlateKind;
  title: string;
}

export function EditorialPlate({kind, title}: EditorialPlateProps) {
  return (
    <div
      role="img"
      aria-label={`${title} discipline diagram`}
      className="relative flex aspect-[3/2] w-full flex-col justify-between overflow-hidden border border-neutral-800 bg-[#101010] p-6 sm:p-8"
    >
      <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.14em] text-neutral-500">
        <span>{title}</span>
        <span className="text-[#FFC400]">Discipline Plate</span>
      </div>

      <div className="my-auto py-4">
        {kind === 'market-research' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full" aria-hidden="true">
            <line x1="20" y1="125" x2="340" y2="125" stroke="#262626" strokeWidth="1" />
            <line x1="20" y1="75" x2="340" y2="75" stroke="#262626" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="20" y1="25" x2="340" y2="25" stroke="#262626" strokeWidth="1" />
            <circle cx="95" cy="92" r="24" fill="none" stroke="#525252" strokeWidth="1.5" />
            <circle cx="152" cy="70" r="18" fill="none" stroke="#737373" strokeWidth="1.5" />
            <circle cx="210" cy="86" r="14" fill="none" stroke="#525252" strokeWidth="1.5" />
            <circle cx="268" cy="48" r="28" fill="#FFC400" fillOpacity="0.16" stroke="#FFC400" strokeWidth="2" />
            <circle cx="268" cy="48" r="5" fill="#FFC400" />
            <path d="M95 92 L152 70 L210 86 L268 48" fill="none" stroke="#FFC400" strokeWidth="1.5" strokeDasharray="5 5" />
            <text x="268" y="96" textAnchor="middle" fill="#FFC400" fontSize="11" fontFamily="JetBrains Mono, monospace">
              White space
            </text>
          </svg>
        )}

        {kind === 'orm' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full" aria-hidden="true">
            {[
              {y: 30, w: 260, label: '5-star sentiment', accent: true},
              {y: 62, w: 190, label: 'Verified responses', accent: false},
              {y: 94, w: 135, label: 'Listing accuracy', accent: false},
              {y: 126, w: 225, label: 'Brand trust index', accent: true},
            ].map((row) => (
              <g key={row.label}>
                <rect x="20" y={row.y - 12} width="320" height="16" fill="#181818" />
                <rect
                  x="20"
                  y={row.y - 12}
                  width={row.w}
                  height="16"
                  fill={row.accent ? '#FFC400' : '#404040'}
                  fillOpacity={row.accent ? '0.88' : '0.6'}
                />
                <text
                  x="338"
                  y={row.y - 1}
                  textAnchor="end"
                  fill="#A3A3A3"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {row.label}
                </text>
              </g>
            ))}
          </svg>
        )}

        {kind === 'graphic-design' && (
          <div className="grid grid-cols-12 gap-3" aria-hidden="true">
            <div className="col-span-5 flex aspect-[4/3] items-end border border-[#FFC400]/50 bg-[#FFC400] p-3 text-[#080808]">
              <span className="display text-3xl leading-none">Aa</span>
            </div>
            <div className="col-span-7 flex flex-col justify-between gap-3">
              <div className="grid flex-1 grid-cols-3 gap-3">
                <div className="border border-neutral-700 bg-[#1D1D1D]" />
                <div className="border border-neutral-700 bg-[#E5E5E5]" />
                <div className="border border-[#FFC400]/40 bg-[#FFC400]/20" />
              </div>
              <div className="flex h-10 items-center justify-between border border-neutral-800 px-3 font-mono text-[10px] text-neutral-400">
                <span>#080808</span>
                <span>#FFC400</span>
                <span>#FFFFFF</span>
              </div>
            </div>
          </div>
        )}

        {kind === 'seo' && (
          <svg viewBox="0 0 360 150" className="h-auto w-full" aria-hidden="true">
            <line x1="24" y1="125" x2="336" y2="125" stroke="#262626" strokeWidth="1" />
            <line x1="24" y1="80" x2="336" y2="80" stroke="#262626" strokeWidth="1" />
            <line x1="24" y1="35" x2="336" y2="35" stroke="#262626" strokeWidth="1" />
            <path
              d="M24 118 L72 110 L120 100 L168 88 L216 68 L264 46 L312 24 L336 18"
              fill="none"
              stroke="#FFC400"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M24 118 L72 110 L120 100 L168 88 L216 68 L264 46 L312 24 L336 18 L336 125 L24 125 Z"
              fill="#FFC400"
              fillOpacity="0.12"
            />
            <circle cx="312" cy="24" r="5" fill="#FFC400" stroke="#080808" strokeWidth="2" />
            <text x="304" y="16" textAnchor="end" fill="#FFC400" fontSize="11" fontFamily="JetBrains Mono, monospace">
              Page 1
            </text>
          </svg>
        )}

        {kind === 'social-media' && (
          <div className="grid grid-cols-7 gap-1.5" aria-hidden="true">
            {Array.from({length: 21}, (_, idx) => {
              const active = [1, 3, 5, 8, 10, 12, 14, 16, 19].includes(idx);
              const featured = idx === 10 || idx === 16;
              return (
                <div
                  key={idx}
                  className={`aspect-square border ${
                    featured
                      ? 'border-[#FFC400] bg-[#FFC400]'
                      : active
                        ? 'border-[#FFC400]/50 bg-[#FFC400]/20'
                        : 'border-neutral-800 bg-[#151515]'
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-neutral-800 pt-3 font-mono text-[11px] text-neutral-500">
        <span>Strategy · Execution · Reporting</span>
        <span className="tabular-nums text-neutral-400">ClickBee Media</span>
      </div>
    </div>
  );
}
