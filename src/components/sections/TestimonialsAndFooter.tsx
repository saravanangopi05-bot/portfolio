"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Star,
  UserCheck,
} from "lucide-react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { BUSINESS_INFO, TESTIMONIALS } from "@/data/siteData";
import { THENI_SERVICE_AREAS } from "@/data/seoData";

export function TestimonialsAndFooter() {
  const [activeIndex, setActiveIndex] = useState(0);

  const cyclePrev = () => {
    setActiveIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };
  const cycleNext = () => {
    setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);
  };

  const whatsappHref = `https://wa.me/${BUSINESS_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.brandName}, I would like to get a quote for my home construction / interior project in Theni.`
  )}`;

  return (
    <>
      <section className="py-16 sm:py-24 bg-[#FAF8F4] px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#C9972C]" aria-hidden="true" />
                <span>Homeowner Stories</span>
              </div>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-extrabold text-[#111827]">
                Trusted Across Seelayampatti & Theni
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={cyclePrev}
                aria-label="Previous testimonial"
                className="w-11 h-11 rounded-full bg-white border border-[#0D3B66]/15 text-[#0D3B66] flex items-center justify-center hover:bg-[#0D3B66] hover:text-white transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={cycleNext}
                aria-label="Next testimonial"
                className="w-11 h-11 rounded-full bg-[#C9972C] text-white flex items-center justify-center hover:brightness-105 transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, idx) => {
              const highlighted = idx === activeIndex;
              return (
                <article
                  key={t.id}
                  className={`relative rounded-3xl bg-white p-6 sm:p-7 border transition-all ${
                    highlighted
                      ? "border-[#C9972C] shadow-[0_14px_38px_rgba(201,151,44,0.14)]"
                      : "border-[#0D3B66]/10 shadow-xs"
                  }`}
                >
                  <div className="flex gap-1 text-[#F4B400] mb-3" aria-label="5 out of 5 stars">
                    {Array.from({ length: t.rating }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-[#F4B400] text-[#F4B400]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <p className="text-sm sm:text-base text-[#111827] leading-relaxed">
                    “{t.quote}”
                  </p>

                  <div className="mt-6 pt-4 border-t border-[#0D3B66]/10 flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display text-base font-bold text-[#C9972C]">
                        {t.name}
                      </p>
                      <p className="text-xs text-[#525866]">
                        {t.location} · {t.projectType}
                      </p>
                    </div>
                    <span className="w-10 h-10 rounded-full bg-[#0D3B66] text-white font-display text-sm font-bold flex items-center justify-center shrink-0">
                      {t.name
                        .split(" ")
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <span className="font-display text-4xl sm:text-5xl font-extrabold text-[#111827]">
              4.9
            </span>
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#C9972C] px-3 py-1 text-white">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-white" aria-hidden="true" />
                ))}
              </span>
              <p className="text-xs font-bold text-[#C9972C] mt-1">
                Verified Client Satisfaction · Theni District
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer
        id="contact"
        className="bg-[#FAF8F4] px-3 sm:px-6 pb-8"
      >
        <div className="mx-auto max-w-[1440px] rounded-[32px] bg-[#101C2E] text-white px-5 sm:px-10 py-14 sm:py-16 shadow-[0_24px_70px_rgba(8,16,29,0.22)]">
          <div className="mx-auto max-w-7xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-4 space-y-5">
                <BrandLogo variant="darkFooter" />

                <p className="text-sm text-[#CBD5E1] leading-relaxed">
                  {BUSINESS_INFO.slogan} {BUSINESS_INFO.subSlogan}.
                </p>

                <p className="text-[11px] font-semibold tracking-wider uppercase text-[#F4B400] leading-relaxed">
                  {BUSINESS_INFO.whatWeDo.join(" · ")}
                </p>

                <address className="not-italic space-y-3 text-sm text-[#E2E8F0]">
                  <div className="flex items-start gap-3">
                    <UserCheck
                      className="w-4 h-4 text-[#F4B400] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5 text-xs sm:text-sm">
                      {BUSINESS_INFO.team.map((member) => (
                        <div key={member.name} className="leading-snug">
                          <span className="font-semibold text-white">
                            {member.name}
                          </span>{" "}
                          <span className="text-[#CBD5E1]">
                            ({member.qualification})
                          </span>
                          {member.phone && (
                            <>
                              {" · "}
                              <a
                                href={`tel:+${member.phoneRaw}`}
                                className="font-semibold text-[#F4B400] hover:underline whitespace-nowrap"
                              >
                                {member.phone}
                              </a>
                            </>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail
                      className="w-4 h-4 text-[#F4B400] shrink-0"
                      aria-hidden="true"
                    />
                    <a
                      href={`mailto:${BUSINESS_INFO.email}`}
                      className="hover:text-[#F4B400] transition-colors break-all"
                    >
                      {BUSINESS_INFO.email}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="w-4 h-4 text-[#F4B400] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS_INFO.address.full}</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      className="w-4 h-4 text-[#F4B400] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{BUSINESS_INFO.hours}</span>
                  </div>
                </address>

                <div className="pt-2 flex flex-wrap gap-1.5">
                  {THENI_SERVICE_AREAS.map((area) => (
                    <Link
                      key={area.slug}
                      href={`/areas/${area.slug}`}
                      className="rounded-lg bg-white/8 border border-white/10 px-2.5 py-1 text-[11px] text-[#CBD5E1] hover:border-[#F4B400] hover:text-[#F4B400] transition-colors"
                    >
                      {area.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div>
                  <h3 className="font-display text-lg font-bold text-white">
                    Our Links
                  </h3>
                  <ul className="mt-3 grid grid-cols-2 gap-2.5 text-sm text-[#CBD5E1]">
                    <li>
                      <a href="#top" className="hover:text-[#F4B400] transition-colors">
                        Home
                      </a>
                    </li>
                    <li>
                      <a href="#about" className="hover:text-[#F4B400] transition-colors">
                        About Us
                      </a>
                    </li>
                    <li>
                      <a href="#services" className="hover:text-[#F4B400] transition-colors">
                        Room Designs
                      </a>
                    </li>
                    <li>
                      <a href="#process" className="hover:text-[#F4B400] transition-colors">
                        Process
                      </a>
                    </li>
                    <li>
                      <a href="#projects" className="hover:text-[#F4B400] transition-colors">
                        Projects
                      </a>
                    </li>
                    <li>
                      <a href="#packages" className="hover:text-[#F4B400] transition-colors">
                        Packages
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="hover:text-[#F4B400] transition-colors">
                        Cost & FAQs
                      </a>
                    </li>
                    <li>
                      <Link href="/areas" className="hover:text-[#F4B400] transition-colors">
                        Theni District Areas
                      </Link>
                    </li>
                    <li>
                      <a href="/sitemap.xml" className="hover:text-[#F4B400] transition-colors">
                        XML Sitemap
                      </a>
                    </li>
                    <li>
                      <a href="/llms.txt" className="hover:text-[#F4B400] transition-colors">
                        AI Brief (llms.txt)
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="relative h-56 sm:h-60 rounded-2xl overflow-hidden border border-white/15 bg-[#08101D]">
                  <iframe
                    title="Theni Saravana Construction Seelayampatti Map"
                    src={BUSINESS_INFO.mapsEmbedUrl}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full h-full border-0"
                  />
                </div>
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-3xl bg-[#C9972C] text-white p-7 sm:p-8 flex flex-col items-center text-center shadow-xl">
                  <h3 className="font-display text-2xl font-extrabold">
                    Get Your Quotes Today
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-white/90">
                    Share your plot dimensions or room interior goals and get a tailored estimate from our Seelayampatti team.
                  </p>

                  <div className="mt-6 flex flex-col w-full gap-3">
                    <a
                      href={`tel:+${BUSINESS_INFO.phonePrimaryRaw}`}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#1E293B] py-3.5 px-6 text-sm font-bold text-white hover:bg-[#08101D] transition-colors cursor-pointer"
                    >
                      <Phone className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
                      <span>Call {BUSINESS_INFO.phonePrimary}</span>
                    </a>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full rounded-full bg-white py-3 px-6 text-sm font-bold text-[#0D3B66] hover:bg-[#FAF8F4] transition-colors cursor-pointer"
                    >
                      WhatsApp Estimate
                    </a>
                    <a
                      href="#estimator"
                      className="w-full rounded-full border border-white/50 py-2.5 px-6 text-xs font-bold text-white hover:bg-white/15 transition-colors cursor-pointer"
                    >
                      Instant Cost Calculator
                    </a>
                    <a
                      href={BUSINESS_INFO.mapsQueryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-white/95 hover:underline pt-1"
                    >
                      <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Open Seelayampatti Directions</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#CBD5E1]">
              <p>
                Copyright © 2026 {BUSINESS_INFO.brandName}. All rights reserved.
              </p>
              <p>
                {BUSINESS_INFO.address.street}, {BUSINESS_INFO.address.city} {BUSINESS_INFO.address.postalCode}
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
