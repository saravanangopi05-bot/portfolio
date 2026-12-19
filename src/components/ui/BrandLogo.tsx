import React from "react";
import Image from "next/image";

interface BrandLogoProps {
  className?: string;
  variant?: "lightHeader" | "darkFooter";
}

export function BrandLogo({
  className = "",
  variant = "lightHeader",
}: BrandLogoProps) {
  if (variant === "darkFooter") {
    return (
      <div
        className={`inline-flex items-center justify-center rounded-2xl bg-[#F6F3EC] px-5 py-3.5 shadow-lg ${className}`}
      >
        <div className="relative w-40 sm:w-44 aspect-[800/614] shrink-0">
          <Image
            src="/logo.webp"
            alt="Theni Saravana Construction - You Dream It, We Built It!"
            fill
            sizes="176px"
            className="object-contain object-center"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center ${className}`}>
      <div className="relative w-24 sm:w-28 aspect-[800/614] shrink-0">
        <Image
          src="/logo.webp"
          alt="Theni Saravana Construction - You Dream It, We Built It!"
          fill
          sizes="112px"
          className="object-contain object-center"
          priority
        />
      </div>
    </div>
  );
}
