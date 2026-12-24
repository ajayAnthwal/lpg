import { MessageCircle, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site";

/**
 * Floating quick-contact buttons so visitors on desktop & mobile
 * can reach ISMO immediately via WhatsApp or direct UAE phone call.
 */
export function FloatingContact() {
  return (
    <div
      className="fixed bottom-5 right-5 z-[90] flex flex-col gap-3"
      aria-label="Quick contact actions"
    >
      <a
        href={SITE_INFO.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with ISMO on WhatsApp"
        title="WhatsApp ISMO"
        className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[#25D366] px-4 text-white shadow-[0_10px_25px_rgba(0,0,0,0.22)] transition-transform duration-300 hover:scale-105"
      >
        <MessageCircle className="h-5 w-5 shrink-0" strokeWidth={2.2} />
        <span className="hidden sm:inline text-[15px] font-semibold leading-none">
          WhatsApp
        </span>
      </a>

      <a
        href={SITE_INFO.phoneHref}
        aria-label={`Call ISMO at ${SITE_INFO.phone}`}
        title={`Call ${SITE_INFO.phone}`}
        className="group inline-flex h-[52px] items-center gap-2.5 rounded-full bg-[var(--color-accent)] px-4 text-white shadow-[0_10px_25px_rgba(34,14,1,0.28)] transition-all duration-300 hover:bg-[var(--color-primary)] hover:scale-105"
      >
        <Phone className="h-5 w-5 shrink-0" strokeWidth={2.2} />
        <span className="hidden sm:inline text-[15px] font-semibold leading-none">
          Call Now
        </span>
      </a>
    </div>
  );
}
