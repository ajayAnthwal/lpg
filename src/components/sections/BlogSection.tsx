import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Calendar } from "lucide-react";
import { BLOG_ARTICLES } from "@/data/content";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PillButton } from "@/components/ui/Button";
import { Reveal } from "@/animations/motion";

export function BlogSection() {
  const featured = BLOG_ARTICLES[0];
  const secondary = BLOG_ARTICLES.slice(1, 3);

  return (
    <section className="pt-16 lg:pt-[100px] pb-14 lg:pb-[70px] px-[10px]">
      <div className="ismo-container flex flex-col gap-10 lg:gap-[60px]">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="flex flex-col gap-3 max-w-[650px]">
            <Reveal>
              <Eyebrow>SAFETY INSIGHTS &amp; GUIDES</Eyebrow>
            </Reveal>
            <Reveal delay={0.08}>
              <h2 className="ismo-h2">
                Explore LPG system, kitchen &amp; fire safety guides
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.12}>
            <PillButton label="View Projects" href="/projects" />
          </Reveal>
        </div>

        {/* 50% / 50% Split (gap: 50px) matching reference Latest Blog */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-[50px] items-stretch">
          {/* Left Featured Overlay Card (aspect-ratio 1 / 0.91) */}
          <div className="lg:col-span-6">
            <Reveal className="h-full">
              <Link
                href={featured.href}
                className="group relative block h-full min-h-[380px] aspect-[1/0.91] rounded-[var(--radius-card)] overflow-hidden ismo-glass-sheen"
              >
                <Image
                  src={featured.image}
                  alt={featured.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 615px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div
                  className="absolute inset-0 z-[1]"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(34,14,1,0.08) 25%, rgba(34,14,1,0.92) 100%)",
                  }}
                  aria-hidden="true"
                />

                <div className="absolute inset-x-0 bottom-0 z-[2] p-7 sm:p-8 flex flex-col gap-3">
                  <span className="inline-flex items-center gap-2 text-[14px] text-white/90">
                    <Calendar className="h-4 w-4 text-[var(--color-accent)]" />
                    <span>{featured.date}</span>
                  </span>
                  <h3 className="text-[22px] lg:text-[26px] font-semibold leading-[1.25em] text-white">
                    {featured.title}
                  </h3>
                  <p className="text-[16px] leading-[1.55em] text-white/85 line-clamp-2">
                    {featured.excerpt}
                  </p>
                  <span className="mt-2 inline-flex items-center gap-2.5 text-[16px] font-bold text-[var(--color-accent)]">
                    <span>Read More</span>
                    <span className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-transform duration-300 group-hover:translate-x-1">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </span>
                </div>
              </Link>
            </Reveal>
          </div>

          {/* Right 2 Stacked Horizontal Cards (#F4EED8 bg, 20px radius, 1 / 0.83 image left) */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-[30px]">
            {secondary.map((article, idx) => (
              <Reveal key={article.slug} delay={0.1 * (idx + 1)} className="flex-1">
                <Link
                  href={article.href}
                  className="group h-full rounded-[var(--radius-card)] bg-[var(--color-secondary)] overflow-hidden grid grid-cols-1 sm:grid-cols-12 items-stretch"
                >
                  <div className="sm:col-span-5 relative min-h-[200px] aspect-[1/0.83] sm:aspect-auto overflow-hidden ismo-glass-sheen">
                    <Image
                      src={article.image}
                      alt={article.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 260px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                    <div>
                      <span className="inline-flex items-center gap-2 text-[14px] text-[var(--color-text)] mb-2">
                        <Calendar className="h-4 w-4 text-[var(--color-accent)]" />
                        <span>{article.date}</span>
                      </span>
                      <h3 className="ismo-h3 text-[var(--color-primary)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
                        {article.title}
                      </h3>
                      <p className="text-[15px] leading-[1.55em] text-[var(--color-text)] mb-4">
                        {article.excerpt}
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-2.5 text-[16px] font-bold text-[var(--color-accent)]">
                      <span>Read More</span>
                      <span className="inline-flex h-[30px] w-[30px] items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
