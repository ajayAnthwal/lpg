import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

interface PillButtonProps {
  label: string;
  href?: string;
  onDark?: boolean;
  onClick?: () => void;
  type?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
}

export function PillButton({
  label,
  href,
  onDark = false,
  onClick,
  type = "button",
  className,
  ariaLabel,
}: PillButtonProps) {
  const classes = cn(
    "ismo-btn",
    onDark && "ismo-btn-on-dark",
    className
  );

  const inner = (
    <>
      <span>{label}</span>
      <span className="ismo-btn-circle" aria-hidden="true">
        <ArrowRight className="h-4 w-4" strokeWidth={2.3} />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes} aria-label={ariaLabel ?? label}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      aria-label={ariaLabel ?? label}
    >
      {inner}
    </button>
  );
}
