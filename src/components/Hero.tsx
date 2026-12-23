import {useEffect, useRef, useState} from 'react';
import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {SITE_IMAGES, scrollToSection} from '../data/siteData';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (prefersReduced || !finePointer) return;

    let raf = 0;
    const handlePointer = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!bgRef.current) return;
        const x = (e.clientX / window.innerWidth - 0.5) * -14;
        const y = (e.clientY / window.innerHeight - 0.5) * -10;
        bgRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.03)`;
      });
    };

    window.addEventListener('mousemove', handlePointer, {passive: true});
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', handlePointer);
    };
  }, []);

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#080808] pb-7 pt-[64px] sm:pb-8 sm:pt-[72px]"
    >
      {/* Cinematic hero backdrop framed cleanly beneath the fixed header */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[64px] h-[54svh] overflow-hidden sm:top-[72px] sm:h-[60svh] md:inset-y-0 md:top-[72px] md:h-auto"
      >
        <div
          ref={bgRef}
          className="h-full w-full transition-transform duration-700 ease-out will-change-transform md:scale-[1.02]"
        >
          {!imgFailed && (
            <img
              src={SITE_IMAGES.hero}
              alt=""
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-[78%_36%] sm:object-[78%_40%] md:object-[76%_48%]"
            />
          )}
        </div>
        {/* Mobile & desktop atmospheric blending scrims */}
        <div className="absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-[#080808] to-transparent md:h-24 md:from-[#080808]/85" />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#080808] via-[#080808]/75 to-transparent md:h-1/2 md:via-[#080808]/45" />
        <div className="hidden md:absolute md:inset-0 md:block md:bg-gradient-to-r md:from-[#080808]/95 md:via-[#080808]/35 md:to-transparent" />
      </div>

      {/* Main editorial hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 pt-[32svh] sm:px-6 sm:pt-[34svh] md:pt-0 lg:px-12">
        <p className="mb-4 flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] text-neutral-300 sm:mb-6 sm:gap-4 sm:text-xs sm:tracking-[0.18em]">
          <span aria-hidden="true" className="h-px w-7 shrink-0 bg-[#FFC400] sm:w-8" />
          <span>Digital marketing &amp; creative company</span>
        </p>

        <h1 className="display hero-headline max-w-5xl text-white">
          We don&rsquo;t just post.{' '}
          <span className="block text-[#FFC400]">We capture customers.</span>
        </h1>

        <div className="mt-7 grid gap-7 sm:mt-10 sm:gap-10 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-white sm:text-lg">
              Your business is good. Let&rsquo;s be honest, the problem is that not
              enough people know about it.
            </p>
            <p className="mt-2.5 text-sm font-light leading-relaxed text-neutral-300 sm:mt-3 sm:text-base">
              ClickBee Media brings strategy, content, SEO, ads and conversions
              together under one roof.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-4 md:col-span-6 md:justify-end lg:col-span-7">
            <a
              href="#connect"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('connect');
              }}
              className="btn btn-primary min-h-[48px] w-full sm:w-auto"
            >
              <span>Get My Free Strategy Call</span>
              <ArrowUpRight size={18} strokeWidth={2.2} />
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('services');
              }}
              className="btn btn-ghost min-h-[48px] w-full sm:w-auto"
            >
              <span>Explore Our Services</span>
              <ArrowDownRight size={18} strokeWidth={2.2} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 sm:mt-12 sm:pt-6">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="flex shrink-0 items-center gap-3 whitespace-nowrap font-mono text-[11px] tracking-[0.18em] text-neutral-300 transition-colors hover:text-white sm:gap-4 sm:text-xs"
          >
            <span className="scroll-line" aria-hidden="true" />
            Scroll
          </a>

          <div className="flex items-center gap-2 font-mono text-[11px] text-neutral-400 sm:text-xs">
            <span>Hyderabad</span>
            <span aria-hidden="true">·</span>
            <span>Dallas</span>
            <span aria-hidden="true">·</span>
            <span>London</span>
          </div>
        </div>
      </div>
    </section>
  );
}
