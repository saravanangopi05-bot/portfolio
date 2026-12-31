import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Clock, Compass, MapPin, Phone } from "lucide-react";
import { BUSINESS_INFO } from "@/data/siteData";
import { getSiteUrl, THENI_SERVICE_AREAS } from "@/data/seoData";
import { BrandLogo } from "@/components/ui/BrandLogo";

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  title: "Construction & Architects Serving All Over Theni District",
  description:
    "Explore house construction, 2D/3D Vastu planning, modular interiors & commercial builds across Seelayampatti, Theni Town, Allinagaram, Bodinayakanur, Periyakulam, Chinnamanur, Uthamapalayam, Cumbum, Andipatti & Veerapandi.",
  alternates: {
    canonical: "/areas",
  },
  openGraph: {
    title: "Theni District Service Areas | Theni Saravana Construction",
    description:
      "Turnkey construction & architectural consultancy across every major town in Theni District from our Seelayampatti HQ.",
    url: `${siteUrl}/areas`,
  },
};

export default function ServiceAreasIndexPage() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      {
        "@type": "ListItem",
        position: 2,
        name: "Theni District Service Areas",
        item: `${siteUrl}/areas`,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <header className="border-b border-[#0D3B66]/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" aria-label="Return to Theni Saravana Construction Home">
            <BrandLogo variant="lightHeader" />
          </Link>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D3B66] hover:text-[#C9972C]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Back to 3D Home Walkthrough</span>
            </Link>
            <a
              href={`tel:+${BUSINESS_INFO.phonePrimaryRaw}`}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0D3B66] px-4 py-2 text-xs font-bold text-white hover:brightness-110"
            >
              <Phone className="w-3.5 h-3.5 text-[#F4B400]" aria-hidden="true" />
              <span>{BUSINESS_INFO.phonePrimary}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#C9972C]">
            <Compass className="w-4 h-4" aria-hidden="true" />
            <span>Theni District Construction Coverage</span>
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111827]">
            Turnkey Home & Commercial Construction Across All of Theni District
          </h1>
          <p className="text-base text-[#525866] leading-relaxed">
            Our head office is located at{" "}
            <strong className="text-[#111827]">{BUSINESS_INFO.address.full}</strong>.
            From Seelayampatti, our civil engineers (led by{" "}
            <strong className="text-[#111827]">Er. R. Gopi, B.E</strong>) and
            architectural consultant (<strong className="text-[#111827]">Ar. D. Shine, B.Arch</strong>)
            conduct free initial site visits and manage turnkey construction across every town listed below.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-xs text-[#525866]">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#C9972C]" aria-hidden="true" />
              {BUSINESS_INFO.hours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#C9972C]" aria-hidden="true" />
              Head Office: Seelayampatti (625515)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {THENI_SERVICE_AREAS.map((area) => (
            <article
              key={area.slug}
              className="rounded-3xl bg-white border border-[#0D3B66]/12 p-6 sm:p-7 shadow-xs flex flex-col justify-between gap-5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[#FAF8F4] border border-[#C9972C]/45 px-3 py-1 text-xs font-bold text-[#C9972C]">
                    PIN {area.pincode} · {area.distanceFromHq}
                  </span>
                  <span className="text-xs font-semibold text-[#525866]">
                    {area.tamilName}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-2xl font-extrabold text-[#111827]">
                  {area.name}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#0D3B66]">
                  {area.zoneFocus}
                </p>
                <p className="mt-3 text-sm text-[#525866] leading-relaxed">
                  {area.soilAndEngineeringNote}
                </p>
              </div>

              <div className="pt-4 border-t border-[#0D3B66]/10 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#525866]">
                  Popular: <strong className="text-[#111827]">{area.popularBuilds[0]}</strong>
                </span>
                <Link
                  href={`/areas/${area.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#0D3B66] px-4 py-2 text-xs font-bold text-white hover:bg-[#C9972C] transition-colors"
                >
                  <span>View {area.name} Details</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
