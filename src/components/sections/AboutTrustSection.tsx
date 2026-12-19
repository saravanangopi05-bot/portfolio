"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { Award, Building2, Compass, Hammer, Home } from "lucide-react";
import { BUSINESS_INFO, STATS_METRICS, StatMetric } from "@/data/siteData";

const CATEGORY_PILLS = [
  { label: "Residential", icon: Home },
  { label: "Commercial", icon: Building2 },
  { label: "Interiors", icon: Compass },
  { label: "Renovation", icon: Hammer },
];

function MetricItem({ metric }: { metric: StatMetric }) {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const raf = requestAnimationFrame(() => setVal(metric.value));
      return () => cancelAnimationFrame(raf);
    }

    const start = performance.now();
    const duration = 1100;
    let frame = 0;
    const step = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(eased * metric.value));
      if (p < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [isInView, metric.value]);

  return (
    <div
      ref={ref}
      className="rounded-2xl bg-white border border-[#0D3B66]/10 p-4 shadow-sm"
    >
      <div className="flex items-baseline gap-1">
        <span className="font-display text-2xl sm:text-3xl font-extrabold text-[#0D3B66] tabular-nums">
          {val}
        </span>
        <span className="font-display text-base sm:text-lg font-bold text-[#C9972C]">
          {metric.suffix}
        </span>
      </div>
      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#111827]">
        {metric.label}
      </p>
      <p className="text-xs text-[#525866] mt-0.5">{metric.detail}</p>
    </div>
  );
}

export function AboutTrustSection() {
  return (
    <section
      id="about"
      className="py-16 sm:py-24 bg-[#FAF8F4] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[4/3] w-full rounded-[28px] overflow-hidden shadow-[0_20px_50px_rgba(13,59,102,0.14)] bg-[#0D3B66]">
              <Image
                src="/images/villa-seelayampatti.jpg"
                alt="Finished turnkey residence built by Theni Saravana Construction"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:right-6 rounded-2xl bg-[#C9972C] text-white px-6 py-5 shadow-[0_14px_34px_rgba(201,151,44,0.38)] border-4 border-[#FAF8F4] flex flex-col items-center text-center min-w-[210px]">
              <Award className="w-8 h-8 mb-1.5 text-white" aria-hidden="true" />
              <span className="font-display text-base font-bold">
                Most Trusted Builder
              </span>
              <span className="text-xs text-white/90 mt-0.5">
                Seelayampatti & Theni District
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9972C]" aria-hidden="true" />
              <span>Theni Saravana Construction · Seelayampatti</span>
            </div>

            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#111827] leading-[1.12]">
              We design thoughtful, liveable spaces.
            </h2>

            <p className="mt-4 text-base sm:text-lg text-[#525866] leading-relaxed">
              {BUSINESS_INFO.subSlogan}. From Vastu-aligned 2D/3D blueprints to finished turnkey villas, commercial complexes, modular interiors, and renovations, we craft spaces that stand strong for generations.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {CATEGORY_PILLS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 rounded-full bg-white border border-[#0D3B66]/12 px-4 py-3 shadow-xs hover:border-[#C9972C] transition-colors"
                  >
                    <span className="w-10 h-10 rounded-full bg-[#FAF8F4] border border-[#C9972C]/30 flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#C9972C]" aria-hidden="true" />
                    </span>
                    <span className="font-display text-base font-bold text-[#111827]">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-7 pt-5 border-t border-[#0D3B66]/10 space-y-1.5">
              <p className="text-sm font-extrabold tracking-wide uppercase text-[#C9972C]">
                {BUSINESS_INFO.brandName}
              </p>
              <p className="text-xs text-[#525866]">
                {BUSINESS_INFO.address.full}
              </p>
              <p className="text-xs font-medium text-[#0D3B66]">
                R. Gopi (B.E Civil Engineer):{" "}
                <a
                  href={`tel:+${BUSINESS_INFO.phonePrimaryRaw}`}
                  className="font-bold hover:underline"
                >
                  {BUSINESS_INFO.phonePrimary}
                </a>{" "}
                · V. Rajendran:{" "}
                <a
                  href={`tel:+${BUSINESS_INFO.phoneSecondaryRaw}`}
                  className="font-bold hover:underline"
                >
                  {BUSINESS_INFO.phoneSecondary}
                </a>{" "}
                · Ar. D. Shine (B.Arch)
              </p>
            </div>
          </motion.div>
        </div>

        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS_METRICS.map((m) => (
            <MetricItem key={m.id} metric={m} />
          ))}
        </div>
      </div>
    </section>
  );
}
