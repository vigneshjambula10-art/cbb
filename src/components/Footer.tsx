import {ArrowUpRight, MessageCircle} from 'lucide-react';
import {
  NAV_LINKS,
  OFFICES,
  SPECIALISED_SERVICES,
  WHATSAPP_DISPLAY,
  buildWhatsAppUrl,
  scrollToSection,
} from '../data/siteData';
import {BeeMark, LogoWordmark} from './BrandMarks';

export function Footer() {
  const openService = (serviceId: string) => {
    window.dispatchEvent(
      new CustomEvent<string>('cb:open-service', {detail: serviceId})
    );
  };

  return (
    <footer className="relative overflow-hidden bg-[#080808]">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 lg:px-12">
        {/* Closing call to action */}
        <div className="flex flex-col items-center border-b border-neutral-800 py-16 text-center sm:py-32 lg:py-36">
          <BeeMark className="bee-float mb-6 w-20 text-[#FFC400] sm:mb-10 sm:w-28" />
          <h2 className="display h-closing text-[#FFC400]">
            Ready to make
            <span className="block">some noise?</span>
          </h2>
          <a
            href="#connect"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('connect');
            }}
            className="btn btn-primary mt-9 min-h-[48px] w-full !px-8 !py-4 text-base sm:mt-12 sm:w-auto sm:!px-10 sm:!py-5"
          >
            <span>Let&rsquo;s connect.</span>
            <ArrowUpRight size={20} strokeWidth={2.2} />
          </a>
        </div>

        {/* Footer directory */}
        <div className="grid gap-14 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-10 lg:py-20">
          <div className="lg:col-span-4">
            <a
              href="#home"
              aria-label="ClickBee Media, back to top"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('home');
              }}
              className="inline-block"
            >
              <LogoWordmark className="w-[164px] sm:w-[190px]" />
            </a>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-neutral-400">
              A creative digital marketing company bringing strategy, content,
              SEO, ads and conversions together under one roof.
            </p>
            <p className="mt-10 font-mono text-xs text-neutral-500">WhatsApp</p>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline mt-3 inline-flex items-center gap-3 text-lg font-semibold tabular-nums text-white"
            >
              <MessageCircle size={18} className="text-[#FFC400]" />
              {WHATSAPP_DISPLAY}
            </a>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="font-mono text-xs text-neutral-500">Navigate</p>
            <ul className="mt-5 space-y-3">
              {[...NAV_LINKS, {id: 'connect', label: 'Connect Now'}].map(
                (item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className="link-underline text-sm text-neutral-300 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                )
              )}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-xs text-neutral-500">Services</p>
            <ul className="mt-5 space-y-3">
              {SPECIALISED_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#service-${service.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      openService(service.id);
                    }}
                    className="link-underline text-sm text-neutral-300 transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-xs text-neutral-500">Offices</p>
            <ul className="mt-5 space-y-6">
              {OFFICES.map((office) => (
                <li key={office.id}>
                  <p className="text-sm font-semibold text-white">
                    {office.city}
                    <span className="ml-2 font-mono text-xs font-normal text-[#FFC400]">
                      · {office.country}
                    </span>
                  </p>
                  <address className="mt-1.5 text-sm not-italic leading-relaxed text-neutral-400">
                    {office.address}
                  </address>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-neutral-800 pb-24 pt-7 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between sm:py-8">
          <p>&copy; {new Date().getFullYear()} ClickBee Media. All rights reserved.</p>
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('home');
            }}
            className="link-underline font-mono transition-colors hover:text-white"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
