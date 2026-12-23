import {useEffect, useState} from 'react';
import {Plus} from 'lucide-react';
import {
  FUNNEL_STAGES,
  SPECIALISED_SERVICES,
  scrollToSection,
} from '../data/siteData';
import {EditorialPlate} from './EditorialPlates';
import {SafeImage} from './SafeImage';
import {SectionKicker} from './SectionKicker';

function BulletList({items, className = ''}: {items: string[]; className?: string}) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li
          key={item}
          className="flex gap-4 border-b border-neutral-800/80 py-3.5 text-sm leading-relaxed text-neutral-300 sm:text-base"
        >
          <span
            aria-hidden="true"
            className="mt-[0.62em] h-1.5 w-1.5 shrink-0 bg-[#FFC400]"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Services() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [openServiceId, setOpenServiceId] = useState<string | null>(
    SPECIALISED_SERVICES[0].id
  );

  useEffect(() => {
    const handleOpen = (event: Event) => {
      const custom = event as CustomEvent<string>;
      const targetId = custom.detail;
      if (!targetId) return;
      setOpenServiceId(targetId);
      setTimeout(() => scrollToSection(`service-${targetId}`), 60);
    };

    window.addEventListener('cb:open-service', handleOpen);
    return () => window.removeEventListener('cb:open-service', handleOpen);
  }, []);

  const currentStage = FUNNEL_STAGES[activeStageIdx];

  return (
    <section
      id="services"
      className="relative scroll-mt-[64px] bg-[#080808] py-16 sm:scroll-mt-[72px] sm:py-28 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        <SectionKicker index="03">Services</SectionKicker>

        <h2 className="display h-section reveal max-w-4xl">
          One partner.{' '}
          <span className="block text-[#FFC400]">The full funnel.</span>
        </h2>

        <p className="reveal mt-8 max-w-2xl text-base leading-relaxed text-neutral-400 sm:text-lg">
          End-to-end digital marketing: attracting visitors, converting them into
          leads or customers, retaining them, and measuring everything.
        </p>

        {/* Interactive 6-stage full-funnel selector */}
        <div className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12">
          <ol className="border-t border-neutral-800 lg:col-span-7">
            {FUNNEL_STAGES.map((stage, idx) => {
              const isActive = idx === activeStageIdx;
              return (
                <li key={stage.id} className="border-b border-neutral-800">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    onFocus={() => setActiveStageIdx(idx)}
                    className="group flex w-full items-baseline gap-4 py-4.5 text-left sm:gap-5 sm:py-6"
                  >
                    <span
                      className={`shrink-0 font-mono text-xs tabular-nums tracking-[0.16em] transition-colors duration-200 ${
                        isActive ? 'text-[#FFC400]' : 'text-neutral-600'
                      }`}
                    >
                      0{idx + 1}.
                    </span>
                    <span
                      className={`display text-lg transition-[color,transform] duration-300 sm:text-3xl lg:text-4xl ${
                        isActive
                          ? 'translate-x-1.5 text-white sm:translate-x-2'
                          : 'text-neutral-600 group-hover:text-neutral-300'
                      }`}
                    >
                      {stage.title}
                    </span>
                  </button>

                  {/* Mobile inline panel */}
                  <div className="accordion-content lg:hidden" data-open={isActive}>
                    <div className="accordion-inner">
                      <p className="pb-2 pl-7 text-sm text-[#FFC400] sm:pl-10">
                        {stage.line}
                      </p>
                      <BulletList items={stage.items} className="mb-5 pl-7 sm:mb-6 sm:pl-10" />
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          {/* Desktop sticky detail panel */}
          <div className="hidden lg:col-span-4 lg:col-start-9 lg:block">
            <div className="sticky top-28 border border-neutral-800 bg-[#141414] p-10">
              <p className="font-mono text-xs tabular-nums tracking-[0.16em] text-[#FFC400]">
                Stage 0{activeStageIdx + 1} / 06
              </p>
              <p className="mt-6 text-2xl font-medium leading-snug text-white">
                {currentStage.line}
              </p>
              <BulletList
                items={currentStage.items}
                className="mt-8 border-t border-neutral-800"
              />
            </div>
          </div>
        </div>

        {/* 8 Specialised services accordion */}
        <div className="mt-28 lg:mt-40">
          <div className="reveal flex flex-wrap items-end justify-between gap-4">
            <h3 className="display text-2xl text-white sm:text-4xl">
              Specialised services, in detail
            </h3>
            <p className="font-mono text-xs tabular-nums text-neutral-500">
              08 disciplines
            </p>
          </div>

          <ul className="mt-10 border-t border-neutral-800">
            {SPECIALISED_SERVICES.map((service, idx) => {
              const isOpen = openServiceId === service.id;
              return (
                <li
                  key={service.id}
                  id={`service-${service.id}`}
                  className="scroll-mt-20 border-b border-neutral-800 sm:scroll-mt-24"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`service-panel-${service.id}`}
                    onClick={() =>
                      setOpenServiceId(isOpen ? null : service.id)
                    }
                    className="group grid w-full grid-cols-12 items-center gap-3 py-5 text-left transition-colors sm:gap-4 sm:py-9"
                  >
                    <span className="col-span-2 font-mono text-xs tabular-nums tracking-[0.16em] text-[#FFC400] sm:col-span-1">
                      0{idx + 1}.
                    </span>
                    <div className="col-span-8 sm:col-span-9 lg:grid lg:grid-cols-9 lg:items-baseline lg:gap-6">
                      <span
                        className={`display block text-lg transition-colors duration-200 sm:text-3xl lg:col-span-5 ${
                          isOpen
                            ? 'text-[#FFC400]'
                            : 'text-white group-hover:text-[#FFC400]'
                        }`}
                      >
                        {service.title}
                      </span>
                      <span className="mt-1.5 block text-sm text-neutral-400 lg:col-span-4 lg:mt-0">
                        {service.blurb}
                      </span>
                    </div>
                    <span className="col-span-2 flex justify-end sm:col-span-2">
                      <span
                        className={`flex h-11 w-11 items-center justify-center border transition-all duration-300 ${
                          isOpen
                            ? 'rotate-45 border-[#FFC400] bg-[#FFC400] text-[#080808]'
                            : 'border-neutral-700 text-white group-hover:border-[#FFC400] group-hover:text-[#FFC400]'
                        }`}
                      >
                        <Plus size={18} />
                      </span>
                    </span>
                  </button>

                  <div
                    id={`service-panel-${service.id}`}
                    className="accordion-content"
                    data-open={isOpen}
                  >
                    <div className="accordion-inner">
                      <div className="grid gap-8 pb-12 lg:grid-cols-12 lg:gap-10">
                        <div className="lg:col-span-5 lg:col-start-2">
                          {service.image ? (
                            <SafeImage
                              src={service.image}
                              alt={service.alt || service.title}
                              className="aspect-[4/3] w-full"
                              imgClassName="mono-img"
                            />
                          ) : service.plate ? (
                            <EditorialPlate
                              kind={service.plate}
                              title={service.title}
                            />
                          ) : null}
                        </div>

                        <BulletList
                          items={service.items}
                          className="content-start gap-x-10 border-t border-neutral-800 sm:grid sm:grid-cols-2 lg:col-span-6"
                        />
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
