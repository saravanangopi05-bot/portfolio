import React from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Compass, HelpCircle, MapPin } from "lucide-react";
import {
  AEO_FAQS,
  getSiteUrl,
  PACKAGE_COMPARISON_ROWS,
  THENI_SERVICE_AREAS,
} from "@/data/seoData";

export function AeoFaqSection() {
  const siteUrl = getSiteUrl();

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${siteUrl}/#faq-schema`,
    mainEntity: AEO_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 bg-[#FAF8F4] px-4 sm:px-6 lg:px-8 border-t border-[#0D3B66]/10"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto max-w-7xl space-y-16">
        {/* GEO Coverage: Full Theni District Local SEO Hub */}
        <div id="district-coverage" className="space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Serving All Over Theni District</span>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#111827]">
                Builders & Architects Across Every Town in Theni District
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#525866] leading-relaxed">
                From our single engineering office near Dr. Ambedkar Statue & Bus Stand in Seelayampatti (625515), we provide daily site supervision, Vastu planning, and turnkey home & commercial construction across all Theni District towns.
              </p>
            </div>

            <Link
              href="/areas"
              className="inline-flex items-center gap-2 rounded-full border border-[#0D3B66]/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0D3B66] hover:border-[#C9972C] hover:text-[#C9972C] transition-colors self-start lg:self-auto"
            >
              <span>Explore All 10 Area Guides</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {THENI_SERVICE_AREAS.map((area) => (
              <Link
                key={area.slug}
                href={`/areas/${area.slug}`}
                className="group rounded-2xl bg-white border border-[#0D3B66]/10 p-4 shadow-xs hover:border-[#C9972C] hover:shadow-md transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C9972C]">
                      <MapPin className="w-3 h-3" aria-hidden="true" />
                      {area.pincode}
                    </span>
                    <span className="text-[10px] font-medium text-[#525866]">
                      {area.distanceFromHq}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-display text-sm sm:text-base font-bold text-[#111827] group-hover:text-[#0D3B66]">
                    {area.name}
                  </h3>
                  <p className="text-[11px] text-[#525866] mt-0.5">{area.tamilName}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0D3B66] group-hover:text-[#C9972C]">
                  <span>View local details</span>
                  <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* AEO Structured Comparison Table (Featured Snippets & AI Engines) */}
        <div className="rounded-3xl bg-white border border-[#0D3B66]/12 p-6 sm:p-8 shadow-sm">
          <div className="max-w-3xl mb-6">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C9972C]">
              Quick Specification Comparison
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-[#111827]">
              Theni Construction Packages Compared (₹1,850 vs ₹2,250 vs ₹2,850 / sq.ft)
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-[#525866]">
              Side-by-side comparison of structural materials, flooring tiles, modular interiors, and waterproofing across our three turnkey tiers.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2 border-[#0D3B66]/15 text-[#0D3B66]">
                  <th className="py-3 pr-4 font-display font-bold">Specification</th>
                  <th className="py-3 px-4 font-display font-bold">Essential Build</th>
                  <th className="py-3 px-4 font-display font-bold bg-[#FAF8F4] text-[#C9972C]">
                    Modern Signature (Popular)
                  </th>
                  <th className="py-3 pl-4 font-display font-bold">Architectural Luxury</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0D3B66]/10">
                {PACKAGE_COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <th
                      scope="row"
                      className="py-3.5 pr-4 font-semibold text-[#111827] whitespace-nowrap"
                    >
                      {row.feature}
                    </th>
                    <td className="py-3.5 px-4 text-[#525866]">{row.basic}</td>
                    <td className="py-3.5 px-4 font-semibold text-[#0D3B66] bg-[#FAF8F4]">
                      {row.standard}
                    </td>
                    <td className="py-3.5 pl-4 text-[#525866]">{row.luxury}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* AEO Direct-Answer Q&A Blocks */}
        <div>
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
              <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Construction Answers & Cost Guide</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827]">
              Frequently Asked Questions — Building in Theni District
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {AEO_FAQS.map((faq) => (
              <article
                key={faq.question}
                className="rounded-2xl bg-white border border-[#0D3B66]/10 p-6 shadow-xs flex flex-col gap-2.5"
              >
                <h3 className="font-display text-base sm:text-lg font-bold text-[#0D3B66] flex items-start gap-2">
                  <CheckCircle2
                    className="w-4 h-4 text-[#C9972C] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{faq.question}</span>
                </h3>
                <p className="text-xs sm:text-sm text-[#525866] leading-relaxed pl-6">
                  {faq.answer}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
