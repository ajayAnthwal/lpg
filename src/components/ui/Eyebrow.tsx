import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: string;
  className?: string;
}

export function Eyebrow({ children, className }: EyebrowProps) {
  return <span className={cn("ismo-eyebrow", className)}>{children}</span>;
}
