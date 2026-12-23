import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowRight, RotateCcw} from 'lucide-react';
import {
  GROWTH_ENQUIRIES,
  GROWTH_MONTHS,
  WHY_US_REASONS,
} from '../data/siteData';
import {SectionKicker} from './SectionKicker';

type Point = [number, number];

function buildLinePath(points: Point[]): string {
  if (points.length === 0) return '';
  return points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');
}

function buildAreaPath(points: Point[], baselineY: number): string {
  if (points.length < 2) return '';
  const first = points[0];
  const last = points[points.length - 1];
  return `${buildLinePath(points)} L${last[0].toFixed(1)} ${baselineY.toFixed(1)} L${first[0].toFixed(1)} ${baselineY.toFixed(1)} Z`;
}

/**
 * Slices a polyline cleanly up to normalized progress t in [0, 1].
 * Avoids SVG <clipPath> repaint bugs across browsers and iframes.
 */
function slicePolyline(points: Point[], t: number): Point[] {
  const clamped = Math.min(1, Math.max(0, t));
  if (clamped <= 0) return [];
  if (clamped >= 1) return points;

  const totalSegs = points.length - 1;
  const scaled = clamped * totalSegs;
  const segIdx = Math.min(totalSegs - 1, Math.floor(scaled));
  const localT = scaled - segIdx;

  const out: Point[] = points.slice(0, segIdx + 1);
  const [x1, y1] = points[segIdx];
  const [x2, y2] = points[segIdx + 1];
  out.push([x1 + (x2 - x1) * localT, y1 + (y2 - y1) * localT]);
  return out;
}

/** Interpolates the numeric value along a series at progress t in [0, 1] */
function sampleValue(values: number[], t: number): number {
  const clamped = Math.min(1, Math.max(0, t));
  const totalSegs = values.length - 1;
  const scaled = clamped * totalSegs;
  const idx = Math.min(totalSegs - 1, Math.floor(scaled));
  const localT = scaled - idx;
  return values[idx] + (values[idx + 1] - values[idx]) * localT;
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

const TOTAL_ANIM_MS = 4000;

interface GrowthChartProps {
  onProgressChange: (p: number) => void;
  playToken: number;
  isManualReplay: boolean;
}

function GrowthChart({
  onProgressChange,
  playToken,
  isManualReplay,
}: GrowthChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const [hasEnteredView, setHasEnteredView] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 640px)');
    const sync = () => setIsMobile(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  // Trigger automatically the first time the chart approaches or enters view
  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;

    const trigger = () => {
      setHasEnteredView(true);
    };

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
      trigger();
      return;
    }

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          trigger();
          obs.disconnect();
        }
      },
      {threshold: 0.08, rootMargin: '0px 0px -5% 0px'}
    );

    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  // Run smooth 4-second drawing animation on scroll entry OR manual Replay
  useEffect(() => {
    const shouldPlay = hasEnteredView || playToken > 0;
    if (!shouldPlay) return;

    cancelAnimationFrame(rafRef.current);

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Only skip auto-play if reduced motion is set and user didn't click Replay
    if (prefersReduced && !isManualReplay) {
      setProgress(1);
      onProgressChange(1);
      return;
    }

    setProgress(0);
    onProgressChange(0);

    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const raw = Math.min(1, elapsed / TOTAL_ANIM_MS);
      setProgress(raw);
      onProgressChange(raw);
      if (raw < 1) {
        rafRef.current = requestAnimationFrame(step);
      }
    };

    rafRef.current = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [hasEnteredView, playToken, isManualReplay, onProgressChange]);

  // Normalized timeline:
  // 0.00 -> 0.34: "Before we enter" flat grey line draws smoothly (Jan–Jun)
  // 0.32 -> 0.40: Vertical gold divider drops down
  // 0.38 -> 0.98: "After we enter" golden line climbs smoothly upward (Jun–Dec)
  const beforeT = easeInOutQuad(Math.min(1, Math.max(0, progress / 0.34)));
  const dividerT = easeOutCubic(
    Math.min(1, Math.max(0, (progress - 0.32) / 0.08))
  );
  const afterT = easeInOutQuad(
    Math.min(1, Math.max(0, (progress - 0.38) / 0.58))
  );

  const dims = isMobile
    ? {W: 400, H: 330, l: 34, r: 16, t: 54, b: 36, fs: 11, dot: 3.5}
    : {W: 1000, H: 460, l: 56, r: 36, t: 68, b: 46, fs: 13, dot: 5};

  const baselineY = dims.H - dims.b;
  const xFor = (i: number) => dims.l + (i * (dims.W - dims.l - dims.r)) / 11;
  const yFor = (val: number) =>
    dims.t + (1 - val / 100) * (baselineY - dims.t);

  const pts: Point[] = GROWTH_ENQUIRIES.map((v, i) => [xFor(i), yFor(v)]);
  const beforePts = pts.slice(0, 6);
  const afterPts = pts.slice(5);
  const splitX = (xFor(5) + xFor(6)) / 2;

  const visibleBeforePts = slicePolyline(beforePts, beforeT);
  const visibleAfterPts = slicePolyline(afterPts, afterT);

  const beforeTip =
    visibleBeforePts.length > 0
      ? visibleBeforePts[visibleBeforePts.length - 1]
      : null;
  const afterTip =
    visibleAfterPts.length > 0
      ? visibleAfterPts[visibleAfterPts.length - 1]
      : null;

  const showBeforeTip = beforeTip !== null && beforeT > 0.01 && beforeT < 0.99;
  const showAfterTip = afterTip !== null && afterT > 0.01 && afterT < 0.99;

  const liveAfterVal = Math.round(
    sampleValue(GROWTH_ENQUIRIES.slice(5), afterT)
  );

  return (
    <div ref={containerRef} className="w-full">
      <svg
        viewBox={`0 0 ${dims.W} ${dims.H}`}
        role="img"
        aria-label="Animated monthly enquiries graph showing growth from 22 to 92 enquiries over twelve months"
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
          opacity={beforeT > 0.02 ? 1 : 0.4}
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
          opacity={dividerT > 0.15 ? 1 : 0.35}
        >
          After we enter
        </text>

        {/* Direct sliced BEFORE area & line */}
        {visibleBeforePts.length >= 2 && (
          <g>
            <path
              d={buildAreaPath(visibleBeforePts, baselineY)}
              fill="#8A8A8A"
              fillOpacity="0.16"
            />
            <path
              d={buildLinePath(visibleBeforePts)}
              fill="none"
              stroke="#8A8A8A"
              strokeWidth={isMobile ? 2.5 : 3.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Direct sliced AFTER area & line */}
        {visibleAfterPts.length >= 2 && (
          <g>
            <path
              d={buildAreaPath(visibleAfterPts, baselineY)}
              fill="#FFC400"
              fillOpacity="0.19"
            />
            <path
              d={buildLinePath(visibleAfterPts)}
              fill="none"
              stroke="#FFC400"
              strokeWidth={isMobile ? 3 : 4.5}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Vertical gold divider dropping smoothly */}
        {dividerT > 0 && (
          <line
            x1={splitX}
            x2={splitX}
            y1={dims.t - 38}
            y2={dims.t - 38 + (baselineY - (dims.t - 38)) * dividerT}
            stroke="#FFC400"
            strokeWidth="1.5"
            strokeDasharray="6 6"
            strokeOpacity="0.85"
          />
        )}

        {/* Monthly data points revealing sequentially as the curve reaches them */}
        {pts.map(([cx, cy], idx) => {
          const isAfter = idx >= 5;
          const isEnd = idx === 11;
          const isHovered = hoveredIdx === idx;
          const pointVisible = isAfter
            ? afterT >= (idx - 5) / 6 - 0.005 && afterT > 0.01
            : beforeT >= idx / 5 - 0.005 && beforeT > 0.005;

          return (
            <g key={GROWTH_MONTHS[idx]} opacity={pointVisible ? 1 : 0}>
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
                    x={Math.min(dims.W - dims.r - 84, Math.max(dims.l, cx - 42))}
                    y={cy - dims.dot - 34}
                    width="84"
                    height="24"
                    rx="4"
                    fill="#080808"
                    stroke={isAfter ? '#FFC400' : '#525252'}
                    strokeWidth="1"
                  />
                  <text
                    x={Math.min(dims.W - dims.r - 42, Math.max(dims.l + 42, cx))}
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

        {/* Active drawing tips */}
        {showBeforeTip && beforeTip && (
          <circle
            cx={beforeTip[0]}
            cy={beforeTip[1]}
            r={dims.dot + 3}
            fill="#E5E5E5"
            stroke="#080808"
            strokeWidth="2"
          />
        )}

        {showAfterTip && afterTip && (
          <g>
            <circle
              cx={afterTip[0]}
              cy={afterTip[1]}
              r={dims.dot * 3.2}
              fill="#FFC400"
              fillOpacity="0.24"
            />
            <circle
              cx={afterTip[0]}
              cy={afterTip[1]}
              r={dims.dot + 3}
              fill="#FFC400"
              stroke="#080808"
              strokeWidth="2.5"
            />
            <text
              x={Math.min(dims.W - dims.r - 14, afterTip[0])}
              y={Math.max(dims.t + 8, afterTip[1] - 18)}
              textAnchor="middle"
              fontSize={dims.fs}
              fontWeight="700"
              fill="#FFC400"
              style={{fontVariantNumeric: 'tabular-nums'}}
            >
              {liveAfterVal}
            </text>
          </g>
        )}

        {/* Anchor callouts */}
        <text
          x={pts[0][0] + 4}
          y={pts[0][1] - 18}
          fontSize={dims.fs + 1}
          fontWeight="600"
          fill="#D4D4D4"
          opacity={beforeT > 0.04 ? 1 : 0}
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
          opacity={afterT > 0.94 ? 1 : 0}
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
  const [animProgress, setAnimProgress] = useState(0);
  const [playToken, setPlayToken] = useState(0);
  const [isManualReplay, setIsManualReplay] = useState(false);

  const handleProgress = useCallback((p: number) => {
    setAnimProgress(p);
  }, []);

  const handleReplay = () => {
    setIsManualReplay(true);
    setAnimProgress(0);
    setPlayToken((k) => k + 1);
  };

  const afterT = easeInOutQuad(
    Math.min(1, Math.max(0, (animProgress - 0.38) / 0.58))
  );
  const liveCount = Math.round(sampleValue(GROWTH_ENQUIRIES.slice(5), afterT));
  const displayedEnd = afterT > 0.01 ? liveCount : 22;
  const displayedPct =
    afterT > 0.01 ? Math.round(((liveCount - 22) / 22) * 100) : 0;

  return (
    <section
      id="why-us"
      className="relative scroll-mt-[64px] bg-[#141414] py-16 sm:scroll-mt-[72px] sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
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
        <div className="reveal mt-10 border border-neutral-800 bg-[#080808] p-3.5 sm:mt-14 sm:p-8 lg:mt-20 lg:p-12">
          <div className="mb-4 flex items-center justify-between gap-3">
            <p className="font-mono text-[11px] text-neutral-400 sm:text-xs">
              Monthly Enquiries Trajectory
            </p>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border border-neutral-700 px-3.5 py-2 font-mono text-xs text-neutral-200 transition-colors hover:border-[#FFC400] hover:bg-[#FFC400] hover:text-[#080808]"
            >
              <RotateCcw size={13} />
              <span>Replay</span>
            </button>
          </div>

          <GrowthChart
            onProgressChange={handleProgress}
            playToken={playToken}
            isManualReplay={isManualReplay}
          />

          <div className="mt-5 grid grid-cols-2 items-center gap-y-3 border border-neutral-800 bg-[#141414] px-4 py-4 sm:mt-6 sm:grid-cols-3 sm:px-8 sm:py-7">
            <span className="col-span-2 text-xs text-neutral-400 sm:col-span-1 sm:text-lg">
              Monthly enquiries
            </span>
            <span className="flex items-center gap-3 text-2xl font-bold tabular-nums text-white sm:justify-center sm:text-4xl">
              22
              <ArrowRight className="text-neutral-500" size={24} />
              <span>{displayedEnd}</span>
            </span>
            <span className="display text-right text-3xl tabular-nums text-[#FFC400] sm:text-5xl">
              {displayedPct >= 0 ? `+${displayedPct}%` : `${displayedPct}%`}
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
                className="reveal water group border-b border-r-0 border-neutral-800 px-4 py-7 transition-colors sm:px-6 sm:py-8 sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0 lg:py-10"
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
            <span className="text-[#FFC400]">
              service first, partnership always.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
