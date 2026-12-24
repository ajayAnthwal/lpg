import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Flame, ShieldCheck, Wrench } from "lucide-react";
import { TEAM_DIVISIONS } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { Reveal } from "@/animations/motion";

export function TeamDivisionsSection() {
  return (
    <section className="ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Header Row matching reference Our Team */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[650px]">
            <Reveal>
              <Eyebrow>OUR SPECIALIST DIVISIONS</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Dedicated engineering teams for gas &amp; fire safety
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <PillButton label="Contact Our Team" href="/contact" />
          </Reveal>
        </div>

        {/* 4-Column Portrait Cards (Zero fabricated employee identities — authentic ISMO divisions) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {TEAM_DIVISIONS.map((card, index) => (
            <Reveal key={card.id} delay={0.08 * index}>
              <Link
                href={card.href}
                className="group relative block aspect-[3/4] rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen"
              >
                <Image
                  src={card.image}
                  alt={card.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Bottom Gradient Overlay */}
                <div
                  className="absolute inset-0 z-[2]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(34,14,1,0) 35%, rgba(34,14,1,0.92) 100%)",
                  }}
                  aria-hidden="true"
                />

                {/* Bottom Caption & Hover Reveal Action Icons matching `.team-body-fires` */}
                <div className="absolute inset-x-0 bottom-0 z-[3] px-6 pb-6 pt-4 text-center transition-transform duration-400 group-hover:-translate-y-1.5">
                  <h3 className="ismo-h3 text-[var(--color-accent)] mb-1">
                    {card.title}
                  </h3>
                  <p className="text-[15px] text-white/95">{card.subtitle}</p>

                  {/* Hover Indicator Dot + Quick Action Icons */}
                  <div className="mt-3 flex flex-col items-center gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white">
                        <Flame className="h-3.5 w-3.5" />
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-white">
                        <Wrench className="h-3.5 w-3.5" />
                      </span>
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
