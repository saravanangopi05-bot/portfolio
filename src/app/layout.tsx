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
import { BUSINESS_INFO } from "@/data/siteData";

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

export const metadata: Metadata = {
  title:
    "Theni Saravana Construction | 3D Finished Homes, Interiors & Turnkey Builders in Theni",
  description:
    "You Dream It, We Built It! Modern Architectural Consultancy & Turnkey Construction Experts in Seelayampatti, Theni 625515. Explore our 3D villa walkthrough, Living Room, Bedroom, Kitchen & Bathroom designs.",
  keywords: [
    "Construction company in Theni",
    "Architects in Seelayampatti",
    "Theni Saravana Construction",
    "3D House Design Theni",
    "Modular Kitchen Bedroom Living Room Theni",
    "Turnkey villa builders Theni",
  ],
  openGraph: {
    title:
      "Theni Saravana Construction | 3D Finished Homes & Interiors in Theni",
    description:
      "You Dream It, We Built It! Building Trust with Quality, Honesty, and Value in Seelayampatti, Theni.",
    type: "website",
    locale: "en_IN",
  },
};

const jsonLdSchema = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "GeneralContractor"],
  name: BUSINESS_INFO.brandName,
  slogan: BUSINESS_INFO.slogan,
  telephone: BUSINESS_INFO.phonePrimary,
  email: BUSINESS_INFO.email,
  description:
    "Modern Architectural Consultancy & Turnkey Construction Experts in Theni offering 2D/3D floor plans, Vastu-compliant structural designs, turnkey villas, commercial complexes, modular interiors (Living, Bedroom, Kitchen, Bathroom), and structural renovation.",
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
  areaServed: [
    { "@type": "City", name: "Seelayampatti" },
    { "@type": "AdministrativeArea", name: "Theni District" },
  ],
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
  hasMap: BUSINESS_INFO.mapsQueryUrl,
  knowsAbout: [
    "Architectural Planning & Consulting",
    "3D Finished House Modeling & Elevations",
    "Living Room, Bedroom, Kitchen & Bathroom Interior Design",
    "Residential & Commercial Turnkey Construction",
    "Renovation & Real Estate Consulting",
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
      </head>
      <body className="min-h-full flex flex-col bg-[#FAF8F4] text-[#111827] selection:bg-[#F4B400]/30 selection:text-[#0D3B66]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
        <SmoothScrollProvider>
          {children}
          <FloatingActions />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
