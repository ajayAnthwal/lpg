"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_INFO } from "@/data/site";
import { Logo } from "@/components/ui/Logo";
import { PillButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMobileDropdown, setOpenMobileDropdown] = useState<string | null>(null);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMobileDropdown(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="relative z-[100] w-full bg-[var(--color-bg-page)] py-[5px] lg:py-[15px] px-[10px]">
      <div className="ismo-container flex items-center justify-between h-[50px]">
        {/* Brand Logo (Left ~20%) */}
        <div className="shrink-0">
          <Logo variant="dark" />
        </div>

        {/* Center Navigation Links (Desktop > 1024px) */}
        <nav
          className="hidden lg:flex items-center justify-center"
          aria-label="Primary Navigation"
        >
          <ul className="flex items-center gap-0">
            {NAV_ITEMS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              const hasChildren = Boolean(item.children?.length);

              return (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => hasChildren && setHoveredNav(item.label)}
                  onMouseLeave={() => setHoveredNav(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "inline-flex items-center gap-1.5 px-[13px] py-[12px] text-[16px] font-normal leading-[1.2em] transition-colors duration-300 whitespace-nowrap",
                      isActive
                        ? "text-[var(--color-accent)] font-medium"
                        : "text-[var(--color-text)] hover:text-[var(--color-accent)]"
                    )}
                  >
                    <span>{item.label}</span>
                    {hasChildren && (
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-300",
                          hoveredNav === item.label && "rotate-180"
                        )}
                        strokeWidth={2.2}
                      />
                    )}
                  </Link>

                  {/* Dropdown Panel (Reference exact: #FA7629, radius 20px, min-w 245px, 0.4s ease) */}
                  {hasChildren && (
                    <div
                      className={cn(
                        "absolute left-0 top-full pt-1 z-50 transition-all duration-[400ms] ease-out",
                        hoveredNav === item.label
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-[10px] pointer-events-none"
                      )}
                    >
                      <ul className="min-w-[260px] rounded-[20px] bg-[var(--color-accent)] py-2 px-0 shadow-[var(--shadow-dropdown)]">
                        {item.children!.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              className="block px-5 py-2.5 text-[16px] leading-[1.25em] text-white hover:text-[var(--color-primary)] transition-colors duration-200"
                            >
                              <span className="block font-medium">{sub.label}</span>
                              {sub.description && (
                                <span className="block text-[13px] text-white/85 mt-0.5">
                                  {sub.description}
                                </span>
                              )}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right CTA Button (Desktop) & Mobile Hamburger Toggle (<=1024px) */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden lg:block">
            <PillButton label="Contact Us" href="/contact" />
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-[38px] w-[38px] items-center justify-center rounded-[var(--radius-mobile-toggle)] bg-[var(--color-accent)] text-white cursor-pointer transition-colors hover:bg-[var(--color-primary)]"
          >
            <Menu className="h-5 w-5" strokeWidth={2.3} />
          </button>
        </div>
      </div>

      {/* Mobile Offcanvas Drawer (Reference exact: #FA7629 solid bg, left slide 0.6s, white 38x38 X button) */}
      <div
        className={cn(
          "fixed inset-0 z-[999] lg:hidden transition-all duration-[600ms]",
          mobileOpen
            ? "translate-x-0 opacity-100 pointer-events-auto"
            : "-translate-x-full opacity-0 pointer-events-none"
        )}
        style={{ transitionTimingFunction: "cubic-bezier(0.6, 0.1, 0.68, 0.53)" }}
      >
        <div className="flex h-full w-full max-w-[420px] flex-col bg-[var(--color-accent)] text-white overflow-y-auto shadow-2xl">
          {/* Top close header with hairline divider matching mobile drawer screenshot */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-white/25">
            <Logo variant="light" />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-[var(--radius-mobile-toggle)] bg-white text-[var(--color-primary)] font-bold cursor-pointer"
            >
              <X className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </div>

          <nav className="flex-1 py-4 px-2" aria-label="Mobile Navigation">
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const hasChildren = Boolean(item.children?.length);
                const isExpanded = openMobileDropdown === item.label;

                return (
                  <li key={item.href}>
                    <div className="flex items-center justify-between px-4 py-2.5">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={cn(
                          "text-[17px] font-medium transition-colors",
                          isActive
                            ? "text-[var(--color-primary)] font-semibold"
                            : "text-white hover:text-[var(--color-primary)]"
                        )}
                      >
                        {item.label}
                      </Link>
                      {hasChildren && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenMobileDropdown(isExpanded ? null : item.label)
                          }
                          aria-label={`Toggle ${item.label} submenu`}
                          className="p-1.5 text-white hover:text-[var(--color-primary)] cursor-pointer"
                        >
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 transition-transform duration-300",
                              isExpanded && "rotate-180"
                            )}
                          />
                        </button>
                      )}
                    </div>

                    {hasChildren && isExpanded && (
                      <ul className="pl-7 pr-4 pb-2 space-y-1.5 border-l border-white/30 ml-5">
                        {item.children!.map((sub) => (
                          <li key={sub.href}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1 text-[15px] text-white/95 hover:text-[var(--color-primary)]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="p-5 border-t border-white/25 space-y-3 text-[15px]">
            <p className="font-semibold text-white">{SITE_INFO.companyName}</p>
            <p className="text-white/90">{SITE_INFO.phone}</p>
            <p className="text-white/90 break-all">{SITE_INFO.email}</p>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full bg-[var(--color-primary)] py-3 font-semibold text-white"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
