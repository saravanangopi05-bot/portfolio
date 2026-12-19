"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Compass,
  Images,
  Maximize,
  X,
} from "lucide-react";
import {
  CORE_SERVICES,
  ROOM_DESIGNS,
  RoomDesignItem,
  RoomZoneId,
} from "@/data/siteData";

interface DarkServicesBandProps {
  activeRoom: RoomZoneId;
  onSelectRoom: (id: RoomZoneId) => void;
}

function RoomTiltCard({
  room,
  selected,
  onSelect,
}: {
  room: RoomDesignItem;
  selected: boolean;
  onSelect: () => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({ rx: (0.5 - py) * 8, ry: (px - 0.5) * 8 });
  };

  return (
    <div
      className="perspective-[1000px]"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMove}
      onMouseLeave={() => {
        setHovered(false);
        setTilt({ rx: 0, ry: 0 });
      }}
    >
      <div
        onClick={onSelect}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect();
          }
        }}
        style={{
          transform: hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : "rotateX(0deg) rotateY(0deg) translateY(0px)",
          transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`relative h-[320px] sm:h-[340px] rounded-[24px] overflow-hidden cursor-pointer border-2 transition-colors ${
          selected
            ? "border-[#F4B400] shadow-[0_16px_40px_rgba(244,180,0,0.28)]"
            : "border-white/10 hover:border-[#F4B400]/60"
        }`}
      >
        <Image
          src={room.image}
          alt={room.cardTitle}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08101D]/92 via-[#08101D]/25 to-transparent" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
          <span className="rounded-full bg-[#08101D]/80 border border-[#F4B400]/45 px-3 py-1 text-[11px] font-semibold text-[#F4B400] backdrop-blur-md">
            {room.name}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[#08101D]/80 border border-white/20 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-md">
            <Images className="w-3 h-3 text-[#F4B400]" aria-hidden="true" />
            {room.gallery.length} Designs
          </span>
        </div>

        <div className="absolute bottom-5 left-5 right-16">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
            {room.cardTitle}
          </h3>
          <p className="text-xs text-[#E2E8F0] mt-1">{room.vastuZone}</p>
        </div>

        <div className="absolute bottom-0 right-0 bg-[#101C2E] rounded-tl-[24px] pl-2.5 pt-2.5">
          <span
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-colors ${
              selected
                ? "bg-[#F4B400] text-[#08101D]"
                : "bg-white text-[#0D3B66] hover:bg-[#F4B400]"
            }`}
          >
            <ArrowUpRight className="w-5 h-5" aria-hidden="true" />
          </span>
        </div>
      </div>
    </div>
  );
}

export function DarkServicesBand({
  activeRoom,
  onSelectRoom,
}: DarkServicesBandProps) {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);

  const currentRoom =
    ROOM_DESIGNS.find((r) => r.id === activeRoom) || ROOM_DESIGNS[0];

  useEffect(() => {
    if (!modalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [modalOpen]);

  const handleSelectRoom = (id: RoomZoneId, openPopup = false) => {
    onSelectRoom(id);
    setPhotoIndex(0);
    if (openPopup) setModalOpen(true);
  };

  const photos = currentRoom.gallery;
  const safeIndex = photoIndex < photos.length ? photoIndex : 0;
  const activePhoto = photos[safeIndex];

  const prevPhoto = () => {
    setPhotoIndex((i) => (i - 1 + photos.length) % photos.length);
  };
  const nextPhoto = () => {
    setPhotoIndex((i) => (i + 1) % photos.length);
  };

  return (
    <section id="services" className="bg-[#FAF8F4]">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-6">
        <div className="rounded-[32px] bg-[#101C2E] text-white px-5 sm:px-10 py-14 sm:py-20 shadow-[0_24px_70px_rgba(8,16,29,0.2)]">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#F4B400]">
                  Services & 3D Room Designs
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
                  Bedroom, Bathroom, Living Room & Modular Kitchen
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[#CBD5E1] max-w-md">
                Click any room card below to browse 5 curated interior designs per room, Vastu zoning, and turnkey inclusions.
              </p>
            </div>

            {/* All 4 Room Designs with Photos */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {ROOM_DESIGNS.map((room) => (
                <RoomTiltCard
                  key={room.id}
                  room={room}
                  selected={room.id === currentRoom.id}
                  onSelect={() => handleSelectRoom(room.id, true)}
                />
              ))}
            </div>

            {/* Active Room 5-Photo Showcase Details */}
            <div
              id="rooms"
              className="mt-10 rounded-3xl border border-white/12 bg-[#0A1322]/85 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-6 space-y-3">
                  <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/15 bg-[#08101D]">
                    <Image
                      src={activePhoto.src}
                      alt={`${currentRoom.name} - ${activePhoto.title}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover transition-opacity duration-300"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08101D]/85 via-transparent to-[#08101D]/30" />

                    <div className="absolute top-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08101D]/85 border border-[#F4B400]/45 px-3 py-1 text-xs font-semibold text-[#F4B400]">
                          <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                          {currentRoom.vastuZone}
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#08101D]/85 border border-white/20 px-3 py-1 text-xs text-white">
                          <Maximize className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
                          {currentRoom.dimensions}
                        </span>
                      </div>
                      <span className="rounded-full bg-[#08101D]/85 border border-white/20 px-2.5 py-1 text-xs font-mono font-semibold text-white">
                        {safeIndex + 1} / {photos.length}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={prevPhoto}
                      aria-label={`Previous ${currentRoom.name} design`}
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#08101D]/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#08101D] transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={nextPhoto}
                      aria-label={`Next ${currentRoom.name} design`}
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-[#08101D]/75 border border-white/25 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#08101D] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#F4B400]">
                          {activePhoto.styleTag}
                        </span>
                        <p className="font-display text-sm sm:text-base font-bold text-white leading-tight">
                          {activePhoto.title}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* 5-Thumbnail Picker Strip */}
                  <div
                    role="listbox"
                    aria-label={`${currentRoom.name} 5 interior variations`}
                    className="grid grid-cols-5 gap-2"
                  >
                    {photos.map((photo, idx) => {
                      const isActive = idx === safeIndex;
                      return (
                        <button
                          key={photo.src}
                          type="button"
                          role="option"
                          onClick={() => setPhotoIndex(idx)}
                          aria-label={`View ${currentRoom.name} design ${idx + 1}: ${photo.title}`}
                          aria-selected={isActive}
                          className={`group relative aspect-video w-full rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                            isActive
                              ? "border-[#F4B400] ring-2 ring-[#F4B400]/35 scale-[1.02]"
                              : "border-white/15 opacity-70 hover:opacity-100 hover:border-white/45"
                          }`}
                        >
                          <Image
                            src={photo.src}
                            alt={photo.title}
                            fill
                            sizes="120px"
                            className="object-cover"
                          />
                          <span className="absolute bottom-1 right-1 rounded bg-[#08101D]/80 px-1 py-0.5 text-[9px] font-bold text-white">
                            {idx + 1}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#F4B400]">
                      {currentRoom.name} · {currentRoom.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {currentRoom.headline}
                  </h3>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    {currentRoom.description}
                  </p>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentRoom.finishes.map((f) => (
                      <span
                        key={f.name}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-[#E2E8F0]"
                      >
                        <span
                          className="w-3 h-3 rounded-full border border-white/40"
                          style={{ backgroundColor: f.swatch }}
                        />
                        {f.name}
                      </span>
                    ))}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-3 border-t border-white/10">
                    {currentRoom.inclusions.map((inc) => (
                      <li
                        key={inc}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[#F1F5F9]"
                      >
                        <Check
                          className="w-4 h-4 text-[#F4B400] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Core Turnkey Construction Services Grid */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {CORE_SERVICES.map((srv) => (
                <div
                  key={srv.id}
                  className="group rounded-2xl border border-white/12 bg-[#0A1322]/70 overflow-hidden hover:border-[#F4B400]/55 transition-colors flex flex-col"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden">
                    <Image
                      src={srv.image}
                      alt={srv.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A1322] via-transparent to-transparent" />
                    <span className="absolute top-3 left-3 rounded-full bg-[#08101D]/85 border border-[#F4B400]/45 px-2.5 py-0.5 text-[11px] font-bold text-[#F4B400]">
                      {srv.number}
                    </span>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white leading-snug">
                        {srv.title}
                      </h3>
                      <p className="mt-2 text-xs text-[#CBD5E1] leading-relaxed">
                        {srv.description}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/10">
                      {srv.highlights.map((h) => (
                        <span
                          key={h}
                          className="rounded-md bg-white/8 px-2 py-0.5 text-[10px] font-medium text-[#E2E8F0]"
                        >
                          {h}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10 flex justify-center">
              <a
                href="#estimator"
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-xs sm:text-sm text-[#E2E8F0] hover:border-[#F4B400]/60 transition-colors cursor-pointer"
              >
                <span>Need more architectural or interior services based on your demand?</span>
                <span className="font-semibold text-[#F4B400]">Contact us</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="py-10 sm:py-12 overflow-hidden select-none border-b border-[#0D3B66]/10"
      >
        <div className="animate-tsc-marquee items-center gap-8">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex items-center gap-8 font-display text-5xl sm:text-7xl font-extrabold tracking-tight"
            >
              <span className="text-outline-arch">Living Room</span>
              <span className="text-[#C9972C]">+</span>
              <span className="text-outline-arch">Kitchen</span>
              <span className="text-[#C9972C]">+</span>
              <span className="text-outline-arch">Bedroom</span>
              <span className="text-[#C9972C]">+</span>
              <span className="text-outline-arch">Bathroom</span>
              <span className="text-[#C9972C]">+</span>
              <span className="text-outline-arch">3D Elevation</span>
              <span className="text-[#C9972C]">+</span>
            </div>
          ))}
        </div>
      </div>

      {/* 5-Design Room Showcase Popup Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="room-5-designs-modal-title"
            className="fixed inset-0 z-50 bg-[#08101D]/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#101C2E] border border-white/15 p-5 sm:p-8 text-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close room 5-design gallery"
                className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 rounded-full border border-white/20 bg-[#08101D]/80 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#08101D] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Top Room Switcher Tabs */}
              <div className="flex flex-wrap items-center gap-2 pr-12">
                {ROOM_DESIGNS.map((room) => {
                  const isSelected = room.id === currentRoom.id;
                  return (
                    <button
                      key={room.id}
                      type="button"
                      onClick={() => handleSelectRoom(room.id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                        isSelected
                          ? "bg-[#F4B400] text-[#08101D]"
                          : "bg-white/10 text-[#CBD5E1] hover:bg-white/20"
                      }`}
                    >
                      {room.name} ({room.gallery.length})
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h3
                    id="room-5-designs-modal-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold text-white"
                  >
                    {currentRoom.cardTitle} — 5 Designs
                  </h3>
                  <p className="text-xs sm:text-sm text-[#CBD5E1] mt-1">
                    {currentRoom.vastuZone} · {currentRoom.dimensions}
                  </p>
                </div>
                <span className="rounded-full bg-[#08101D] border border-[#F4B400]/45 px-3 py-1 text-xs font-mono font-bold text-[#F4B400]">
                  Design {safeIndex + 1} / {photos.length}
                </span>
              </div>

              {/* Large Active Design Photo */}
              <div className="mt-5 relative aspect-video w-full rounded-2xl overflow-hidden border border-white/15 bg-[#08101D]">
                <Image
                  src={activePhoto.src}
                  alt={`${currentRoom.name} - ${activePhoto.title}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08101D]/80 via-transparent to-transparent" />

                <button
                  type="button"
                  onClick={prevPhoto}
                  aria-label="Previous design"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#08101D]/80 border border-white/25 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#08101D] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextPhoto}
                  aria-label="Next design"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#08101D]/80 border border-white/25 text-white flex items-center justify-center hover:bg-[#F4B400] hover:text-[#08101D] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#F4B400]">
                    {activePhoto.styleTag}
                  </span>
                  <p className="font-display text-lg sm:text-xl font-bold text-white">
                    {activePhoto.title}
                  </p>
                </div>
              </div>

              {/* All 5 Design Cards */}
              <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
                {photos.map((photo, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      onClick={() => setPhotoIndex(idx)}
                      className={`group text-left rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#0A1322] ${
                        isActive
                          ? "border-[#F4B400] ring-2 ring-[#F4B400]/35"
                          : "border-white/15 opacity-80 hover:opacity-100 hover:border-white/40"
                      }`}
                    >
                      <div className="relative aspect-video w-full overflow-hidden">
                        <Image
                          src={photo.src}
                          alt={photo.title}
                          fill
                          sizes="200px"
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-1.5 left-1.5 rounded bg-[#08101D]/85 px-1.5 py-0.5 text-[10px] font-bold text-[#F4B400]">
                          0{idx + 1}
                        </span>
                      </div>
                      <div className="p-2">
                        <p className="text-[11px] font-bold text-white line-clamp-1">
                          {photo.title}
                        </p>
                        <p className="text-[10px] text-[#CBD5E1] line-clamp-1">
                          {photo.styleTag}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-6 pt-4 border-t border-white/12 flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#CBD5E1]">
                  {currentRoom.headline}
                </p>
                <a
                  href="#estimator"
                  onClick={() => setModalOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#F4B400] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#08101D] hover:brightness-105 transition-all cursor-pointer"
                >
                  <span>Get Quote for {currentRoom.name}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
