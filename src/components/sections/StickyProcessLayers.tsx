"use client";

import React from "react";
import Image from "next/image";
import { CONSTRUCTION_PROCESS } from "@/data/siteData";

const STEP_BACKGROUNDS = [
  "bg-[#FFFFFF] text-[#181818]",
  "bg-[#E1E1D6] text-[#181818]",
  "bg-[#D4D2C5] text-[#181818]",
  "bg-[#C4C1B2] text-[#181818]",
];

const STEP_WORDS = ["ONE", "TWO", "THREE", "FOUR"];

const STEP_IMAGES = [
  "/images/villa-seelayampatti.jpg",
  "/images/room-living.jpg",
  "/images/commercial-theni.jpg",
  "/images/room-kitchen.jpg",
];

export function StickyProcessLayers() {
  return (
    <section id="process" className="bg-[#FAF8F4]">
      {/* Intro Band transitioning cleanly into STEP 01 - STEP 04 */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#C9972C]" aria-hidden="true" />
              <span>Why Choose Us · Process</span>
            </div>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827]">
              How We Build From Start to Finish
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
              Every project follows four disciplined stages—from initial Seelayampatti site evaluation and 2D/3D Vastu blueprints to supervised civil construction and turnkey room handover.
            </p>
          </div>
        </div>
      </div>

      {/* Kept exact STEP 01 - STEP 04 Sticky Stacked Layers from the recording */}
      <div className="relative">
        {CONSTRUCTION_PROCESS.map((step, index) => (
          <div
            key={step.stepNumber}
            className={`lg:sticky lg:top-[72px] border-t border-[#181818]/12 ${
              STEP_BACKGROUNDS[index % STEP_BACKGROUNDS.length]
            }`}
          >
            <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-4 border-b border-[#181818]/10 flex flex-wrap items-center justify-between gap-4 text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#52524B]">
              <div className="flex items-center gap-8 sm:gap-14">
                <span className="font-semibold text-[#181818]">
                  STEP {step.stepNumber}
                </span>
                <span>{STEP_WORDS[index]}</span>
                <span className="hidden sm:inline">WHY CHOOSE US</span>
              </div>
              <span className="text-right font-medium">
                {step.duration} · {step.deliverable}
              </span>
            </div>

            <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-16">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                {/* Left Photo */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] sm:aspect-[5/4] w-full overflow-hidden bg-[#181818]/10">
                    <Image
                      src={STEP_IMAGES[index % STEP_IMAGES.length]}
                      alt={`${step.title} - ${step.subtitle}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Right Editorial Serif Heading + Description */}
                <div className="lg:col-span-7 flex flex-col justify-between gap-8">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#52524B]">
                      {step.subtitle}
                    </p>
                    <h3 className="mt-3 font-editorial text-3xl sm:text-5xl font-normal tracking-tight text-[#181818] leading-[1.06] max-w-xl">
                      {step.title}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-[#181818]/12">
                    <p className="text-xs sm:text-sm text-[#353530] leading-relaxed">
                      {step.description}
                    </p>
                    <div className="flex flex-col justify-between gap-2 text-xs text-[#181818]">
                      <div>
                        <p className="uppercase tracking-[0.14em] text-[#52524B] text-[10px]">
                          Stage Deliverable
                        </p>
                        <p className="font-semibold mt-1">{step.deliverable}</p>
                      </div>
                      <p className="text-[11px] text-[#52524B]">
                        Timeline: <strong className="text-[#181818]">{step.duration}</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
