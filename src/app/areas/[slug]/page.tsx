import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  MapPin,
  MessageSquare,
  Phone,
} from "lucide-react";
import {
  BUSINESS_INFO,
  CONSTRUCTION_PACKAGES,
  CORE_SERVICES,
} from "@/data/siteData";
import {
  getSiteUrl,
  PACKAGE_COMPARISON_ROWS,
  THENI_SERVICE_AREAS,
} from "@/data/seoData";
import { BrandLogo } from "@/components/ui/BrandLogo";

export function generateStaticParams() {
  return THENI_SERVICE_AREAS.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = THENI_SERVICE_AREAS.find((a) => a.slug === slug);
  if (!area) {
    return { title: "Service Area Not Found" };
  }

  return {
    title: `${area.headline} (${area.pincode})`,
    description: `${area.intro} Turnkey house construction from ₹1,850/sq.ft, 2D/3D Vastu planning, modular kitchens & renovations across ${area.name}, Theni District.`,
    alternates: {
      canonical: `/areas/${area.slug}`,
    },
    openGraph: {
      title: `${area.headline} | Theni Saravana Construction`,
      description: area.intro,
      url: `${getSiteUrl()}/areas/${area.slug}`,
      images: [
        {
          url: "/images/villa-seelayampatti.jpg",
          width: 1344,
          height: 756,
          alt: `${area.name} architectural villa construction by Theni Saravana Construction`,
        },
      ],
    },
  };
}

export default async function DistrictAreaDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = THENI_SERVICE_AREAS.find((a) => a.slug === slug);

  if (!area) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const whatsappHref = `https://wa.me/${BUSINESS_INFO.phonePrimaryRaw}?text=${encodeURIComponent(
    `Hello ${BUSINESS_INFO.brandName}, I am planning a construction / architectural project in ${area.name} (${area.pincode}), Theni District and would like a free site consultation.`
  )}`;

  const areaSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: "Service Areas",
            item: `${siteUrl}/areas`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: area.name,
            item: `${siteUrl}/areas/${area.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: `Turnkey House Construction & Architectural Planning in ${area.name}`,
        provider: { "@id": `${siteUrl}/#organization` },
        serviceType: "Architectural Planning, Turnkey Construction & Modular Interiors",
        areaServed: {
          "@type": "City",
          name: `${area.name}, Theni District, Tamil Nadu`,
          postalCode: area.pincode,
        },
        description: `${area.intro} ${area.soilAndEngineeringNote}`,
        offers: CONSTRUCTION_PACKAGES.map((pkg) => ({
          "@type": "Offer",
          name: `${pkg.name} in ${area.name}`,
          priceCurrency: "INR",
          price: String(pkg.groundFloorRate),
          unitText: "sq.ft",
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(areaSchema) }}
      />

      <header className="border-b border-[#0D3B66]/10 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" aria-label="Return to Home">
            <BrandLogo variant="lightHeader" />
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/areas"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0D3B66] hover:text-[#C9972C]"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Theni District Areas</span>
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-4 py-2 text-xs font-bold text-[#08101D] hover:brightness-95"
            >
              <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
              <span>WhatsApp Quote</span>
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
        <nav aria-label="Breadcrumb" className="text-xs text-[#525866] flex items-center gap-2">
          <Link href="/" className="hover:text-[#0D3B66]">
            Home
          </Link>
          <span>/</span>
          <Link href="/areas" className="hover:text-[#0D3B66]">
            Theni District Areas
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#0D3B66]">{area.name}</span>
        </nav>

        <section className="rounded-3xl bg-[#101C2E] text-white p-7 sm:p-10 shadow-xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#F4B400]">
            <MapPin className="w-4 h-4" aria-hidden="true" />
            <span>
              {area.name} ({area.tamilName}) · PIN {area.pincode} · {area.distanceFromHq}
            </span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-extrabold leading-tight text-white">
            {area.headline}
          </h1>

          <p className="mt-4 text-sm sm:text-base text-[#CBD5E1] max-w-3xl leading-relaxed">
            {area.intro}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={`tel:+${BUSINESS_INFO.phonePrimaryRaw}`}
              className="inline-flex items-center gap-2 rounded-full bg-[#F4B400] px-6 py-3 text-sm font-bold text-[#08101D] hover:brightness-105"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Er. R. Gopi ({BUSINESS_INFO.phonePrimary})</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
            >
              <MessageSquare className="w-4 h-4 text-[#F4B400]" aria-hidden="true" />
              <span>WhatsApp {area.name} Plot Visit</span>
            </a>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl bg-white border border-[#0D3B66]/12 p-6 sm:p-8 shadow-xs space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#C9972C]">
                <Compass className="w-4 h-4" aria-hidden="true" />
                <span>Local Site & Soil Engineering Note</span>
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#111827]">
                {area.zoneFocus}
              </h2>
              <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                {area.soilAndEngineeringNote}
              </p>

              <div className="pt-3 border-t border-[#0D3B66]/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0D3B66] mb-2">
                  Nearby Belts & Landmarks Covered
                </p>
                <div className="flex flex-wrap gap-2">
                  {area.landmarks.map((lm) => (
                    <span
                      key={lm}
                      className="rounded-full bg-[#FAF8F4] border border-[#0D3B66]/12 px-3 py-1 text-xs font-medium text-[#111827]"
                    >
                      {lm}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#0D3B66]/12 p-6 sm:p-8 shadow-xs">
              <h2 className="font-display text-xl font-extrabold text-[#111827] mb-4">
                Turnkey Construction Rates in {area.name}
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-[#0D3B66]/15 text-[#0D3B66]">
                      <th className="py-2 pr-3">Specification</th>
                      <th className="py-2 px-3">Essential</th>
                      <th className="py-2 px-3">Signature</th>
                      <th className="py-2 pl-3">Luxury</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0D3B66]/10">
                    {PACKAGE_COMPARISON_ROWS.slice(0, 4).map((r) => (
                      <tr key={r.feature}>
                        <th scope="row" className="py-2.5 pr-3 font-semibold text-[#111827]">
                          {r.feature}
                        </th>
                        <td className="py-2.5 px-3 text-[#525866]">{r.basic}</td>
                        <td className="py-2.5 px-3 font-semibold text-[#0D3B66]">{r.standard}</td>
                        <td className="py-2.5 pl-3 text-[#525866]">{r.luxury}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl bg-white border border-[#0D3B66]/12 p-6 sm:p-7 shadow-xs space-y-4">
              <h2 className="font-display text-xl font-extrabold text-[#111827]">
                Popular Projects in {area.name}
              </h2>
              <ul className="space-y-2.5">
                {area.popularBuilds.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#111827]">
                    <Check className="w-4 h-4 text-[#C9972C] shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4 border-t border-[#0D3B66]/10 space-y-2 text-xs text-[#525866]">
                <p className="font-bold text-[#0D3B66]">
                  Serving From Head Office (No Branch Claim):
                </p>
                <p>{BUSINESS_INFO.address.full}</p>
                <p className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#C9972C]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.hours}</span>
                </p>
              </div>
            </div>

            <div className="rounded-3xl bg-[#0D3B66] text-white p-6 space-y-3">
              <h3 className="font-display text-lg font-bold">
                All Services Available in {area.name}
              </h3>
              <ul className="space-y-2 text-xs text-[#E2E8F0]">
                {CORE_SERVICES.map((srv) => (
                  <li key={srv.id} className="flex items-center gap-2">
                    <span className="text-[#F4B400] font-bold">{srv.number}</span>
                    <span>{srv.title}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/#estimator"
                className="mt-2 inline-flex items-center gap-1.5 text-xs font-bold text-[#F4B400] hover:underline"
              >
                <span>Open Interactive Sq.Ft Cost Calculator</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>

        <section className="pt-6 border-t border-[#0D3B66]/10">
          <h2 className="font-display text-lg font-bold text-[#111827] mb-3">
            Other Towns Served in Theni District
          </h2>
          <div className="flex flex-wrap gap-2">
            {THENI_SERVICE_AREAS.filter((other) => other.slug !== area.slug).map(
              (other) => (
                <Link
                  key={other.slug}
                  href={`/areas/${other.slug}`}
                  className="rounded-full bg-white border border-[#0D3B66]/15 px-3.5 py-1.5 text-xs font-semibold text-[#0D3B66] hover:border-[#C9972C] hover:text-[#C9972C] transition-colors"
                >
                  {other.name}
                </Link>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
