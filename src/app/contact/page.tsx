import type { Metadata } from "next";
import { Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { ContactForm } from "@/components/ui/ContactForm";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";
import { DeepGuideSections } from "@/components/sections/DeepGuideSections";
import { CONTACT_DEEP_GUIDE } from "@/data/guides/contactGuide";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact ISMO Gas Pipeline Installation & Maintenance in Dubai & UAE for LPG systems, gas cookers, hobs, ovens, and fire safety solutions.",
};

export default function ContactPage() {
  return (
    <>
      <InnerBanner
        title="Contact Us"
        breadcrumbLabel="Contact"
        subtitle="Reach ISMO directly for LPG pipeline installation, central gas systems, kitchen gas appliances, or fire alarm & firefighting maintenance in Dubai and across the UAE."
      />

      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Contact Info Cards */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <Reveal>
              <Eyebrow>GET IN TOUCH</Eyebrow>
              <h2 className="ismo-h2 mt-2 mb-3">
                Direct UAE engineering &amp; service line
              </h2>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Speak with our engineering coordinators for site inspections,
                commercial kitchen gas connections, or annual maintenance support.
              </p>
            </Reveal>

            <Reveal delay={0.08}>
              <a
                href={SITE_INFO.phoneHref}
                className="group rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-6 flex items-center gap-5 border border-[var(--color-divider-light)] hover:border-[var(--color-accent)] transition-colors"
              >
                <span className="inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white group-hover:bg-[var(--color-primary)] transition-colors">
                  <Phone className="h-6 w-6" />
                </span>
                <div>
                  <span className="block text-[14px] uppercase tracking-[0.12em] text-[var(--color-text)] font-semibold">
                    Phone &amp; WhatsApp
                  </span>
                  <span className="block text-[22px] font-bold text-[var(--color-primary)]">
                    {SITE_INFO.phone}
                  </span>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.14}>
              <a
                href={SITE_INFO.emailHref}
                className="group rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-6 flex items-center gap-5 border border-[var(--color-divider-light)] hover:border-[var(--color-accent)] transition-colors"
              >
                <span className="inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white group-hover:bg-[var(--color-primary)] transition-colors">
                  <Mail className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[14px] uppercase tracking-[0.12em] text-[var(--color-text)] font-semibold">
                    Email Address
                  </span>
                  <span className="block text-[17px] sm:text-[18px] font-bold text-[var(--color-primary)] break-all">
                    {SITE_INFO.email}
                  </span>
                </div>
              </a>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-6 flex items-center gap-5 border border-[var(--color-divider-light)]">
                <span className="inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
                  <MapPin className="h-6 w-6" />
                </span>
                <div>
                  <span className="block text-[14px] uppercase tracking-[0.12em] text-[var(--color-text)] font-semibold">
                    Service Territory
                  </span>
                  <span className="block text-[20px] font-bold text-[var(--color-primary)]">
                    {SITE_INFO.coverageLabel}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.25}>
              <div className="rounded-[var(--radius-card)] bg-[var(--color-primary)] p-6 text-white flex items-start gap-4">
                <ShieldCheck className="h-6 w-6 shrink-0 text-[var(--color-accent)] mt-0.5" />
                <p className="text-[15px] leading-[1.6em] text-white/90">
                  {SITE_INFO.companyName} serves residential villas, restaurants,
                  hotels, and industrial facilities across Dubai and the UAE.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <ContactForm />
            </Reveal>
          </div>
        </div>
      </section>

      <DeepGuideSections guide={CONTACT_DEEP_GUIDE} />
    </>
  );
}
