"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export function ContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [division, setDivision] = useState("LPG Central Gas & Pipeline Systems");
  const [location, setLocation] = useState("Dubai");
  const [details, setDetails] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="rounded-[var(--radius-section)] bg-white p-7 sm:p-10 border border-[var(--color-divider-light)] shadow-sm">
      <h2 className="text-[28px] sm:text-[34px] font-bold text-[var(--color-primary)] leading-tight mb-2">
        Request a Quote or Site Inspection
      </h2>
      <p className="text-[16px] text-[var(--color-text)] mb-7">
        Share your project scope for LPG pipelines, gas cookers/hobs/ovens, or
        fire safety systems in Dubai or anywhere in the UAE.
      </p>

      {submitted ? (
        <div className="rounded-[20px] bg-[var(--color-secondary)] p-6 sm:p-8 border border-[var(--color-accent)]/30 space-y-3">
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-accent)] text-white">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <h3 className="ismo-h3 text-[var(--color-primary)]">
            Enquiry Prepared for ISMO Team
          </h3>
          <p className="text-[16px] text-[var(--color-text)]">
            Thank you, <strong className="text-[var(--color-primary)]">{name}</strong>. Your
            request for <strong>{division}</strong> in <strong>{location}</strong> is
            ready. For immediate dispatch or site booking, please call{" "}
            <a
              href={SITE_INFO.phoneHref}
              className="font-bold text-[var(--color-accent)] underline"
            >
              {SITE_INFO.phone}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${SITE_INFO.email}?subject=${encodeURIComponent(
                `ISMO Enquiry: ${division} (${location})`
              )}&body=${encodeURIComponent(
                `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nLocation: ${location}\nDivision: ${division}\nDetails: ${details}`
              )}`}
              className="font-bold text-[var(--color-accent)] underline"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setPhone("");
              setEmail("");
              setDetails("");
            }}
            className="mt-2 inline-flex rounded-full bg-[var(--color-primary)] px-5 py-2.5 text-[15px] font-semibold text-white cursor-pointer hover:bg-[var(--color-accent)] transition-colors"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="ismo-name"
                className="block text-[15px] font-semibold text-[var(--color-primary)] mb-1.5"
              >
                Full Name *
              </label>
              <input
                id="ismo-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="w-full h-[52px] rounded-[14px] bg-[var(--color-bg-page)] px-4 text-[16px] text-[var(--color-primary)] border border-[var(--color-divider-light)] focus:outline-none focus:border-[var(--color-accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="ismo-phone"
                className="block text-[15px] font-semibold text-[var(--color-primary)] mb-1.5"
              >
                Phone / WhatsApp *
              </label>
              <input
                id="ismo-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+971 5X XXX XXXX"
                className="w-full h-[52px] rounded-[14px] bg-[var(--color-bg-page)] px-4 text-[16px] text-[var(--color-primary)] border border-[var(--color-divider-light)] focus:outline-none focus:border-[var(--color-accent)]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label
                htmlFor="ismo-email"
                className="block text-[15px] font-semibold text-[var(--color-primary)] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="ismo-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.ae"
                className="w-full h-[52px] rounded-[14px] bg-[var(--color-bg-page)] px-4 text-[16px] text-[var(--color-primary)] border border-[var(--color-divider-light)] focus:outline-none focus:border-[var(--color-accent)]"
              />
            </div>

            <div>
              <label
                htmlFor="ismo-location"
                className="block text-[15px] font-semibold text-[var(--color-primary)] mb-1.5"
              >
                Emirate / Area
              </label>
              <select
                id="ismo-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full h-[52px] rounded-[14px] bg-[var(--color-bg-page)] px-4 text-[16px] text-[var(--color-primary)] border border-[var(--color-divider-light)] focus:outline-none focus:border-[var(--color-accent)]"
              >
                <option value="Dubai">Dubai</option>
                <option value="Abu Dhabi">Abu Dhabi</option>
                <option value="Sharjah">Sharjah</option>
                <option value="Ajman">Ajman</option>
                <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                <option value="Fujairah / UAQ">Fujairah / Umm Al Quwain</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="ismo-division"
              className="block text-[15px] font-semibold text-[var(--color-primary)] mb-1.5"
            >
              Service Division *
            </label>
            <select
              id="ismo-division"
              value={division}
              onChange={(e) => setDivision(e.target.value)}
              className="w-full h-[52px] rounded-[14px] bg-[var(--color-bg-page)] px-4 text-[16px] text-[var(--color-primary)] border border-[var(--color-divider-light)] focus:outline-none focus:border-[var(--color-accent)]"
            >
              <option value="LPG Central Gas & Pipeline Systems">
                LPG Central Gas &amp; Pipeline Systems
              </option>
              <option value="LPG Storage Tank, Manifold & Regulators">
                LPG Storage Tank, Manifold &amp; Regulators
              </option>
              <option value="Gas Cookers, Built-in Hobs, Ovens & Kitchen Gas">
                Gas Cookers, Built-in Hobs, Ovens &amp; Kitchen Gas
              </option>
              <option value="Commercial Kitchen Gas System">
                Commercial Kitchen Gas System
              </option>
              <option value="Fire Alarm & Detection Systems">
                Fire Alarm &amp; Detection Systems
              </option>
              <option value="Firefighting, Hydrants, Sprinklers & Suppression">
                Firefighting, Hydrants, Sprinklers &amp; Suppression
              </option>
              <option value="Testing, Maintenance & AMC">
                Testing, Maintenance &amp; Annual AMC
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="ismo-details"
              className="block text-[15px] font-semibold text-[var(--color-primary)] mb-1.5"
            >
              Project Requirements
            </label>
            <textarea
              id="ismo-details"
              rows={4}
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe property type (villa, restaurant, commercial building), appliance count, or maintenance needs..."
              className="w-full rounded-[14px] bg-[var(--color-bg-page)] p-4 text-[16px] text-[var(--color-primary)] border border-[var(--color-divider-light)] focus:outline-none focus:border-[var(--color-accent)]"
            />
          </div>

          <button type="submit" className="ismo-btn w-full sm:w-auto">
            <span>Submit Enquiry</span>
            <span className="ismo-btn-circle" aria-hidden="true">
              <Send className="h-4 w-4" />
            </span>
          </button>
        </form>
      )}
    </div>
  );
}
