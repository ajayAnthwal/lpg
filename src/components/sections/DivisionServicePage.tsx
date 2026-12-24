import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import type { DetailedServiceItem } from "@/types";
import { SITE_INFO } from "@/data/site";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { ImageReveal, Reveal } from "@/animations/motion";

interface HighlightBlock {
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageAlt: string;
}

interface DivisionServicePageProps {
  divisionEyebrow: string;
  divisionHeading: string;
  divisionIntro: string;
  services: DetailedServiceItem[];
  highlightBlock: HighlightBlock;
  ctaTitle: string;
  ctaDescription: string;
}

export function DivisionServicePage({
  divisionEyebrow,
  divisionHeading,
  divisionIntro,
  services,
  highlightBlock,
  ctaTitle,
  ctaDescription,
}: DivisionServicePageProps) {
  return (
    <>
      {/* Overview Split Band */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
          <div className="lg:col-span-6">
            <ImageReveal className="rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen shadow-md">
              <div className="relative aspect-[4/3] w-full">
                <Image
                  src={highlightBlock.image}
                  alt={highlightBlock.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 620px"
                  className="object-cover"
                />
              </div>
            </ImageReveal>
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <Reveal>
              <Eyebrow>{highlightBlock.eyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">{highlightBlock.title}</h2>
            </Reveal>
            <Reveal delay={0.14}>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                {highlightBlock.description}
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <ul className="space-y-3 pt-1">
                {highlightBlock.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-3 text-[17px] lg:text-[18px] font-semibold text-[var(--color-primary)]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)] mt-0.5" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.25} className="pt-2">
              <PillButton label="Request Site Survey" href="/contact" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Complete Scope Grid inside #F4EED8 Rounded Band */}
      <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
        <div className="ismo-container flex flex-col gap-10 lg:gap-[50px]">
          <div className="max-w-[780px] flex flex-col gap-3">
            <Reveal>
              <Eyebrow>{divisionEyebrow}</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">{divisionHeading}</h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                {divisionIntro}
              </p>
            </Reveal>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
            {services.map((item, idx) => (
              <Reveal key={item.slug} delay={0.04 * idx} className="h-full">
                <Link
                  href={`/services/${item.slug}`}
                  className="group h-full rounded-[var(--radius-card)] bg-white p-7 border border-[var(--color-divider-light)] flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:border-[var(--color-accent)]"
                >
                  <div>
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-secondary)] text-[15px] font-bold text-[var(--color-accent)] mb-4">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <h3 className="ismo-h3 text-[var(--color-primary)] group-hover:text-[var(--color-accent)] transition-colors mb-2.5">
                      {item.title}
                    </h3>
                    <p className="text-[16px] leading-[1.6em] text-[var(--color-text)] mb-5">
                      {item.summary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-[15px] font-bold text-[var(--color-accent)]">
                    <span>View Full Service Details</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Enquiry CTA Strip */}
      <section className="ismo-section px-[10px]">
        <div className="ismo-container">
          <div className="rounded-[var(--radius-section)] ismo-dark-surface ismo-dark-dots p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 text-white">
            <div className="max-w-[660px] flex flex-col gap-3">
              <Eyebrow>DUBAI &amp; UAE SERVICE DESK</Eyebrow>
              <h2 className="ismo-h2 text-white">{ctaTitle}</h2>
              <p className="text-[17px] leading-[1.6em] text-white/85">
                {ctaDescription}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <PillButton label="Get a Free Quote" href="/contact" onDark />
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/25 px-6 h-[50px] text-[16px] font-semibold text-white hover:bg-white hover:text-[var(--color-primary)] transition-colors"
              >
                <Phone className="h-4 w-4 text-[var(--color-accent)]" />
                <span>{SITE_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
