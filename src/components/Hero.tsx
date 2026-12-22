import {useEffect, useRef, useState} from 'react';
import {ArrowDownRight, ArrowUpRight} from 'lucide-react';
import {SITE_IMAGES, scrollToSection} from '../data/siteData';

export function Hero() {
  const [imgFailed, setImgFailed] = useState(false);
  const bgRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let raf = 0;
    const handlePointer = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!bgRef.current) return;
        const x = (e.clientX / window.innerWidth - 0.5) * -18;
        const y = (e.clientY / window.innerHeight - 0.5) * -12;
        bgRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(1.06)`;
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
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-[#080808] pb-8 pt-28"
    >
      {/* Background visual with subtle pointer parallax */}
      <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
        <div
          ref={bgRef}
          className="h-full w-full scale-[1.04] transition-transform duration-700 ease-out will-change-transform"
        >
          {!imgFailed && (
            <img
              src={SITE_IMAGES.hero}
              alt=""
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="h-full w-full object-cover object-[70%_44%]"
            />
          )}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-[#080808] via-[#080808]/65 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#080808]/90 to-transparent" />
      </div>

      {/* Main editorial hero content */}
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-6 lg:px-12">
        <p className="mb-6 flex items-center gap-4 font-mono text-xs tracking-[0.18em] text-neutral-300">
          <span aria-hidden="true" className="h-px w-8 bg-[#FFC400]" />
          Digital marketing &amp; creative company
        </p>

        <h1 className="display hero-headline max-w-5xl text-white">
          We don&rsquo;t just post.{' '}
          <span className="block text-[#FFC400]">We capture customers.</span>
        </h1>

        <div className="mt-10 grid gap-10 md:mt-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-6 lg:col-span-5">
            <p className="text-base leading-relaxed text-white sm:text-lg">
              Your business is good. Let&rsquo;s be honest, the problem is that not
              enough people know about it.
            </p>
            <p className="mt-3 text-sm font-light leading-relaxed text-neutral-300 sm:text-base">
              ClickBee Media brings strategy, content, SEO, ads and conversions
              together under one roof.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row md:col-span-6 md:justify-end lg:col-span-7">
            <a
              href="#connect"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('connect');
              }}
              className="btn btn-primary"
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
              className="btn btn-ghost"
            >
              <span>Explore Our Services</span>
              <ArrowDownRight size={18} strokeWidth={2.2} />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('about');
            }}
            className="flex shrink-0 items-center gap-4 whitespace-nowrap font-mono text-xs tracking-[0.18em] text-neutral-300 transition-colors hover:text-white"
          >
            <span className="scroll-line" aria-hidden="true" />
            Scroll
          </a>

          <div className="flex items-center gap-2 font-mono text-xs text-neutral-400">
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
