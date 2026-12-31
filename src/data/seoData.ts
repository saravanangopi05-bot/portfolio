import { BUSINESS_INFO } from "@/data/siteData";

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "https://theni-saravana-construction.vercel.app";
}

export interface DistrictServiceArea {
  slug: string;
  name: string;
  tamilName: string;
  pincode: string;
  distanceFromHq: string;
  zoneFocus: string;
  soilAndEngineeringNote: string;
  popularBuilds: string[];
  landmarks: string[];
  headline: string;
  intro: string;
}

export const THENI_SERVICE_AREAS: DistrictServiceArea[] = [
  {
    slug: "seelayampatti",
    name: "Seelayampatti",
    tamilName: "சீலையம்பட்டி",
    pincode: "625515",
    distanceFromHq: "Office HQ (0 km)",
    zoneFocus: "Headquarters & Primary Turnkey Zone",
    soilAndEngineeringNote:
      "Mixed red gravelly soil and firm hard-strata pockets along Seelayampatti Main Road allow cost-effective isolated footings (typically 5'–6' depth) with anti-termite treatment and damp-proof plinth beams.",
    popularBuilds: [
      "G+1 Vastu Independent Villas",
      "Main Road Retail & Consultancy Blocks",
      "Full Structural Remodeling & Elevation Upgrades",
    ],
    landmarks: [
      "Near Dr. Ambedkar Statue",
      "Seelayampatti Main Road Bus Stand",
      "SH-228 Chinnamanur Corridor",
    ],
    headline: "Builders, Civil Engineers & Architects in Seelayampatti, Theni",
    intro:
      "Our head office operates directly on Main Road near Dr. Ambedkar Statue & Bus Stand, Seelayampatti (625515), enabling daily morning and evening site supervision, material inspection, and fast in-person blueprint consultations.",
  },
  {
    slug: "theni-town",
    name: "Theni Main Town & NRT Nagar",
    tamilName: "தேனி நகர் & NRT நகர்",
    pincode: "625531",
    distanceFromHq: "9 km from HQ",
    zoneFocus: "Urban Residences & Commercial Showrooms",
    soilAndEngineeringNote:
      "Urban 30×40 and 40×60 plots around NRT Nagar, Bungalowmedu, and Periyakulam Road require compact setback optimization, rainwater harvesting sumps, and high-load RCC framing for G+1 and G+2 elevations.",
    popularBuilds: [
      "Urban 30×40 Duplex Houses",
      "Ground-Floor Shops + First-Floor Residences",
      "Modular Kitchens & Contemporary Living Interiors",
    ],
    landmarks: ["NRT Nagar", "Theni New Bus Stand", "Bungalowmedu", "Madurai Road"],
    headline: "Turnkey Home Builders & 3D Architects in Theni Main Town & NRT Nagar",
    intro:
      "From plot survey and municipal approval drawings to modular interiors and turnkey handover, our Seelayampatti engineering desk executes residential villas and commercial buildings across Theni Town and NRT Nagar.",
  },
  {
    slug: "allinagaram",
    name: "Allinagaram",
    tamilName: "அல்லிநகரம்",
    pincode: "625531",
    distanceFromHq: "11 km from HQ",
    zoneFocus: "Residential Layouts & Villa Remodels",
    soilAndEngineeringNote:
      "Developing residential layouts around Allinagaram benefit from elevated plinth design, double-coat sunken slab waterproofing, and cross-ventilated Vastu courtyards suited to Theni's warm summer climate.",
    popularBuilds: [
      "3BHK & 4BHK Family Villas",
      "20-Year-Old House Facade Renovations",
      "Double-Height Fluted Teak Living Halls",
    ],
    landmarks: ["Allinagaram Municipality", "Unjampatti Road", "Kottur Bypass"],
    headline: "Residential Construction & Renovation Experts in Allinagaram, Theni",
    intro:
      "We serve homeowners across Allinagaram with complete turnkey new construction, 3D interior fit-outs, and structural retrofitting backed by transparent stage-wise billing.",
  },
  {
    slug: "bodinayakanur",
    name: "Bodinayakanur (Bodi)",
    tamilName: "போடிநாயக்கனூர்",
    pincode: "625513",
    distanceFromHq: "18 km from HQ",
    zoneFocus: "Foothill Villas & Estate Residences",
    soilAndEngineeringNote:
      "Western Ghats foothills wind and monsoon runoff around Bodinayakanur require deeper edge drainage, crystalline terrace waterproofing, weather-coat exterior shields, and ventilated sloping or cantilevered eaves.",
    popularBuilds: [
      "Cantilevered Verandah Villas",
      "Cardamom Estate Guest & Main Houses",
      "Moisture-Resistant BWP Marine Ply Interiors",
    ],
    landmarks: ["Bodi Main Road", "Bodi Mettu Highway", "Subburaj Nagar"],
    headline: "Modern Villa Contractors & Interior Designers in Bodinayakanur",
    intro:
      "Our engineering and architectural team provides full site visits, 2D/3D Vastu planning, and turnkey villa construction across Bodinayakanur and surrounding foothill belts.",
  },
  {
    slug: "periyakulam",
    name: "Periyakulam & Vadugapatti",
    tamilName: "பெரியகுளம் & வடுகபட்டி",
    pincode: "625601",
    distanceFromHq: "23 km from HQ",
    zoneFocus: "Courtyard Homes & Heritage Renovations",
    soilAndEngineeringNote:
      "Fertile basin pockets near Varaha Nadhi and Vadugapatti require geotechnical bearing verification and continuous plinth beam tied foundations alongside cool-roof terrace tiles to lower indoor heat.",
    popularBuilds: [
      "Spacious East-Facing Courtyard Homes",
      "Modern Travertine & Teakwood Bathrooms",
      "Structural Repairs & Re-Elevation Remodels",
    ],
    landmarks: ["Thenkarai", "Vadugapatti", "Kodaikanal Ghat Road Junction"],
    headline: "Turnkey Construction & 3D Home Design in Periyakulam, Theni",
    intro:
      "Serving families across Thenkarai, Vadugapatti, and Periyakulam with Vastu-compliant floor plans, Fe-550D structural builds, and turnkey living, bedroom, kitchen, and bathroom interiors.",
  },
  {
    slug: "chinnamanur",
    name: "Chinnamanur",
    tamilName: "சின்னமனூர்",
    pincode: "625515",
    distanceFromHq: "8 km from HQ",
    zoneFocus: "Commercial Complexes & Fast Turnkey Builds",
    soilAndEngineeringNote:
      "Just 15 minutes from our Seelayampatti HQ along the Theni–Cumbum NH-183 corridor, Chinnamanur projects receive rapid material coordination, engineer check-ins, and column-span design for Ground+2 retail/office blocks.",
    popularBuilds: [
      "NH-183 Commercial Showrooms & Clinics",
      "Turnkey G+1 Residential Villas",
      "ACP & Copper-Louver Commercial Facades",
    ],
    landmarks: ["Chinnamanur Bus Stand", "Markayankottai", "Odaipatti Road"],
    headline: "Civil Contractors & Commercial Builders in Chinnamanur, Theni",
    intro:
      "Located right next to Seelayampatti, Chinnamanur is one of our fastest-served service hubs for both residential houses and Main Road commercial complexes.",
  },
  {
    slug: "uthamapalayam",
    name: "Uthamapalayam",
    tamilName: "உத்தமபாளையம்",
    pincode: "625533",
    distanceFromHq: "15 km from HQ",
    zoneFocus: "Duplex Homes & Turnkey Interiors",
    soilAndEngineeringNote:
      "Red loamy tracts near Uthamapalayam and Kombai Road support strong shallow foundations when paired with vibrated M20/M25 RCC curing cycles and glazed corner daylight openings.",
    popularBuilds: [
      "2,000–3,000 sq.ft Duplex Family Homes",
      "U-Shaped BWP Modular Kitchens",
      "Palm-View Balcony Master Suites",
    ],
    landmarks: ["Uthamapalayam Town", "Kombai Road", "Thevaram Belt"],
    headline: "House Construction & Architectural Consultants in Uthamapalayam",
    intro:
      "Get tailored 2D/3D plans, accurate sq.ft cost estimates, and end-to-end civil construction across Uthamapalayam, Kombai, and Rayappanpatti.",
  },
  {
    slug: "cumbum",
    name: "Cumbum (Kambam Valley)",
    tamilName: "கம்பம்",
    pincode: "625516",
    distanceFromHq: "24 km from HQ",
    zoneFocus: "Cool-Roof Villas & Commercial Showrooms",
    soilAndEngineeringNote:
      "Monsoon breezes across Cumbum Valley call for deep chajja sunshades, damp-proof perimeter wall treatments, and heat-reflective cool-roof terraces for comfortable year-round living.",
    popularBuilds: [
      "Agricultural Estate Villas & Farmhouses",
      "Multi-Floor Commercial + Rental Units",
      "Modular Interiors & Custom Teak Joinery",
    ],
    landmarks: ["Cumbum Town", "Kambam Mettu Road", "Suruli Falls Corridor"],
    headline: "Villa Builders & Turnkey Construction Experts in Cumbum, Theni",
    intro:
      "We execute residential villas, farmhouse retreats, and commercial buildings throughout Cumbum Valley with dedicated civil engineering supervision from our Theni district team.",
  },
  {
    slug: "andipatti",
    name: "Andipatti & Vaigai Dam",
    tamilName: "ஆண்டிபட்டி & வைகை அணை",
    pincode: "625512",
    distanceFromHq: "25 km from HQ",
    zoneFocus: "Developing Plots & Budget-Friendly Turnkey",
    soilAndEngineeringNote:
      "New suburban plots around Andipatti and the Madurai highway require careful boundary marking, borewell/sump placement per Vastu, and transparent ₹1,850/sq.ft Essential or ₹2,250/sq.ft Signature turnkey execution.",
    popularBuilds: [
      "Essential Build 2BHK & 3BHK Homes",
      "Commercial Shops Along Madurai Highway",
      "2D Vastu & Approval Drawing Packages",
    ],
    landmarks: ["Andipatti Bus Stand", "Vaigai Dam Road", "Aundipatti Bypass"],
    headline: "Trusted House Contractors & Architects in Andipatti, Theni",
    intro:
      "From first-time plot owners needing clear per-sq.ft pricing to multi-floor family builds, our civil engineers cover Andipatti and the Vaigai Dam corridor.",
  },
  {
    slug: "veerapandi",
    name: "Veerapandi & Gudalur",
    tamilName: "வீரபாண்டி & கூடலூர்",
    pincode: "625534",
    distanceFromHq: "7–30 km from HQ",
    zoneFocus: "Highway Residences & Rural Remodels",
    soilAndEngineeringNote:
      "Properties spanning Veerapandi to Gudalur benefit from moisture-sealed foundations, termite barrier trenches, and durable exterior stucco + timber louver elevations engineered for rural and semi-urban plots.",
    popularBuilds: [
      "East-Facing Ground & First Floor Villas",
      "Old Concrete Home Waterproofing & Facelift",
      "Custom Pooja, Kitchen & Wardrobe Fit-Outs",
    ],
    landmarks: ["Veerapandi Main Road", "Palaniappa Nagar", "Gudalur Main Road"],
    headline: "Construction Company Serving Veerapandi & Gudalur, Theni District",
    intro:
      "Book a free plot evaluation anywhere between Veerapandi and Gudalur—our Seelayampatti office handles design, soil check, construction, and turnkey room interiors.",
  },
];

export interface AeoFaqItem {
  question: string;
  answer: string;
}

export const AEO_FAQS: AeoFaqItem[] = [
  {
    question: "What is the house construction cost per sq.ft in Theni District?",
    answer:
      "Turnkey residential construction in Theni District with Theni Saravana Construction starts at ₹1,850/sq.ft for the Essential Build package, ₹2,250/sq.ft for Modern Signature (our most popular G+1 specification), and ₹2,850/sq.ft for Architectural Luxury including modular kitchen cabinetry, bedroom wardrobes, and marble-finish flooring.",
  },
  {
    question: "Which towns across Theni District do you serve?",
    answer:
      "From our headquarters near Dr. Ambedkar Statue and Main Road Bus Stand in Seelayampatti (625515), our engineers supervise construction and architectural projects across all of Theni District—including Theni Main Town, Allinagaram, NRT Nagar, Bodinayakanur, Periyakulam, Chinnamanur, Uthamapalayam, Cumbum, Andipatti, Veerapandi, and Gudalur.",
  },
  {
    question: "What services are included under one roof at Theni Saravana Construction?",
    answer:
      "We handle Architectural Planning & Consulting (2D Vastu floor plans, 3D front elevations, approval drawings), Residential & Commercial Turnkey Construction, Interior & Exterior Design (modular kitchens, bedroom wardrobes, living halls, luxury bathrooms), and Structural Renovation & Real Estate property assistance.",
  },
  {
    question: "How long does it take to build a finished G+1 house in Theni?",
    answer:
      "A typical 1,800 to 2,800 sq.ft G+1 turnkey residence takes 7 to 10 months from soil excavation to final key handover: 1 to 3 weeks for 2D/3D Vastu approvals, 6 to 7 months for RCC structure, brickwork, and MEP lines, and 4 to 6 weeks for tiles, painting, and room interiors.",
  },
  {
    question: "Which steel, cement, and modular interior materials do you use?",
    answer:
      "We build with primary Fe-550D / Fe-500D TMT steel reinforcement, ISI-certified 53-grade OPC and PPC branded cement, washed M-Sand/P-Sand, double-coat terrace & sunken-slab waterproofing, and boiling-water-proof (BWP) marine plywood with veined quartz counters for modular kitchens.",
  },
  {
    question: "How can I book a free plot inspection or estimate in Theni?",
    answer:
      "Use our interactive Sq.Ft Cost Calculator on this page or message/call Er. R. Gopi (B.E Civil Engineer) directly at +91 9791282778 or V. Rajendran at +91 9629355873, Monday through Saturday from 10:00 AM to 7:00 PM, or visit our Seelayampatti office.",
  },
];

export interface PackageComparisonRow {
  feature: string;
  basic: string;
  standard: string;
  luxury: string;
}

export const PACKAGE_COMPARISON_ROWS: PackageComparisonRow[] = [
  {
    feature: "Ground Floor Turnkey Rate",
    basic: "₹1,850 / sq.ft",
    standard: "₹2,250 / sq.ft",
    luxury: "₹2,850 / sq.ft",
  },
  {
    feature: "First Floor Turnkey Rate",
    basic: "₹1,750 / sq.ft",
    standard: "₹2,100 / sq.ft",
    luxury: "₹2,600 / sq.ft",
  },
  {
    feature: "2D/3D Plans & Vastu",
    basic: "2D Vastu + Basic 3D Front",
    standard: "Full CAD + 3D Concept + BOQ",
    luxury: "3D Exterior & All-Room Walkthrough",
  },
  {
    feature: "TMT Steel & Cement",
    basic: "Fe-500D TMT + ISI Cement",
    standard: "Fe-550D Primary Steel + 53 Grade",
    luxury: "Fe-550D + Waterproof Admixtures",
  },
  {
    feature: "Flooring & Wall Finishes",
    basic: "Vitrified Tiles (up to ₹55/sq.ft)",
    standard: "4'×2' Large Tiles (up to ₹85/sq.ft)",
    luxury: "Italian Finish / Travertine (up to ₹145)",
  },
  {
    feature: "Kitchen & Bedroom Interiors",
    basic: "Granite Platform & SS Sink",
    standard: "Teak Main Door + UPVC Windows",
    luxury: "BWP Modular Kitchen + Wardrobes Included",
  },
  {
    feature: "Waterproofing & Plumbing",
    basic: "Concealed CPVC + Bath Dado 7'",
    standard: "Double-Coat Terrace + Sump Seal",
    luxury: "Cool-Roof + Glass Shower + Concealed",
  },
];

export { BUSINESS_INFO };
