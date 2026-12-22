import {useEffect, useRef, useState} from 'react';
import {ArrowRight} from 'lucide-react';
import {
  GROWTH_ENQUIRIES,
  GROWTH_MONTHS,
  WHY_US_REASONS,
} from '../data/siteData';
import {SectionKicker} from './SectionKicker';

function buildPath(points: [number, number][]): string {
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');
}

function GrowthChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      {threshold: 0.2}
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const dims = isMobile
    ? {W: 400, H: 330, l: 34, r: 16, t: 54, b: 36, fs: 11, dot: 3.5}
    : {W: 1000, H: 460, l: 56, r: 36, t: 68, b: 46, fs: 13, dot: 5};

  const baselineY = dims.H - dims.b;
  const xFor = (i: number) => dims.l + (i * (dims.W - dims.l - dims.r)) / 11;
  const yFor = (val: number) => dims.t + (1 - val / 100) * (baselineY - dims.t);

  const pts: [number, number][] = GROWTH_ENQUIRIES.map((v, i) => [xFor(i), yFor(v)]);
  const beforePts = pts.slice(0, 6);
  const afterPts = pts.slice(5);
  const splitX = (xFor(5) + xFor(6)) / 2;

  const areaPath = (segment: [number, number][]) =>
    `${buildPath(segment)} L${segment[segment.length - 1][0].toFixed(1)} ${baselineY} L${segment[0][0].toFixed(1)} ${baselineY} Z`;

  return (
    <div ref={containerRef} className="w-full">
      <svg
        viewBox={`0 0 ${dims.W} ${dims.H}`}
        role="img"
        aria-label="Illustrative monthly enquiries graph showing growth from 22 to 92 enquiries over twelve months"
        className="h-auto w-full select-none"
        style={{fontFamily: 'Lexend, sans-serif'}}
      >
        {/* Before / After shading zones */}
        <rect
          x={dims.l}
          y={dims.t - 38}
          width={splitX - dims.l}
          height={baselineY - dims.t + 38}
          fill="#121212"
        />
        <rect
          x={splitX}
          y={dims.t - 38}
          width={dims.W - dims.r - splitX}
          height={baselineY - dims.t + 38}
          fill="#17130A"
        />

        {/* Horizontal gridlines */}
        {[0, 25, 50, 75, 100].map((tick) => (
          <g key={tick}>
            <line
              x1={dims.l}
              x2={dims.W - dims.r}
              y1={yFor(tick)}
              y2={yFor(tick)}
              stroke="#262626"
              strokeWidth="1"
            />
            <text
              x={dims.l - 10}
              y={yFor(tick) + dims.fs / 3}
              textAnchor="end"
              fontSize={dims.fs}
              fill="#737373"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {tick}
            </text>
          </g>
        ))}

        {/* Zone headings */}
        <text
          x={(dims.l + splitX) / 2}
          y={dims.t - 15}
          textAnchor="middle"
          fontSize={dims.fs}
          fontWeight="600"
          letterSpacing="0.8"
          fill="#A3A3A3"
        >
          Before we enter
        </text>
        <text
          x={(splitX + dims.W - dims.r) / 2}
          y={dims.t - 15}
          textAnchor="middle"
          fontSize={dims.fs}
          fontWeight="600"
          letterSpacing="0.8"
          fill="#FFC400"
        >
          After we enter
        </text>

        {/* Area fills */}
        <path
          d={areaPath(beforePts)}
          fill="#8A8A8A"
          fillOpacity={visible ? 0.14 : 0}
          style={{transition: 'fill-opacity 0.6s ease 0.2s'}}
        />
        <path
          d={areaPath(afterPts)}
          fill="#FFC400"
          fillOpacity={visible ? 0.16 : 0}
          style={{transition: 'fill-opacity 0.6s ease 0.45s'}}
        />

        {/* Entry divider */}
        <line
          x1={splitX}
          x2={splitX}
          y1={dims.t - 38}
          y2={baselineY}
          stroke="#FFC400"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          strokeOpacity="0.8"
        />

        {/* Lines */}
        <path
          d={buildPath(beforePts)}
          fill="none"
          stroke="#8A8A8A"
          strokeWidth={isMobile ? 2.5 : 3.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d={buildPath(afterPts)}
          fill="none"
          stroke="#FFC400"
          strokeWidth={isMobile ? 3 : 4.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Interactive data points */}
        {pts.map(([cx, cy], idx) => {
          const isAfter = idx >= 5;
          const isEnd = idx === 11;
          const isHovered = hoveredIdx === idx;

          return (
            <g key={GROWTH_MONTHS[idx]}>
              <circle
                cx={cx}
                cy={cy}
                r={isEnd ? dims.dot * 1.9 : dims.dot + (isHovered ? 2.5 : 0)}
                fill={isAfter ? '#FFC400' : '#B5B5B5'}
                stroke="#080808"
                strokeWidth={isEnd || isHovered ? 2.5 : 0}
              />
              <circle
                cx={cx}
                cy={cy}
                r={isMobile ? 16 : 24}
                fill="transparent"
                tabIndex={0}
                role="button"
                aria-label={`${GROWTH_MONTHS[idx]}: ${GROWTH_ENQUIRIES[idx]} enquiries`}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(idx)}
                onBlur={() => setHoveredIdx(null)}
                className="cursor-pointer focus:outline-none"
              />
              {isHovered && idx !== 0 && !isEnd && (
                <g>
                  <rect
                    x={cx - 38}
                    y={cy - dims.dot - 34}
                    width="76"
                    height="24"
                    rx="4"
                    fill="#080808"
                    stroke={isAfter ? '#FFC400' : '#525252'}
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y={cy - dims.dot - 18}
                    textAnchor="middle"
                    fontSize={dims.fs - 1}
                    fontWeight="600"
                    fill={isAfter ? '#FFC400' : '#FFFFFF'}
                    style={{fontVariantNumeric: 'tabular-nums'}}
                  >
                    {GROWTH_MONTHS[idx]}: {GROWTH_ENQUIRIES[idx]}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Anchor callouts */}
        <text
          x={pts[0][0] + 4}
          y={pts[0][1] - 18}
          fontSize={dims.fs + 1}
          fontWeight="600"
          fill="#D4D4D4"
          style={{fontVariantNumeric: 'tabular-nums'}}
        >
          22 enquiries
        </text>
        <text
          x={pts[11][0]}
          y={pts[11][1] - (isMobile ? 16 : 22)}
          textAnchor="end"
          fontSize={dims.fs + 3}
          fontWeight="700"
          fill="#FFC400"
          style={{fontVariantNumeric: 'tabular-nums'}}
        >
          92 enquiries
        </text>

        {/* Month labels */}
        {GROWTH_MONTHS.map((m, idx) => (
          <text
            key={m}
            x={xFor(idx)}
            y={dims.H - 12}
            textAnchor="middle"
            fontSize={dims.fs}
            fill={idx >= 6 ? '#D4D4D4' : '#8A8A8A'}
          >
            {isMobile ? m[0] : m}
          </text>
        ))}
      </svg>
    </div>
  );
}

export function WhyUs() {
  return (
    <section
      id="why-us"
      className="relative bg-[#141414] py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 lg:px-12">
        <SectionKicker index="02">Why Us</SectionKicker>

        <h2 className="display h-section reveal max-w-4xl">
          <span className="block text-neutral-500">From invisible</span>
          <span className="block text-[#FFC400]">to unmissable.</span>
        </h2>

        <div className="mt-14 grid gap-8 lg:mt-20 lg:grid-cols-12">
          <div className="reveal lg:col-span-5">
            <p className="text-xl font-medium leading-snug text-white sm:text-2xl">
              We don&rsquo;t just focus on likes and views. We focus on building
              marketing that moves your business forward.
            </p>
          </div>
          <div className="reveal lg:col-span-5 lg:col-start-8">
            <p className="text-base leading-relaxed text-neutral-400">
              The day we enter your business, the graph changes. Here is the
              shape we work towards: monthly enquiries, before and after ClickBee
              Media steps in.
            </p>
          </div>
        </div>

        {/* Growth chart panel */}
        <div className="reveal mt-14 border border-neutral-800 bg-[#080808] p-4 sm:p-8 lg:mt-20 lg:p-12">
          <GrowthChart />

          <div className="mt-6 grid grid-cols-2 items-center gap-y-4 border border-neutral-800 bg-[#141414] px-5 py-5 sm:grid-cols-3 sm:px-8 sm:py-7">
            <span className="col-span-2 text-sm text-neutral-400 sm:col-span-1 sm:text-lg">
              Monthly enquiries
            </span>
            <span className="flex items-center gap-3 text-2xl font-bold tabular-nums text-white sm:justify-center sm:text-4xl">
              22
              <ArrowRight className="text-neutral-500" size={24} />
              92
            </span>
            <span className="display text-right text-3xl tabular-nums text-[#FFC400] sm:text-5xl">
              +318%
            </span>
          </div>

          <p className="mt-5 text-xs italic text-neutral-500 sm:text-sm">
            Illustrative example only. This chart shows the kind of growth we aim
            for, not the results of an actual client.
          </p>
        </div>

        {/* Six reasons grid */}
        <div className="mt-24 lg:mt-32">
          <h3 className="display reveal text-2xl text-white sm:text-4xl">
            Six reasons brands choose us
          </h3>

          <ul className="mt-10 grid border-t border-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_US_REASONS.map((reason, idx) => (
              <li
                key={reason.title}
                className="reveal water group border-b border-neutral-800 px-6 py-8 transition-colors sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:py-10"
              >
                <span className="fill-text font-mono text-xs tabular-nums tracking-[0.16em] text-neutral-500">
                  0{idx + 1}.
                </span>
                <h4 className="fill-text mt-5 text-xl font-semibold text-white">
                  {reason.title}
                </h4>
                <p className="fill-text mt-3 text-sm leading-relaxed text-neutral-400">
                  {reason.text}
                </p>
              </li>
            ))}
          </ul>

          <p className="reveal mt-14 text-lg text-white sm:text-2xl">
            Our promise:{' '}
            <span className="text-[#FFC400]">service first, partnership always.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
