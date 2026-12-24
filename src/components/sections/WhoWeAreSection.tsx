import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ImageReveal, Reveal } from "@/animations/motion";

export function WhoWeAreSection() {
  return (
    <section className="ismo-section px-[10px]">
      <div className="ismo-container grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-14">
        {/* Left Column (50% = 6 cols) */}
        <div className="lg:col-span-6 flex flex-col gap-5">
          <Reveal>
            <Eyebrow>WHO WE ARE</Eyebrow>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="ismo-h2">
              Precision LPG engineering from tank installation to final valve
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
              Uncontrolled gas pressure or poorly routed pipelines put property
              and operations at risk. ISMO engineers dependable LPG distribution
              networks backed by calibrated pressure regulators, tank level
              monitoring, and proactive preventive servicing.
            </p>
          </Reveal>

          {/* Dual Circular Outline Callout Row (matching reference 2x circular ring badges above bottom hairline) */}
          <Reveal delay={0.2}>
            <div className="my-4 pb-8 lg:pb-[40px] border-b border-[var(--color-divider-light)] grid grid-cols-1 sm:grid-cols-2 gap-[30px]">
              <div className="flex items-center gap-4">
                <div className="h-[92px] w-[92px] lg:h-[104px] lg:w-[104px] shrink-0 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-secondary)]/60 flex items-center justify-center">
                  <span className="text-[20px] lg:text-[26px] font-bold text-[var(--color-primary)] leading-none">
                    LPG
                  </span>
                </div>
                <span className="text-[18px] lg:text-[20px] font-semibold leading-[1.25em] text-[var(--color-primary)]">
                  Central &amp; Bulk Gas Systems
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="h-[92px] w-[92px] lg:h-[104px] lg:w-[104px] shrink-0 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-secondary)]/60 flex items-center justify-center">
                  <span className="text-[20px] lg:text-[26px] font-bold text-[var(--color-primary)] leading-none">
                    24/7
                  </span>
                </div>
                <span className="text-[18px] lg:text-[20px] font-semibold leading-[1.25em] text-[var(--color-primary)]">
                  Telemetry &amp; Leak Support
                </span>
              </div>
            </div>
          </Reveal>

          {/* Subheading & Checklist matching reference bottom block */}
          <Reveal delay={0.24}>
            <h3 className="ismo-h3 text-[var(--color-primary)] mb-2">
              Complete installation, testing, and ongoing maintenance
            </h3>
            <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)] mb-4">
              Whether commissioning multi-cylinder manifolds, integrating remote
              level sensors, or balancing kitchen appliance pressure, every line
              is engineered for long-term operational safety.
            </p>
            <ul className="space-y-2.5">
              <li className="flex items-center gap-3 text-[17px] lg:text-[18px] font-medium text-[var(--color-primary)]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>
                  Hydrostatic &amp; pneumatic pressure testing on all LPG lines
                </span>
              </li>
              <li className="flex items-center gap-3 text-[17px] lg:text-[18px] font-medium text-[var(--color-primary)]">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <span>
                  Dedicated appliance connections and fire safety system AMC
                </span>
              </li>
            </ul>
          </Reveal>
        </div>

        {/* Right Image Column (50% = 6 cols) */}
        <div className="lg:col-span-6">
          <ImageReveal className="rounded-[20px] overflow-hidden ismo-glass-sheen shadow-md">
            <div className="relative aspect-[4/3] lg:aspect-[5/5] w-full">
              <Image
                src="/images/funfact-regulators-sensors.jpg"
                alt="Twin-stage LPG pressure regulators, solenoid shutoff valve, and pressure telemetry sensor"
                fill
                sizes="(max-width: 1024px) 100vw, 620px"
                className="object-cover"
              />
            </div>
          </ImageReveal>
        </div>
      </div>
    </section>
  );
}
