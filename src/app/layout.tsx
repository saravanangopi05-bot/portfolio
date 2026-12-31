import type { Metadata } from "next";
import {
  Bricolage_Grotesque,
  Cormorant_Garamond,
  DM_Sans,
  Montserrat,
  Playfair_Display,
} from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { BUSINESS_INFO, CONSTRUCTION_PACKAGES, CORE_SERVICES } from "@/data/siteData";
import { getSiteUrl, THENI_SERVICE_AREAS } from "@/data/seoData";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const SITE_URL = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Theni Saravana Construction | Best Builders, Architects & Turnkey Homes Across Theni District",
    template: "%s | Theni Saravana Construction",
  },
  description:
    "Best construction company & architectural consultancy serving all of Theni District from Seelayampatti (625515): Theni Town, Bodinayakanur, Periyakulam, Chinnamanur, Uthamapalayam, Cumbum & Andipatti. Turnkey homes from ₹1,850/sq.ft, 2D/3D Vastu plans & modular interiors.",
  keywords: [
    "Construction company in Theni",
    "Best builders in Theni District",
    "Architects in Seelayampatti",
    "House construction cost in Theni",
    "Theni Saravana Construction",
    "Builders in Bodinayakanur Periyakulam Cumbum Chinnamanur",
    "3D House Elevation Design Theni",
    "Modular Kitchen & Bedroom Interiors Theni",
    "Turnkey villa contractors Tamil Nadu 625515",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "Construction & Architecture",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: BUSINESS_INFO.brandName,
    title:
      "Theni Saravana Construction | Turnkey Builders & 3D Architects Across Theni District",
    description:
      "You Dream It, We Built It! Turnkey villas, commercial buildings, Vastu 2D/3D plans & modular interiors across Seelayampatti, Theni, Bodinayakanur, Periyakulam, Chinnamanur, Uthamapalayam, Cumbum & Andipatti.",
    images: [
      {
        url: "/images/villa-seelayampatti.jpg",
        width: 1344,
        height: 756,
        alt: "Turnkey villa elevation built by Theni Saravana Construction in Theni District",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Theni Saravana Construction | Turnkey Builders & Architects in Theni District",
    description:
      "2D/3D Vastu planning, residential & commercial construction from ₹1,850/sq.ft, and modular room interiors across all towns in Theni District.",
    images: ["/images/villa-seelayampatti.jpg"],
  },
};

const jsonLdGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["HomeAndConstructionBusiness", "GeneralContractor"],
      "@id": `${SITE_URL}/#organization`,
      name: BUSINESS_INFO.brandName,
      alternateName: ["TS Construction Theni", "Saravana Construction Seelayampatti"],
      url: SITE_URL,
      logo: `${SITE_URL}/logo.webp`,
      image: [
        `${SITE_URL}/images/villa-seelayampatti.jpg`,
        `${SITE_URL}/images/elev-villa-dusk.jpg`,
        `${SITE_URL}/images/room-living.jpg`,
        `${SITE_URL}/images/room-kitchen.jpg`,
      ],
      slogan: BUSINESS_INFO.slogan,
      telephone: [BUSINESS_INFO.phonePrimary, BUSINESS_INFO.phoneSecondary],
      email: BUSINESS_INFO.email,
      priceRange: "₹1,850 – ₹2,850 per sq.ft",
      currenciesAccepted: "INR",
      paymentAccepted: "Bank Transfer, Cheque, Stage-wise Construction Milestones",
      description:
        "Modern Architectural Consultancy & Turnkey Construction Experts serving all of Theni District from Seelayampatti (625515): 2D/3D floor plans, Vastu structural designs, turnkey villas, commercial complexes, modular interiors (Living, Bedroom, Kitchen, Bathroom), and structural renovation.",
      address: {
        "@type": "PostalAddress",
        streetAddress: BUSINESS_INFO.address.street,
        addressLocality: BUSINESS_INFO.address.city,
        addressRegion: BUSINESS_INFO.address.state,
        postalCode: BUSINESS_INFO.address.postalCode,
        addressCountry: BUSINESS_INFO.address.country,
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: BUSINESS_INFO.geo.latitude,
        longitude: BUSINESS_INFO.geo.longitude,
      },
      hasMap: BUSINESS_INFO.mapsQueryUrl,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
          ],
          opens: "10:00",
          closes: "19:00",
        },
      ],
      areaServed: [
        {
          "@type": "AdministrativeArea",
          name: "Theni District, Tamil Nadu",
        },
        ...THENI_SERVICE_AREAS.map((area) => ({
          "@type": "City",
          name: `${area.name}, Theni District`,
          postalCode: area.pincode,
        })),
      ],
      employee: [
        {
          "@type": "Person",
          name: "Er. R. Gopi",
          jobTitle: "B.E Civil Engineer",
          telephone: BUSINESS_INFO.phonePrimary,
        },
        {
          "@type": "Person",
          name: "Ar. D. Shine",
          jobTitle: "Architecture Consultant (B.Arch)",
        },
        {
          "@type": "Person",
          name: "V. Rajendran",
          jobTitle: "Project Coordinator",
          telephone: BUSINESS_INFO.phoneSecondary,
        },
      ],
      sameAs: [
        BUSINESS_INFO.mapsQueryUrl,
        "https://github.com/saravanangopi05-bot/portfolio",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Construction Services & Turnkey Packages in Theni District",
        itemListElement: [
          ...CORE_SERVICES.map((srv) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: srv.title,
              description: srv.description,
              areaServed: "Theni District, Tamil Nadu",
            },
          })),
          ...CONSTRUCTION_PACKAGES.map((pkg) => ({
            "@type": "Offer",
            name: `${pkg.name} Construction Package`,
            description: `${pkg.subtitle} — Ground floor from ₹${pkg.groundFloorRate}/sq.ft, First floor from ₹${pkg.firstFloorRate}/sq.ft`,
            priceCurrency: "INR",
            price: String(pkg.groundFloorRate),
            unitText: "sq.ft",
          })),
        ],
      },
      knowsAbout: [
        "Architectural Planning & Consulting in Theni",
        "3D House Elevation Modeling",
        "Vastu-Compliant Residential Villas",
        "Modular Kitchen, Bedroom, Living Room & Bathroom Interior Design",
        "Commercial Showroom & Complex Construction in Theni District",
        "Structural Waterproofing & Home Renovation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: BUSINESS_INFO.brandName,
      description: BUSINESS_INFO.tagline,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${cormorant.variable} ${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <head>
        <link rel="preload" as="image" href="/frames/f001.webp" />
        <link rel="alternate" type="text/plain" title="AI & LLM Site Overview" href="/llms.txt" />
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F4] text-[#111827] selection:bg-[#F4B400]/30 selection:text-[#0D3B66]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdGraph) }}
        />
        <SmoothScrollProvider>
          {children}
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
