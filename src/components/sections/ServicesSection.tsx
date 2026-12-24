import Link from "next/link";
import { ArrowUpRight, Flame, Gauge, ShieldCheck, UtensilsCrossed } from "lucide-react";
import { HERO_SERVICE_CARDS } from "@/data/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";

const iconMap = {
  flame: Flame,
  gauge: Gauge,
  utensils: UtensilsCrossed,
  shield: ShieldCheck,
};

export function ServicesSection() {
  return (
    <section
      id="our-services"
      className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]"
    >
      <div className="ismo-container flex flex-col gap-10">
        {/* Centered Header matching reference */}
        <div className="text-center max-w-[760px] mx-auto flex flex-col items-center gap-3">
          <Reveal>
            <Eyebrow>OUR SERVICES</Eyebrow>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="ismo-h2">
              LPG gas systems, kitchen appliances &amp; fire safety engineered
              for reliability
            </h2>
          </Reveal>
        </div>

        {/* 4-Column Service Grid (gap: 30px, upward #FA7629 hover sweep) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {HERO_SERVICE_CARDS.map((card, index) => {
            const Icon = iconMap[card.iconName];
            return (
              <Reveal key={card.id} delay={0.08 * index} className="h-full">
                <Link
                  href={card.href}
                  className="ismo-service-card h-full flex flex-col justify-between group"
                >
                  <div>
                    <div className="ismo-service-icon text-[var(--color-accent)] mb-6">
                      <Icon className="h-12 w-12" strokeWidth={1.5} />
                    </div>
                    <h3 className="ismo-h3 ismo-service-title text-[var(--color-primary)] mb-3">
                      {card.title}
                    </h3>
                    <p className="ismo-service-desc text-[16px] lg:text-[17px] leading-[1.6em] text-[var(--color-text)] mb-7">
                      {card.description}
                    </p>
                  </div>

                  <div>
                    <span className="ismo-service-arrow" aria-hidden="true">
                      <ArrowUpRight className="h-5 w-5" strokeWidth={2.2} />
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>

        {/* Centered Bottom CTA Copy (max-width 630px matching reference) */}
        <Reveal delay={0.18}>
          <p className="text-center max-w-[630px] mx-auto text-[16px] lg:text-[17px] leading-[1.6em] text-[var(--color-text)]">
            From central LPG tank systems and kitchen gas cookers to full fire
            alarm and suppression coverage —{" "}
            <Link
              href="/contact"
              className="font-semibold text-[var(--color-primary)] underline decoration-[var(--color-accent)] underline-offset-4 hover:text-[var(--color-accent)]"
            >
              request a site assessment today
            </Link>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
