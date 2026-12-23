import {MessageCircle} from 'lucide-react';
import {buildWhatsAppUrl} from '../data/siteData';

export function FloatingWhatsApp() {
  return (
    <a
      href={buildWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ClickBee Media on WhatsApp"
      className="float-wa water fixed bottom-4 right-4 z-50 flex h-12 items-center border border-[#FFC400] bg-[#080808] text-[#FFC400] sm:bottom-8 sm:right-8 sm:h-14"
    >
      <span className="float-wa-label hidden overflow-hidden whitespace-nowrap text-xs font-bold tracking-[0.06em] sm:block">
        <span className="fill-text block pl-5">Chat on WhatsApp</span>
      </span>
      <span className="fill-text flex h-12 w-12 items-center justify-center sm:h-14 sm:w-14">
        <MessageCircle size={22} strokeWidth={2.1} />
      </span>
    </a>
  );
}
