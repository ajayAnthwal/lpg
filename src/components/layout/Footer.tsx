"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import {
  Phone,
  Mail,
  MapPin,
  Send,
  Flame,
  UtensilsCrossed,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import {
  FOOTER_QUICK_LINKS,
  FOOTER_SERVICE_LINKS,
  SITE_INFO,
} from "@/data/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const [contactInput, setContactInput] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setSubmitted(true);
    setContactInput("");
  };

  return (
    <footer className="pb-0 lg:pb-[50px]">
      <div className="ismo-rounded-band ismo-dark-surface ismo-dark-dots text-white pt-14 lg:pt-[80px]">
        <div className="ismo-container flex flex-col gap-12 lg:gap-[50px]">
          {/* Top Contact Banner (Reference exact: #FA7629 logo box left + #FFFFFF1A info bar right, radius 20px) */}
          <div className="flex flex-col lg:flex-row rounded-[var(--radius-card)] overflow-hidden">
            <div className="bg-[var(--color-accent)] px-7 py-7 lg:py-[30px] lg:pl-[30px] lg:pr-[60px] flex items-center shrink-0">
              <Logo variant="light" />
            </div>

            <div className="flex-1 bg-[var(--color-divider-dark)] px-6 py-7 lg:p-[30px] grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-[30px]">
              <a
                href={SITE_INFO.phoneHref}
                className="group flex items-center gap-5"
              >
                <span className="inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[var(--color-primary)]">
                  <Phone className="h-[22px] w-[22px]" strokeWidth={2} />
                </span>
                <div>
                  <span className="block text-[16px] text-white/85 leading-[1.4em] mb-1">
                    Phone Number
                  </span>
                  <span className="block text-[20px] xl:text-[22px] font-semibold leading-[1.2em] text-white">
                    {SITE_INFO.phone}
                  </span>
                </div>
              </a>

              <a
                href={SITE_INFO.emailHref}
                className="group flex items-center gap-5 min-w-0"
              >
                <span className="inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[var(--color-primary)]">
                  <Mail className="h-[22px] w-[22px]" strokeWidth={2} />
                </span>
                <div className="min-w-0">
                  <span className="block text-[16px] text-white/85 leading-[1.4em] mb-1">
                    Email Address
                  </span>
                  <span className="block text-[17px] xl:text-[18px] font-semibold leading-[1.25em] text-white break-all">
                    {SITE_INFO.email}
                  </span>
                </div>
              </a>

              <div className="group flex items-center gap-5">
                <span className="inline-flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white transition-colors duration-300 group-hover:bg-white group-hover:text-[var(--color-primary)]">
                  <MapPin className="h-[22px] w-[22px]" strokeWidth={2} />
                </span>
                <div>
                  <span className="block text-[16px] text-white/85 leading-[1.4em] mb-1">
                    Service Region
                  </span>
                  <span className="block text-[20px] xl:text-[22px] font-semibold leading-[1.2em] text-white">
                    {SITE_INFO.region}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Footer Body (33.3% / 16.6% / 16.6% / 33.3%) */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
            <div className="lg:col-span-4 lg:pr-10">
              <h3 className="ismo-h3 text-white mb-4">About ISMO</h3>
              <p className="text-white/85 text-[17px] leading-[1.6em] mb-6">
                ISMO Gas Pipeline Installation &amp; Maintenance delivers safe LPG
                central gas networks, kitchen gas appliances, and certified fire
                protection solutions across Dubai and the UAE.
              </p>
              <div className="flex items-center gap-3">
                <Link
                  href="/lpg-solutions"
                  title="LPG Gas Engineering"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-colors"
                >
                  <Flame className="h-4 w-4" />
                </Link>
                <Link
                  href="/gas-appliances"
                  title="Gas Appliances & Kitchens"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-colors"
                >
                  <UtensilsCrossed className="h-4 w-4" />
                </Link>
                <Link
                  href="/fire-safety"
                  title="Fire Safety Division"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[var(--color-accent)] hover:bg-[var(--color-accent)] hover:text-white transition-colors"
                >
                  <ShieldCheck className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h3 className="ismo-h3 text-white mb-4">Quick Links</h3>
              <ul className="space-y-3 text-[16px] leading-[1.4em]">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-white/90 hover:text-[var(--color-accent)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h3 className="ismo-h3 text-white mb-4">Services</h3>
              <ul className="space-y-3 text-[16px] leading-[1.4em]">
                {FOOTER_SERVICE_LINKS.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-white/90 hover:text-[var(--color-accent)] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 lg:pl-6">
              <h3 className="ismo-h3 text-white mb-4">Quick Enquiry</h3>
              <p className="text-white/85 text-[17px] leading-[1.6em] mb-5">
                Leave your email or UAE phone number for LPG pipeline, cooker/hob
                fitting, or fire safety AMC assistance.
              </p>

              <form onSubmit={handleSubscribe} className="flex items-center gap-2.5">
                <input
                  type="text"
                  value={contactInput}
                  onChange={(e) => {
                    setContactInput(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  placeholder="Enter Email or Phone (+971...)"
                  aria-label="Email or phone number for quick enquiry"
                  className="flex-1 h-[54px] rounded-[var(--radius-pill)] bg-[var(--color-divider-dark)] px-5 text-[16px] text-white placeholder:text-white/60 border border-white/10 focus:outline-none focus:border-[var(--color-accent)]"
                  required
                />
                <button
                  type="submit"
                  aria-label="Send quick enquiry"
                  className="inline-flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full bg-[var(--color-accent)] text-white cursor-pointer transition-colors duration-300 hover:bg-white hover:text-[var(--color-primary)]"
                >
                  <Send className="h-5 w-5" />
                </button>
              </form>

              {submitted && (
                <p className="mt-3 inline-flex items-center gap-2 text-[14px] text-[var(--color-accent)]">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Received. For urgent assistance, call {SITE_INFO.phone}.
                  </span>
                </p>
              )}
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[var(--color-divider-dark)] py-8 lg:py-[42px] flex flex-col md:flex-row items-center justify-between gap-4 text-[16px] md:text-[18px] leading-[1.3em] text-white/90">
            <p className="text-center md:text-left">
              Copyright &copy; {new Date().getFullYear()}{" "}
              {SITE_INFO.companyName}. All Rights Reserved.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 text-[16px]">
              <Link href="/lpg-solutions" className="hover:text-[var(--color-accent)]">
                LPG Solutions
              </Link>
              <span className="text-white/40">/</span>
              <Link href="/gas-appliances" className="hover:text-[var(--color-accent)]">
                Gas Appliances
              </Link>
              <span className="text-white/40">/</span>
              <Link href="/fire-safety" className="hover:text-[var(--color-accent)]">
                Fire Safety
              </Link>
              <span className="text-white/40">/</span>
              <Link href="/contact" className="hover:text-[var(--color-accent)]">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
