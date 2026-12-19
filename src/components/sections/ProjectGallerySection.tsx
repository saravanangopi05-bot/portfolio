"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeftRight,
  Calendar,
  MapPin,
  Maximize2,
  Ruler,
  X,
} from "lucide-react";
import { GalleryItem, LATEST_GALLERY_ITEMS } from "@/data/siteData";

type FilterCategory = "All" | GalleryItem["category"];

const CATEGORIES: FilterCategory[] = [
  "All",
  "Elevation",
  "Bedroom",
  "Living",
  "Kitchen",
  "Bathroom",
  "Commercial",
  "Renovation",
];

function BeforeAfterComparison({
  beforeSrc,
  afterSrc,
  title,
}: {
  beforeSrc: string;
  afterSrc: string;
  title: string;
}) {
  const [sliderPos, setSliderPos] = useState(52);

  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between text-xs text-[#525866]">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[#0D3B66]">
          <ArrowLeftRight className="w-3.5 h-3.5 text-[#C9972C]" aria-hidden="true" />
          Drag slider to compare Before & After remodeling
        </span>
        <span className="font-mono font-semibold text-[#C9972C] tabular-nums">
          {sliderPos}%
        </span>
      </div>

      <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[#0D3B66]/20 select-none bg-[#08101D]">
        <Image
          src={afterSrc}
          alt={`${title} after architectural remodeling`}
          fill
          sizes="(max-width: 768px) 100vw, 800px"
          className="object-cover"
        />

        <div
          style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
          className="absolute inset-0"
        >
          <Image
            src={beforeSrc}
            alt={`${title} before remodeling`}
            fill
            sizes="(max-width: 768px) 100vw, 800px"
            className="object-cover"
          />
        </div>

        <div
          style={{ left: `${sliderPos}%` }}
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[#F4B400] shadow-[0_0_14px_rgba(244,180,0,0.9)]"
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white border-2 border-[#0D3B66] flex items-center justify-center shadow-lg">
            <ArrowLeftRight className="w-4 h-4 text-[#0D3B66]" aria-hidden="true" />
          </div>
        </div>

        <span className="pointer-events-none absolute top-3 left-3 rounded-full bg-[#08101D]/85 px-3 py-1 text-xs font-semibold text-white">
          Before
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-full bg-[#F4B400] px-3 py-1 text-xs font-semibold text-[#08101D]">
          After Remodel
        </span>

        <input
          type="range"
          min={5}
          max={95}
          value={sliderPos}
          onChange={(e) => setSliderPos(Number(e.target.value))}
          aria-label="Before and after renovation comparison slider"
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize"
        />
      </div>
    </div>
  );
}

export function ProjectGallerySection() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [showAllInAll, setShowAllInAll] = useState(false);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const featuredIds = new Set([
    "gal-villa-elevation",
    "gal-living",
    "gal-bedroom",
    "gal-kitchen",
    "gal-bathroom",
    "gal-commercial",
    "gal-renovation",
    "gal-living-2",
  ]);

  const filteredItems =
    activeCategory === "All"
      ? showAllInAll
        ? LATEST_GALLERY_ITEMS
        : LATEST_GALLERY_ITEMS.filter((i) => featuredIds.has(i.id))
      : LATEST_GALLERY_ITEMS.filter((i) => i.category === activeCategory);

  const getCategoryCount = (cat: FilterCategory) =>
    cat === "All"
      ? LATEST_GALLERY_ITEMS.length
      : LATEST_GALLERY_ITEMS.filter((i) => i.category === cat).length;

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section
      id="projects"
      className="py-16 sm:py-24 bg-[#FAF8F4] px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] uppercase text-[#C9972C]">
            <span className="w-2.5 h-2.5 rounded-full bg-[#C9972C]" aria-hidden="true" />
            <span>Rooms & Projects</span>
          </div>
          <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#111827]">
            Our Latest Projects & Room Gallery
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#525866]">
            Browse completed 3D elevations, bedrooms, living halls, modular kitchens, spa bathrooms, commercial facades, and structural renovations.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects and rooms"
          className="mt-8 flex flex-wrap justify-center gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            const count = getCategoryCount(category);
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setActiveCategory(category);
                  if (category !== "All") setShowAllInAll(false);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                  active
                    ? "bg-white border-[#C9972C] text-[#C9972C] shadow-[0_6px_18px_rgba(201,151,44,0.16)]"
                    : "bg-white border-[#0D3B66]/10 text-[#111827] hover:border-[#0D3B66]/35"
                }`}
              >
                <span>{category}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    active
                      ? "bg-[#C9972C]/15 text-[#C9972C]"
                      : "bg-[#0D3B66]/8 text-[#525866]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className={`mt-10 grid grid-cols-1 sm:grid-cols-2 gap-5 ${
            filteredItems.length === 5
              ? "lg:grid-cols-5"
              : "lg:grid-cols-4"
          }`}
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                onClick={() => setSelectedItem(item)}
                className="group cursor-pointer rounded-2xl bg-white border border-[#0D3B66]/10 overflow-hidden shadow-sm hover:shadow-[0_18px_40px_rgba(13,59,102,0.12)] hover:-translate-y-1 transition-all duration-200 flex flex-col"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#0D3B66]/10">
                  <Image
                    src={item.image}
                    alt={`${item.title} - ${item.category}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#08101D]/85 via-transparent to-transparent" />

                  <div className="absolute top-3 left-3 flex gap-1.5">
                    <span className="rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold text-[#0D3B66] shadow-sm">
                      {item.category}
                    </span>
                    {item.beforeImage && (
                      <span className="rounded-full bg-[#F4B400] px-2.5 py-1 text-[11px] font-bold text-[#08101D]">
                        Before / After
                      </span>
                    )}
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                    <div>
                      <h3 className="font-display text-base font-bold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[11px] text-[#E2E8F0] flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-[#F4B400]" aria-hidden="true" />
                        <span>{item.location}</span>
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-white/90 text-[#0D3B66] flex items-center justify-center shrink-0 group-hover:bg-[#F4B400] transition-colors">
                      <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {activeCategory === "All" && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAllInAll((prev) => !prev)}
              className="rounded-full border border-[#0D3B66]/20 bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold text-[#0D3B66] hover:border-[#C9972C] hover:text-[#C9972C] transition-colors cursor-pointer"
            >
              {showAllInAll
                ? "Show Featured 8 Highlights"
                : `View All ${LATEST_GALLERY_ITEMS.length} Room & Project Photos`}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            className="fixed inset-0 z-50 bg-[#08101D]/80 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedItem(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-[#0D3B66]/15 p-6 sm:p-8 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close project details"
                className="absolute top-5 right-5 w-10 h-10 rounded-full border border-[#0D3B66]/15 bg-[#FAF8F4] text-[#0D3B66] flex items-center justify-center hover:bg-[#0D3B66] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="inline-block rounded-full bg-[#FAF8F4] border border-[#C9972C]/40 px-3 py-1 text-xs font-bold text-[#C9972C]">
                {selectedItem.category} · {selectedItem.location}
              </span>
              <h3
                id="gallery-modal-title"
                className="mt-2 font-display text-2xl sm:text-3xl font-extrabold text-[#111827] pr-10"
              >
                {selectedItem.title}
              </h3>

              <div className="mt-5">
                {selectedItem.beforeImage && selectedItem.afterImage ? (
                  <BeforeAfterComparison
                    beforeSrc={selectedItem.beforeImage}
                    afterSrc={selectedItem.afterImage}
                    title={selectedItem.title}
                  />
                ) : (
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-[#0D3B66]/10">
                    <Image
                      src={selectedItem.image}
                      alt={selectedItem.title}
                      fill
                      sizes="800px"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              <p className="mt-5 text-sm sm:text-base text-[#525866] leading-relaxed">
                {selectedItem.summary}
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#FAF8F4] border border-[#0D3B66]/10 p-4">
                  <p className="text-xs text-[#525866]">Structure</p>
                  <p className="mt-1 text-sm font-bold text-[#111827]">
                    {selectedItem.specs.structure}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF8F4] border border-[#0D3B66]/10 p-4">
                  <p className="text-xs text-[#525866]">Vastu Alignment</p>
                  <p className="mt-1 text-sm font-bold text-[#111827]">
                    {selectedItem.specs.vastu}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FAF8F4] border border-[#0D3B66]/10 p-4">
                  <p className="text-xs text-[#525866]">Material Finish</p>
                  <p className="mt-1 text-sm font-bold text-[#111827]">
                    {selectedItem.specs.finish}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#0D3B66]/10 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-[#525866]">
                  <span className="inline-flex items-center gap-1.5">
                    <Ruler className="w-4 h-4 text-[#C9972C]" aria-hidden="true" />
                    <strong className="text-[#111827]">
                      {selectedItem.areaSqFt.toLocaleString("en-IN")} sq.ft
                    </strong>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#C9972C]" aria-hidden="true" />
                    <span>Timeline: {selectedItem.duration}</span>
                  </span>
                </div>

                <a
                  href="#estimator"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#8C1D35] to-[#0D3B66] px-5 py-2.5 text-sm font-semibold text-white cursor-pointer"
                >
                  Estimate Similar Project
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
