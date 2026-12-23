import {useEffect} from 'react';
import {About} from './components/About';
import {Connect} from './components/Connect';
import {FloatingWhatsApp} from './components/FloatingWhatsApp';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {Hero} from './components/Hero';
import {Marquee} from './components/Marquee';
import {SectionRail} from './components/SectionRail';
import {Services} from './components/Services';
import {WhyUs} from './components/WhyUs';

export default function App() {
  useEffect(() => {
    const targets = document.querySelectorAll('.reveal');
    if (targets.length === 0) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {threshold: 0.1, rootMargin: '0px 0px -6% 0px'}
    );

    targets.forEach((el) => observer.observe(el));

    // Ensure elements already above or in the viewport settle promptly
    const fallback = window.setTimeout(() => {
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 1.1) {
          el.classList.add('is-visible');
        }
      });
    }, 350);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="grain min-h-screen bg-[#080808] text-white">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-[#FFC400] focus:px-4 focus:py-3 focus:font-semibold focus:text-[#080808]"
      >
        Skip to content
      </a>

      <Header />
      <SectionRail />
      <FloatingWhatsApp />

      <main>
        <Hero />
        <Marquee />
        <About />
        <WhyUs />
        <Services />
        <Connect />
      </main>

      <Footer />
    </div>
  );
}
