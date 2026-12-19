"use client";

import React, { useState } from "react";
import { ClonedHeroWalkthrough } from "@/components/sections/ClonedHeroWalkthrough";
import { AboutTrustSection } from "@/components/sections/AboutTrustSection";
import { DarkServicesBand } from "@/components/sections/DarkServicesBand";
import { StickyProcessLayers } from "@/components/sections/StickyProcessLayers";
import { ProjectGallerySection } from "@/components/sections/ProjectGallerySection";
import { PackagesAndEstimator } from "@/components/sections/PackagesAndEstimator";
import type { RoomZoneId } from "@/data/siteData";

export function HomeExperience() {
  const [selectedRoom, setSelectedRoom] = useState<RoomZoneId>("living");

  return (
    <main className="flex-1">
      <ClonedHeroWalkthrough />
      <AboutTrustSection />
      <DarkServicesBand
        activeRoom={selectedRoom}
        onSelectRoom={setSelectedRoom}
      />
      <StickyProcessLayers />
      <ProjectGallerySection />
      <PackagesAndEstimator />
    </main>
  );
}
