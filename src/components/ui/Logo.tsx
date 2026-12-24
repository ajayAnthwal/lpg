import Link from "next/link";
import { Flame } from "lucide-react";
import { cn } from "@/lib/cn";

interface LogoProps {
  variant?: "dark" | "light";
  className?: string;
}

/**
 * Matches the Firegard reference wordmark lockup:
 * 42px circular emblem + bold geometric wordmark with signature `#FA7629` accent dot.
 */
export function Logo({ variant = "dark", className }: LogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2.5 group focus:outline-none",
        className
      )}
      aria-label="ISMO Gas Pipeline Installation & Maintenance Home"
    >
      <span
        className={cn(
          "inline-flex h-[42px] w-[42px] items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105",
          isLight
            ? "bg-white text-[var(--color-accent)]"
            : "bg-[var(--color-accent)] text-white"
        )}
      >
        <Flame className="h-5 w-5 fill-current" strokeWidth={2} />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[26px] font-bold tracking-tight",
            isLight ? "text-white" : "text-[var(--color-primary)]"
          )}
        >
          ISMO
          <span
            className={cn(
              isLight ? "text-[var(--color-primary)]" : "text-[var(--color-accent)]"
            )}
          >
            .
          </span>
        </span>
        <span
          className={cn(
            "text-[10px] font-semibold uppercase tracking-[0.16em]",
            isLight ? "text-white/90" : "text-[var(--color-text)]"
          )}
        >
          Gas &amp; Fire Systems
        </span>
      </span>
    </Link>
  );
}
