import { MapPin, Mail, Phone, Flame, ShieldCheck, Wrench } from "lucide-react";
import Link from "next/link";
import { SITE_INFO } from "@/data/site";

export function TopBar() {
  return (
    <div className="w-full bg-[var(--color-accent)] text-white py-[5px] px-[10px]">
      <div className="ismo-container flex flex-col md:flex-row items-center justify-between gap-1.5 md:gap-0">
        {/* Left info: Hidden service coverage on tablet/mobile matching reference */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-[30px] gap-y-1 text-[16px] leading-[1.3em]">
          <div className="hidden lg:inline-flex items-center gap-[10px]">
            <MapPin className="h-4 w-4 shrink-0 text-white" strokeWidth={2} />
            <span>
              <strong className="font-semibold">Service Area:</strong>{" "}
              {SITE_INFO.coverageLabel}
            </span>
          </div>
          <a
            href={SITE_INFO.emailHref}
            className="inline-flex items-center gap-[10px] hover:text-[var(--color-primary)] transition-colors duration-300"
          >
            <Mail className="h-4 w-4 shrink-0 text-white" strokeWidth={2} />
            <span>
              <strong className="font-semibold">Email:</strong> {SITE_INFO.email}
            </span>
          </a>
        </div>

        {/* Right info: Division shortcut icons + vertical white border + phone */}
        <div className="flex items-center justify-center md:justify-end gap-5 text-[16px] leading-[1.3em]">
          <div
            className="hidden lg:flex items-center gap-5 pr-5 border-r border-white"
            aria-label="ISMO Divisions"
          >
            <Link
              href="/lpg-solutions"
              title="LPG Gas Solutions"
              className="text-white hover:text-[var(--color-primary)] transition-colors"
            >
              <Flame className="h-[18px] w-[18px]" strokeWidth={2} />
            </Link>
            <Link
              href="/gas-appliances"
              title="Gas Appliances & Kitchen Solutions"
              className="text-white hover:text-[var(--color-primary)] transition-colors"
            >
              <Wrench className="h-[18px] w-[18px]" strokeWidth={2} />
            </Link>
            <Link
              href="/fire-safety"
              title="Fire Alarm & Firefighting"
              className="text-white hover:text-[var(--color-primary)] transition-colors"
            >
              <ShieldCheck className="h-[18px] w-[18px]" strokeWidth={2} />
            </Link>
          </div>
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-2 hover:text-[var(--color-primary)] transition-colors duration-300"
          >
            <Phone className="h-4 w-4 shrink-0 lg:hidden text-white" strokeWidth={2} />
            <span>
              <strong className="font-semibold">Contact:</strong> {SITE_INFO.phone}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
