import { Mail, MapPin, Phone } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { Reveal } from "@/animations/motion";

export function ContactStripSection() {
  return (
    <section className="pb-14 lg:pb-[70px] px-[10px]">
      <div className="ismo-container">
        <Reveal>
          <div className="rounded-[var(--radius-section)] bg-[var(--color-secondary)] p-7 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 border border-[var(--color-divider-light)]">
            <div className="max-w-[640px] flex flex-col gap-3">
              <Eyebrow>CONTACT INFORMATION</Eyebrow>
              <h2 className="ismo-h2">
                Schedule an LPG or fire safety consultation in Dubai &amp; UAE
              </h2>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Speak directly with ISMO for central LPG pipeline design,
                storage tanks, gas cookers and built-in hobs, or fire alarm and
                firefighting maintenance.
              </p>

              <div className="mt-2 flex flex-wrap gap-x-8 gap-y-3 text-[16px] font-semibold text-[var(--color-primary)]">
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 hover:text-[var(--color-accent)] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>{SITE_INFO.phone}</span>
                </a>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2 hover:text-[var(--color-accent)] transition-colors break-all"
                >
                  <Mail className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>{SITE_INFO.email}</span>
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--color-accent)]" />
                  <span>{SITE_INFO.region}</span>
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <PillButton label="Request Free Quote" href="/contact" />
              <a
                href={SITE_INFO.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-[50px] items-center justify-center rounded-full bg-[#25D366] px-6 text-[16px] font-bold text-white transition-colors hover:bg-[#1da851]"
              >
                WhatsApp Us
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
