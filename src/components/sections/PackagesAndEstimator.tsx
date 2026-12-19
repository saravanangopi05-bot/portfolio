"use client";

import React, { useMemo, useState } from "react";
import {
  Calculator,
  Check,
  CheckCircle2,
  MessageSquare,
  Minus,
  Plus,
  Send,
} from "lucide-react";
import {
  BUSINESS_INFO,
  CONSTRUCTION_PACKAGES,
  ConstructionTier,
  EstimatorServiceType,
  SERVICE_MULTIPLIERS,
  TIER_RATES_PER_SQFT,
} from "@/data/siteData";

const TIERS: ConstructionTier[] = ["Basic", "Standard", "Luxury"];
const SERVICE_TYPES: EstimatorServiceType[] = [
  "Turnkey Construction",
  "Architectural Planning Only",
  "Interior & Facade Design",
  "Structural Renovation",
];

function formatInr(amount: number): string {
  if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(2)} Cr`;
  if (amount >= 100000) return `₹${(amount / 100000).toFixed(2)} Lakhs`;
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function PackagesAndEstimator() {
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    "Standard-0": true,
  });

  const [areaSqFt, setAreaSqFt] = useState<number>(1800);
  const [tier, setTier] = useState<ConstructionTier>("Standard");
  const [serviceType, setServiceType] = useState<EstimatorServiceType>(
    "Turnkey Construction"
  );

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [plotLocation, setPlotLocation] = useState("Seelayampatti / Theni");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  const toggleAccordion = (key: string) => {
    setOpenAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const estimate = useMemo(() => {
    const tierInfo = TIER_RATES_PER_SQFT[tier];
    const svcInfo = SERVICE_MULTIPLIERS[serviceType];
    const effectiveRate = svcInfo.minFlatRatePerSqFt
      ? svcInfo.minFlatRatePerSqFt
      : Math.round(tierInfo.rate * svcInfo.factor);
    const total = areaSqFt * effectiveRate;
    return {
      effectiveRate,
      low: Math.round(total * 0.94),
      high: Math.round(total * 1.06),
      note: svcInfo.note,
    };
  }, [areaSqFt, tier, serviceType]);

  const buildWhatsappUrl = (targetPhoneRaw: string) => {
    const summaryText = [
      `Hello ${BUSINESS_INFO.brandName},`,
      `I would like a quote / free site visit for:`,
      `- Service: ${serviceType}`,
      `- Package: ${tier} (${TIER_RATES_PER_SQFT[tier].label})`,
      `- Area: ${areaSqFt.toLocaleString("en-IN")} sq.ft`,
      `- Estimated Budget: ${formatInr(estimate.low)} to ${formatInr(estimate.high)}`,
      clientName ? `- Name: ${clientName.trim()}` : "",
      clientPhone ? `- Mobile: ${clientPhone.trim()}` : "",
      plotLocation ? `- Location: ${plotLocation.trim()}` : "",
      notes ? `- Notes: ${notes.trim()}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/${targetPhoneRaw}?text=${encodeURIComponent(summaryText)}`;
  };

  const whatsappUrl = buildWhatsappUrl(BUSINESS_INFO.phonePrimaryRaw);
  const whatsappSecondaryUrl = buildWhatsappUrl(BUSINESS_INFO.phoneSecondaryRaw);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = clientPhone.replace(/\D/g, "");
    if (!clientName.trim()) {
      setFormError("Please enter your name.");
      return;
    }
    if (cleaned.length < 10) {
      setFormError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setFormError("");
    setSubmitted(true);
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <section
      id="packages"
      className="py-16 sm:py-24 bg-white border-y border-[#0D3B66]/10 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C9972C]" aria-hidden="true" />
            <span>Transparent Turnkey Packages</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827]">
            Clear Sq.Ft Construction Rates
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525866]">
            Inspect exact specifications for design drawings, RCC civil work, steel & cement brands, flooring, and room finishes.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CONSTRUCTION_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl bg-[#FAF8F4] border p-6 flex flex-col justify-between transition-shadow ${
                pkg.featured
                  ? "border-[#C9972C] shadow-[0_18px_46px_rgba(201,151,44,0.16)]"
                  : "border-[#C9972C]/45 shadow-sm"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display text-xl font-extrabold text-[#111827]">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#525866]">{pkg.subtitle}</p>
                  </div>
                  {pkg.featured && (
                    <span className="rounded-full bg-[#F4B400] px-3 py-1 text-[11px] font-bold text-[#08101D]">
                      Popular
                    </span>
                  )}
                </div>

                <div className="space-y-3">
                  <div className="rounded-xl bg-gradient-to-r from-[#8C1D35] to-[#0D3B66] text-white text-center py-3.5 px-4 shadow-sm">
                    <p className="text-xs font-medium text-white/90">
                      Ground Floor
                    </p>
                    <p className="font-display text-base sm:text-lg font-extrabold tracking-wide mt-0.5">
                      RS. {pkg.groundFloorRate.toLocaleString("en-IN")} PER SQ.FT
                    </p>
                  </div>
                  <div className="rounded-xl bg-gradient-to-r from-[#8C1D35] to-[#0D3B66] text-white text-center py-3.5 px-4 shadow-sm">
                    <p className="text-xs font-medium text-white/90">
                      First Floor
                    </p>
                    <p className="font-display text-base sm:text-lg font-extrabold tracking-wide mt-0.5">
                      RS. {pkg.firstFloorRate.toLocaleString("en-IN")} PER SQ.FT
                    </p>
                  </div>
                </div>

                <div className="mt-5 divide-y divide-[#0D3B66]/10 border-t border-[#0D3B66]/10">
                  {pkg.accordions.map((acc, idx) => {
                    const key = `${pkg.id}-${idx}`;
                    const isOpen = Boolean(openAccordions[key]);
                    return (
                      <div key={acc.title} className="py-3">
                        <button
                          type="button"
                          onClick={() => toggleAccordion(key)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-3 text-left text-sm font-bold text-[#111827] hover:text-[#0D3B66] cursor-pointer"
                        >
                          <span>{acc.title}</span>
                          {isOpen ? (
                            <Minus
                              className="w-4 h-4 text-[#8C1D35] shrink-0"
                              aria-hidden="true"
                            />
                          ) : (
                            <Plus
                              className="w-4 h-4 text-[#8C1D35] shrink-0"
                              aria-hidden="true"
                            />
                          )}
                        </button>
                        {isOpen && (
                          <ul className="mt-2.5 space-y-1.5 pl-1">
                            {acc.items.map((line) => (
                              <li
                                key={line}
                                className="flex items-start gap-2 text-xs text-[#525866]"
                              >
                                <Check
                                  className="w-3.5 h-3.5 text-[#C9972C] shrink-0 mt-0.5"
                                  aria-hidden="true"
                                />
                                <span>{line}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#0D3B66]/10">
                <a
                  href="#estimator"
                  onClick={() => setTier(pkg.id)}
                  className="w-full inline-flex items-center justify-center rounded-xl bg-white border border-[#0D3B66]/20 py-2.5 text-xs font-bold text-[#0D3B66] hover:bg-[#0D3B66] hover:text-white transition-colors cursor-pointer"
                >
                  Calculate with {pkg.name}
                </a>
              </div>
            </div>
          ))}
        </div>

        <div
          id="estimator"
          className="mt-16 rounded-[32px] bg-[#FAF8F4] border border-[#C9972C]/35 p-6 sm:p-10 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9972C]">
                  Instant Project Budget Calculator
                </p>
                <h3 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
                  Estimate Your Plot Budget & Book a Site Visit
                </h3>
              </div>

              <div className="rounded-2xl bg-white border border-[#0D3B66]/10 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <label
                    htmlFor="area-slider"
                    className="text-sm font-bold text-[#111827]"
                  >
                    Built-Up Area (sq.ft)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      min={400}
                      max={12000}
                      step={50}
                      value={areaSqFt}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        if (!Number.isNaN(v)) {
                          setAreaSqFt(Math.min(12000, Math.max(400, v)));
                        }
                      }}
                      aria-label="Enter built-up area in square feet"
                      className="w-28 rounded-xl border border-[#C9972C] bg-[#FAF8F4] px-3 py-1.5 text-right font-display text-base font-extrabold text-[#0D3B66] tabular-nums"
                    />
                    <span className="text-xs text-[#525866]">sq.ft</span>
                  </div>
                </div>
                <input
                  id="area-slider"
                  type="range"
                  min={500}
                  max={8000}
                  step={50}
                  value={Math.min(8000, areaSqFt)}
                  onChange={(e) => setAreaSqFt(Number(e.target.value))}
                  className="arch-slider"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="rounded-2xl bg-white border border-[#0D3B66]/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#525866] mb-2.5">
                    Service Scope
                  </p>
                  <div className="space-y-2">
                    {SERVICE_TYPES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setServiceType(s)}
                        className={`w-full text-left rounded-xl px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          serviceType === s
                            ? "bg-[#0D3B66] border-[#0D3B66] text-white"
                            : "bg-[#FAF8F4] border-[#0D3B66]/10 text-[#111827] hover:border-[#C9972C]"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl bg-white border border-[#0D3B66]/10 p-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#525866] mb-2.5">
                    Specification Tier
                  </p>
                  <div className="space-y-2">
                    {TIERS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTier(t)}
                        className={`w-full flex items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                          tier === t
                            ? "bg-[#C9972C] border-[#C9972C] text-white"
                            : "bg-[#FAF8F4] border-[#0D3B66]/10 text-[#111827] hover:border-[#C9972C]"
                        }`}
                      >
                        <span>{TIER_RATES_PER_SQFT[t].label}</span>
                        <span className="font-mono">
                          ₹{TIER_RATES_PER_SQFT[t].rate}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#101C2E] text-white p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F4B400]">
                    <Calculator className="w-4 h-4" aria-hidden="true" />
                    Estimated Budget ({areaSqFt.toLocaleString("en-IN")} sq.ft)
                  </span>
                  <p className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1 tabular-nums">
                    {formatInr(estimate.low)} – {formatInr(estimate.high)}
                  </p>
                  <p className="text-xs text-[#CBD5E1] mt-1">{estimate.note}</p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F4B400] px-5 py-3 text-xs sm:text-sm font-bold text-[#08101D] shrink-0 hover:brightness-105 transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" aria-hidden="true" />
                  <span>Send on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white border border-[#0D3B66]/12 p-6 sm:p-7 shadow-sm">
              <h4 className="font-display text-xl font-extrabold text-[#111827]">
                Book Free Site Consultation
              </h4>
              <p className="mt-1 text-xs text-[#525866]">
                Office Hours: {BUSINESS_INFO.hours} · Call{" "}
                <a
                  href={`tel:+${BUSINESS_INFO.phonePrimaryRaw}`}
                  className="font-semibold text-[#0D3B66] hover:underline"
                >
                  {BUSINESS_INFO.phonePrimary}
                </a>{" "}
                /{" "}
                <a
                  href={`tel:+${BUSINESS_INFO.phoneSecondaryRaw}`}
                  className="font-semibold text-[#0D3B66] hover:underline"
                >
                  {BUSINESS_INFO.phoneSecondary}
                </a>
              </p>

              {submitted ? (
                <div className="mt-5 rounded-2xl bg-[#FAF8F4] border border-[#C9972C] p-5 space-y-3">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0D3B66]">
                    <CheckCircle2
                      className="w-5 h-5 text-[#C9972C]"
                      aria-hidden="true"
                    />
                    <span>Consultation Request Recorded</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[#525866]">
                    Thank you, {clientName}. Your {areaSqFt.toLocaleString("en-IN")} sq.ft ({tier}) request has been prepared for WhatsApp. If WhatsApp did not open automatically, tap below:
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#08101D] hover:brightness-95"
                    >
                      WhatsApp R. Gopi ({BUSINESS_INFO.phonePrimary})
                    </a>
                    <a
                      href={whatsappSecondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#0D3B66] px-4 py-2 text-xs font-semibold text-white hover:brightness-110"
                    >
                      WhatsApp V. Rajendran ({BUSINESS_INFO.phoneSecondary})
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="text-xs font-semibold text-[#525866] underline cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="mt-5 space-y-4" noValidate>
                  <div>
                    <label
                      htmlFor="est-name"
                      className="block text-xs font-semibold text-[#111827] mb-1"
                    >
                      Your Name
                    </label>
                    <input
                      id="est-name"
                      type="text"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="e.g. Karthik Sundaram"
                      className="w-full rounded-xl border border-[#0D3B66]/18 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#C9972C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="est-phone"
                      className="block text-xs font-semibold text-[#111827] mb-1"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="est-phone"
                      type="tel"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-[#0D3B66]/18 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#C9972C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="est-loc"
                      className="block text-xs font-semibold text-[#111827] mb-1"
                    >
                      Plot / Site Location
                    </label>
                    <input
                      id="est-loc"
                      type="text"
                      value={plotLocation}
                      onChange={(e) => setPlotLocation(e.target.value)}
                      className="w-full rounded-xl border border-[#0D3B66]/18 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#C9972C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="est-notes"
                      className="block text-xs font-semibold text-[#111827] mb-1"
                    >
                      Room / Construction Requirements
                    </label>
                    <textarea
                      id="est-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="3BHK finished house, modular kitchen, bathroom renovation..."
                      className="w-full rounded-xl border border-[#0D3B66]/18 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#C9972C] focus:outline-none resize-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-semibold text-[#8C1D35]">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8C1D35] to-[#0D3B66] py-3.5 px-5 text-sm font-semibold text-white shadow-md hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Send Request via WhatsApp</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
