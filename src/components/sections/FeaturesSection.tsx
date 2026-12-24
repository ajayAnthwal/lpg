import Image from "next/image";
import Link from "next/link";
import { FEATURE_CARDS } from "@/data/services";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";

export function FeaturesSection() {
  return (
    <section className="ismo-rounded-band bg-[var(--color-secondary)] ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Split Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <Reveal>
              <Eyebrow>OUR FEATURES</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Integrated gas &amp; fire systems tailored for your facility
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:pl-10">
            <Reveal delay={0.12}>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Three specialized divisions work seamlessly under one roof:
                primary LPG gas infrastructure, kitchen gas cookers and built-in
                appliances, and dedicated fire detection and suppression.
              </p>
            </Reveal>
          </div>
        </div>

        {/* 3 Portrait Glass-Overlay Cards (Reference exact: top-left #FA7629 circle 01/02/03 + bottom frosted dark glass box) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[30px]">
          {FEATURE_CARDS.map((item, idx) => (
            <Reveal key={item.number} delay={0.1 * idx}>
              <Link
                href={item.href}
                className="group relative block aspect-[3/4] rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen"
              >
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 410px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Top-Left Number Circle */}
                <span className="absolute left-5 top-5 z-10 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[var(--color-accent)] text-[20px] font-bold text-white shadow-md">
                  {item.number}
                </span>

                {/* Bottom Frosted Dark Glass Overlay Card */}
                <div className="absolute inset-x-4 bottom-4 z-10 rounded-[16px] bg-[var(--color-glass-dark)] backdrop-blur-md p-5 border border-white/15 transition-colors duration-300 group-hover:bg-[rgba(34,14,1,0.78)]">
                  <h3 className="ismo-h3 text-white mb-1.5">{item.title}</h3>
                  <p className="text-[15px] lg:text-[16px] leading-[1.5em] text-white/90">
                    {item.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
