import Image from "next/image";
import { FUN_FACT_BENTO } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/animations/motion";
import { cn } from "@/lib/cn";

export function FunFactsSection() {
  return (
    <section className="ismo-section px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Header matching reference split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6">
          <div className="lg:col-span-6 flex flex-col gap-3">
            <Reveal>
              <Eyebrow>LPG &amp; FIRE SAFETY FACTS</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Key engineering benchmarks that safeguard every site
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-6 lg:pl-10">
            <Reveal delay={0.12}>
              <p className="text-[16px] lg:text-[18px] leading-[1.6em] text-[var(--color-text)]">
                Safe LPG gas and firefighting installations rely on proper
                two-stage regulation, leak detection interlocks, verified joint
                integrity, and routine preventive maintenance.
              </p>
            </Reveal>
          </div>
        </div>

        {/* 4x2 Checkerboard Bento Grid (gap: 30px, radius: 20px, padding: 30px, 56px bottom stat) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[30px]">
          {FUN_FACT_BENTO.map((tile, idx) => {
            if (tile.type === "image" && tile.image) {
              return (
                <Reveal key={idx} delay={0.05 * idx}>
                  <div className="relative aspect-square rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen">
                    <Image
                      src={tile.image}
                      alt={tile.imageAlt ?? "ISMO technical system"}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 310px"
                      className="object-cover"
                    />
                  </div>
                </Reveal>
              );
            }

            const isAccent = tile.variant === "accent";
            return (
              <Reveal key={idx} delay={0.05 * idx}>
                <div
                  className={cn(
                    "aspect-square rounded-[var(--radius-card)] p-6 xl:p-[30px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1",
                    isAccent
                      ? "bg-[var(--color-accent)] text-white"
                      : "bg-white text-[var(--color-primary)] border border-[var(--color-divider-light)]"
                  )}
                >
                  <div>
                    <h3
                      className={cn(
                        "ismo-h3 mb-2",
                        isAccent ? "text-white" : "text-[var(--color-primary)]"
                      )}
                    >
                      {tile.title}
                    </h3>
                    {tile.caption && (
                      <p
                        className={cn(
                          "text-[15px] leading-[1.45em]",
                          isAccent ? "text-white/90" : "text-[var(--color-text)]"
                        )}
                      >
                        {tile.caption}
                      </p>
                    )}
                  </div>

                  <div
                    className={cn(
                      "text-[36px] xl:text-[46px] font-semibold leading-[1.1em] tracking-[-0.02em]",
                      isAccent ? "text-white" : "text-[var(--color-primary)]"
                    )}
                  >
                    {tile.highlight}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
