"use client";

import React from "react";
import { ArrowUp } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";

export function FloatingActions() {
  const whatsappHref = `https://wa.me/${BUSINESS_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.brandName}, I would like to discuss a construction / 3D house / interior project in Theni.`
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
      <a
        href="#top"
        aria-label="Scroll to top"
        className="w-10 h-10 rounded-full bg-white border border-[#0D3B66]/15 text-[#0D3B66] flex items-center justify-center shadow-md hover:bg-[#0D3B66] hover:text-white transition-colors cursor-pointer"
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
      </a>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Theni Saravana Construction"
        className="w-13 h-13 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-[0_8px_28px_rgba(37,211,102,0.45)] hover:scale-105 transition-transform cursor-pointer"
      >
        <svg
          viewBox="0 0 32 32"
          fill="currentColor"
          className="w-7 h-7"
          aria-hidden="true"
        >
          <path d="M16.01 3.2C8.94 3.2 3.2 8.94 3.2 16c0 2.26.59 4.46 1.72 6.4L3.1 28.8l6.58-1.73A12.75 12.75 0 0 0 16 28.8c7.07 0 12.8-5.74 12.8-12.8S23.07 3.2 16.01 3.2zm0 23.43c-2.06 0-4.08-.56-5.84-1.61l-.42-.25-3.9 1.02 1.04-3.8-.27-.44A10.56 10.56 0 0 1 5.38 16c0-5.86 4.77-10.62 10.63-10.62 5.86 0 10.62 4.76 10.62 10.62 0 5.86-4.76 10.63-10.62 10.63zm5.83-7.96c-.32-.16-1.89-.93-2.18-1.04-.29-.11-.5-.16-.72.16-.21.32-.82 1.04-1.01 1.25-.19.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66 0 1.57 1.15 3.09 1.31 3.3.16.21 2.25 3.44 5.46 4.82.76.33 1.36.53 1.82.67.77.24 1.47.21 2.02.13.62-.09 1.89-.77 2.16-1.52.27-.75.27-1.39.19-1.52-.08-.13-.29-.21-.61-.37z" />
        </svg>
      </a>
    </div>
  );
}
