import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  ALL_SERVICES,
  getServiceBySlug,
  getServicesByDivision,
} from "@/data/serviceDetails";
import { SITE_INFO } from "@/data/site";
import { PROCESS_STEPS } from "@/data/content";
import { InnerBanner } from "@/components/layout/InnerBanner";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";

export function generateStaticParams() {
  return ALL_SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  const cleanTitle = service.title.replace(/\.$/, "");
  return {
    title: cleanTitle,
    description: `${service.summary} Available across Dubai and the UAE from ${SITE_INFO.companyName}.`,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }

  const cleanTitle = service.title.replace(/\.$/, "");
  const related = getServicesByDivision(service.division)
    .filter((item) => item.slug !== service.slug)
    .slice(0, 6);

  const divisionHref =
    service.division === "lpg"
      ? "/lpg-solutions"
      : service.division === "appliances"
        ? "/gas-appliances"
        : "/fire-safety";

  return (
    <>
      <InnerBanner
        title={cleanTitle}
        breadcrumbLabel={cleanTitle}
        subtitle={service.summary}
      />

      {/* Main Content + Sticky Contact Sidebar */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Detailed Engineering Content (8 cols) */}
          <div className="lg:col-span-8 flex flex-col gap-10">
            <ImageReveal className="rounded-[var(--radius-section)] overflow-hidden shadow-md ismo-glass-sheen bg-[var(--color-secondary)]">
              <div
                className={
                  service.image.includes("lpg-central-tank-system")
                    ? "relative h-[420px] sm:h-[520px] w-full"
                    : "relative aspect-[16/10] w-full"
                }
              >
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 820px"
                  className={
                    service.image.includes("lpg-central-tank-system")
                      ? "object-contain"
                      : "object-cover"
                  }
                />
              </div>
            </ImageReveal>

            {/* Overview */}
            <Reveal className="flex flex-col gap-4">
              <Eyebrow>{service.divisionLabel}</Eyebrow>
              <h2 className="ismo-h2">{cleanTitle}</h2>
              {service.overview.map((paragraph, i) => (
                <p
                  key={i}
                  className="text-[17px] lg:text-[18px] leading-[1.65em] text-[var(--color-text)]"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {/* Deliverables / Scope of Work */}
            <Reveal className="rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-7 sm:p-9 border border-[var(--color-divider-light)]">
              <h3 className="text-[24px] sm:text-[26px] font-bold text-[var(--color-primary)] mb-5">
                Scope of Work &amp; Technical Deliverables
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-[16px] leading-[1.5em] text-[var(--color-primary)] font-medium"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)] mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            {/* Ideal Applications & Safety Checks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Reveal className="rounded-[var(--radius-card)] bg-white p-7 border border-[var(--color-divider-light)]">
                <h3 className="ismo-h3 text-[var(--color-primary)] mb-4">
                  Property Applications
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {service.applications.map((app) => (
                    <span
                      key={app}
                      className="rounded-full bg-[var(--color-secondary)] px-4 py-1.5 text-[14px] font-semibold text-[var(--color-primary)]"
                    >
                      {app}
                    </span>
                  ))}
                </div>
              </Reveal>

              <Reveal
                delay={0.08}
                className="rounded-[var(--radius-card)] bg-[var(--color-primary)] p-7 text-white"
              >
                <div className="flex items-center gap-2.5 mb-4">
                  <ShieldCheck className="h-5 w-5 text-[var(--color-accent)]" />
                  <h3 className="ismo-h3 text-white">Safety Checks</h3>
                </div>
                <ul className="space-y-2.5">
                  {service.safetyChecks.map((check) => (
                    <li
                      key={check}
                      className="flex items-start gap-2.5 text-[15px] leading-[1.5em] text-white/90"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--color-accent)] mt-1" />
                      <span>{check}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Process Summary */}
            <Reveal>
              <h3 className="text-[24px] sm:text-[26px] font-bold text-[var(--color-primary)] mb-5">
                How We Execute Every Job
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.number}
                    className="rounded-[18px] bg-white p-5 border border-[var(--color-divider-light)]"
                  >
                    <span className="text-[26px] font-bold text-[var(--color-accent)] leading-none">
                      {step.number}
                    </span>
                    <h4 className="text-[17px] font-semibold text-[var(--color-primary)] mt-2 mb-1">
                      {step.title}
                    </h4>
                    <p className="text-[14px] leading-[1.5em] text-[var(--color-text)]">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>

            {/* Service-Specific FAQs */}
            <Reveal className="pt-2">
              <h3 className="text-[24px] sm:text-[26px] font-bold text-[var(--color-primary)] mb-4">
                Frequently Asked Questions
              </h3>
              <div className="divide-y divide-[var(--color-divider-light)] border-y border-[var(--color-divider-light)]">
                {service.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <h4 className="text-[18px] font-semibold text-[var(--color-primary)] mb-1.5">
                      {faq.question}
                    </h4>
                    <p className="text-[16px] leading-[1.6em] text-[var(--color-text)]">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right Sticky Sidebar (4 cols) */}
          <aside className="lg:col-span-4 flex flex-col gap-6 lg:sticky lg:top-8">
            {/* Quick Contact Card */}
            <div className="rounded-[var(--radius-section)] ismo-dark-surface ismo-dark-dots p-7 text-white flex flex-col gap-5">
              <div>
                <Eyebrow>BOOK THIS SERVICE</Eyebrow>
                <h3 className="text-[24px] font-bold text-white mt-2 mb-2">
                  Speak with ISMO Dubai &amp; UAE
                </h3>
                <p className="text-[15px] leading-[1.6em] text-white/85">
                  Fast site assessment and transparent scope for {cleanTitle.toLowerCase()}.
                </p>
              </div>

              <div className="flex flex-col gap-3">
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[var(--color-accent)] px-5 text-[16px] font-bold text-white hover:bg-white hover:text-[var(--color-primary)] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call {SITE_INFO.phone}</span>
                </a>

                <a
                  href={SITE_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-[50px] items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-5 text-[16px] font-bold text-white hover:bg-[#1da851] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-full border border-white/25 px-4 py-2 text-[13px] sm:text-[14px] font-semibold text-white hover:bg-white hover:text-[var(--color-primary)] transition-colors break-all text-center"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </div>

              <PillButton
                label="Request Free Quote"
                href="/contact"
                onDark
                className="w-full"
              />
            </div>

            {/* Related Services List */}
            <div className="rounded-[var(--radius-card)] bg-[var(--color-secondary)] p-7 border border-[var(--color-divider-light)]">
              <h3 className="ismo-h3 text-[var(--color-primary)] mb-4">
                More in {service.divisionLabel}
              </h3>
              <ul className="space-y-2.5">
                {related.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={`/services/${item.slug}`}
                      className="flex items-center justify-between gap-3 rounded-[12px] bg-white px-4 py-3 text-[15px] font-semibold text-[var(--color-primary)] border border-[var(--color-divider-light)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] transition-colors"
                    >
                      <span>{item.title.replace(/\.$/, "")}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link
                href={divisionHref}
                className="mt-4 inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)] hover:text-[var(--color-primary)]"
              >
                <span>Back to {service.divisionLabel}</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
