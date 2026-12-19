export interface RoomGalleryPhoto {
  src: string;
  title: string;
  styleTag: string;
}

export interface RoomDesignItem {
  id: "living" | "bedroom" | "kitchen" | "bathroom";
  name: string;
  cardTitle: string;
  tag: string;
  vastuZone: string;
  dimensions: string;
  headline: string;
  description: string;
  image: string;
  gallery: RoomGalleryPhoto[];
  finishes: { name: string; swatch: string }[];
  inclusions: string[];
}

export type RoomZoneId = RoomDesignItem["id"];

export interface CoreServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image: string;
  highlights: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category:
    | "Elevation"
    | "Living"
    | "Bedroom"
    | "Kitchen"
    | "Bathroom"
    | "Commercial"
    | "Renovation";
  location: string;
  areaSqFt: number;
  duration: string;
  summary: string;
  image: string;
  beforeImage?: string;
  afterImage?: string;
  specs: {
    structure: string;
    vastu: string;
    finish: string;
  };
}

export interface ConstructionPackage {
  id: "Basic" | "Standard" | "Luxury";
  name: string;
  subtitle: string;
  groundFloorRate: number;
  firstFloorRate: number;
  featured?: boolean;
  accordions: {
    title: string;
    items: string[];
  }[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  projectType: string;
  quote: string;
  rating: number;
}

export interface ProcessStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  deliverable: string;
  duration: string;
}

export interface StatMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export const BUSINESS_INFO = {
  brandName: "Theni Saravana Construction",
  shortName: "TS",
  slogan: "You Dream It, We Built It!",
  subSlogan: "Building Trust with Quality, Honesty, and Value",
  tagline: "Modern Architectural Consultancy & Turnkey Construction Experts in Theni",
  whatWeDo: [
    "Architectural Planning",
    "Construction",
    "Consulting",
    "Interior & Exterior",
    "Renovation",
    "Real Estate",
  ],
  phonePrimary: "+91 9791282778",
  phonePrimaryRaw: "919791282778",
  phoneSecondary: "+91 9629355873",
  phoneSecondaryRaw: "919629355873",
  email: "saravanangopi05@gmail.com",
  team: [
    {
      name: "R. Gopi",
      qualification: "B.E Civil Engineer",
      phone: "+91 9791282778",
      phoneRaw: "919791282778",
    },
    {
      name: "Ar. D. Shine",
      qualification: "Architecture Consultant · B.Arch",
      phone: null,
      phoneRaw: null,
    },
    {
      name: "V. Rajendran",
      qualification: "Project Coordination",
      phone: "+91 9629355873",
      phoneRaw: "919629355873",
    },
  ],
  address: {
    street: "Near Dr. Ambedkar statue, Main road Bus Stand, Seelayampatti",
    city: "Theni",
    state: "Tamil Nadu",
    postalCode: "625515",
    country: "IN",
    full: "Near Dr. Ambedkar statue, Main road Bus Stand, Seelayampatti, Theni - 625515",
  },
  hours: "Monday – Saturday, 10:00 AM – 7:00 PM",
  hoursShort: "Mon – Sat · 10:00 AM – 7:00 PM",
  serviceArea: "Seelayampatti & All Over Theni District",
  geo: {
    latitude: 9.8734094,
    longitude: 77.3925049,
  },
  mapsQueryUrl:
    "https://www.google.com/maps/place/THENI+SARAVANA+CONSTRUCTION/@9.8734094,77.3925049,17z/data=!3m1!4b1!4m6!3m5!1s0x3b0711b99fcd34cf:0xf7e118e9cb1e9d9e!8m2!3d9.8734094!4d77.3925049!16s%2Fg%2F11_0_mv4mr",
  mapsEmbedUrl:
    "https://maps.google.com/maps?cid=17861584989542325662&z=17&output=embed",
} as const;

export const STATS_METRICS: StatMetric[] = [
  {
    id: "projects",
    value: 140,
    suffix: "+",
    label: "Completed Builds",
    detail: "Villas, commercial blocks & remodels across Theni",
  },
  {
    id: "precision",
    value: 12,
    suffix: "+ Yrs",
    label: "Engineering Precision",
    detail: "Architectural CAD, Vastu & turnkey civil supervision",
  },
  {
    id: "vastu",
    value: 100,
    suffix: "%",
    label: "Vastu & Code Aligned",
    detail: "Traditional orientation paired with modern structural grids",
  },
  {
    id: "handover",
    value: 96,
    suffix: "%",
    label: "On-Time Handover",
    detail: "Milestone-tracked schedules with weekly site updates",
  },
];

export const ROOM_DESIGNS: RoomDesignItem[] = [
  {
    id: "living",
    name: "Living Room",
    cardTitle: "Elegant Living Spaces",
    tag: "Formal Lounge & Foyer",
    vastuZone: "North / North-East Zone",
    dimensions: "18' × 14' · Double-Height Option",
    headline: "Warm Timber Fluting, Cove Lighting & Cross-Ventilated Living",
    description:
      "Designed as the welcoming centerpiece of your home with stain-resistant Italian-finish marble flooring, custom teakwood fluted wall paneling, concealed cove lighting, and a sleek floating TV console.",
    image: "/images/room-living.jpg",
    gallery: [
      {
        src: "/images/room-living.jpg",
        title: "Fluted Teak & Italian Marble Hall",
        styleTag: "Signature Lounge",
      },
      {
        src: "/images/room-living-2.jpg",
        title: "Double-Height Villa Atrium Lounge",
        styleTag: "Double-Height Glass",
      },
      {
        src: "/images/room-living-3.jpg",
        title: "Stone & Backlit Onyx Formal Hall",
        styleTag: "Formal Reception",
      },
      {
        src: "/images/room-living-4.jpg",
        title: "Courtyard Verandah Open Living",
        styleTag: "Indoor-Outdoor",
      },
      {
        src: "/images/room-living-5.jpg",
        title: "Gypsum Cove & Walnut Media Lounge",
        styleTag: "Evening Warm Glow",
      },
    ],
    finishes: [
      { name: "Ivory Marble", swatch: "#EFECE6" },
      { name: "Teak Fluting", swatch: "#8B5A2B" },
      { name: "Deep Navy", swatch: "#0D3B66" },
      { name: "Brushed Gold", swatch: "#F4B400" },
    ],
    inclusions: [
      "Gypsum False Ceiling & Recessed LED Coves",
      "Fluted Teak / WPC Feature Wall Paneling",
      "Custom Floating TV Unit & Brass Trims",
      "Large Glazed Windows with Sheer Layering",
    ],
  },
  {
    id: "bedroom",
    name: "Bedroom",
    cardTitle: "Dream Bedroom Designs",
    tag: "Master Retreat Suite",
    vastuZone: "South-West Master Zone",
    dimensions: "14' × 13' · Private Balcony Access",
    headline: "Acoustic Headboard Walls, Full-Height Wardrobes & Warm Glow",
    description:
      "Tailored for restful comfort with floor-to-ceiling soft-close wardrobes, upholstered headboard paneling, warm bedside pendant lighting, and dedicated dressing alcoves.",
    image: "/images/room-bedroom.jpg",
    gallery: [
      {
        src: "/images/room-bedroom.jpg",
        title: "Teak Slat & Warm Linen Master Suite",
        styleTag: "Classic Luxury",
      },
      {
        src: "/images/room-bedroom-2.jpg",
        title: "Full-Height Fluted Timber Headboard Suite",
        styleTag: "Resort Balcony",
      },
      {
        src: "/images/room-bedroom-3.jpg",
        title: "Royal Navy & Louver Wardrobe Suite",
        styleTag: "Custom Wardrobe",
      },
      {
        src: "/images/room-bedroom-4.jpg",
        title: "Master Suite with En-Suite Entry",
        styleTag: "Open Walk-In",
      },
      {
        src: "/images/room-bedroom-5.jpg",
        title: "Palm Balcony Corner King Suite",
        styleTag: "Cove & Glazing",
      },
    ],
    finishes: [
      { name: "Warm Linen", swatch: "#E6DFD3" },
      { name: "Royal Navy", swatch: "#102E4A" },
      { name: "Natural Teak", swatch: "#7C4D25" },
      { name: "Champagne Gold", swatch: "#C89B3C" },
    ],
    inclusions: [
      "Soft-Close Floor-to-Ceiling Wardrobe Units",
      "Upholstered & Timber Slat Bed Backdrop",
      "Two-Way Bedside Switching & Pendant Lights",
      "Attached Dressing & Balcony Door Integration",
    ],
  },
  {
    id: "kitchen",
    name: "Kitchen",
    cardTitle: "Modular Kitchen Studios",
    tag: "Modular Culinary Studio",
    vastuZone: "South-East (Agni) Corner",
    dimensions: "12' × 10' · Island or L-Shape",
    headline: "BWP Marine Ply Modular Cabinetry & Quartz Countertops",
    description:
      "Engineered for everyday Indian cooking with boiling-water-proof (BWP) marine plywood carcasses, soft-close tandem drawers, tall pantry pull-outs, veined quartz counters, and concealed chimney ducting.",
    image: "/images/room-kitchen.jpg",
    gallery: [
      {
        src: "/images/room-kitchen.jpg",
        title: "Navy Lacquer & Quartz Island Studio",
        styleTag: "Island Kitchen",
      },
      {
        src: "/images/room-kitchen-2.jpg",
        title: "U-Shaped Ivory & Teak Tall Unit Kitchen",
        styleTag: "BWP Marine Ply",
      },
      {
        src: "/images/room-kitchen-3.jpg",
        title: "Navy & White Breakfast Peninsula",
        styleTag: "Peninsula Counter",
      },
      {
        src: "/images/room-kitchen-4.jpg",
        title: "Sage & Natural Oak Garden Window Kitchen",
        styleTag: "Warm Contemporary",
      },
      {
        src: "/images/room-kitchen-5.jpg",
        title: "Calacatta Marble Island & Dining Kitchen",
        styleTag: "Open Culinary",
      },
    ],
    finishes: [
      { name: "Matte Ivory", swatch: "#F5F3EF" },
      { name: "Navy Lacquer", swatch: "#0D3B66" },
      { name: "Veined Quartz", swatch: "#DFDBD2" },
      { name: "Brass Hardware", swatch: "#D99B16" },
    ],
    inclusions: [
      "BWP Marine Ply & Acrylic/Laminate Shutters",
      "Soft-Close Tandem Cutlery & Grain Drawers",
      "Under-Cabinet Warm LED Task Strips",
      "Quartz Countertop, Sink & Chimney Provision",
    ],
  },
  {
    id: "bathroom",
    name: "Bathroom",
    cardTitle: "Luxury Bathroom Interiors",
    tag: "Spa Bath & Vanity",
    vastuZone: "North-West / West Zone",
    dimensions: "8' × 6' · Wet & Dry Zoned",
    headline: "Anti-Skid Travertine Tiles, Glass Partitions & Floating Vanities",
    description:
      "Built with multi-coat crystalline waterproofing, concealed diverter plumbing, frameless toughened-glass shower enclosures, floating moisture-resistant vanity cabinets, and backlit mirrors.",
    image: "/images/room-bathroom.jpg",
    gallery: [
      {
        src: "/images/room-bathroom.jpg",
        title: "Travertine & Brushed Brass Vanity Bath",
        styleTag: "Wet & Dry Zoned",
      },
      {
        src: "/images/room-bathroom-2.jpg",
        title: "Walk-In Rain Shower & Oval LED Mirror",
        styleTag: "Frameless Glass",
      },
      {
        src: "/images/room-bathroom-3.jpg",
        title: "Monochrome Marble Freestanding Soak Tub",
        styleTag: "Spa Tub Suite",
      },
      {
        src: "/images/room-bathroom-4.jpg",
        title: "Slate Courtyard & Dual Terrazzo Basins",
        styleTag: "Skylit Courtyard",
      },
      {
        src: "/images/room-bathroom-5.jpg",
        title: "Book-Matched Dark Marble Dual Vanity",
        styleTag: "Executive Spa",
      },
    ],
    finishes: [
      { name: "Warm Travertine", swatch: "#D8CEBE" },
      { name: "Teak Vanity", swatch: "#6E4726" },
      { name: "Clear Glass", swatch: "#94A3B8" },
      { name: "Brushed Brass", swatch: "#C89B3C" },
    ],
    inclusions: [
      "Double-Coat Terrace & Slab Waterproofing",
      "Frameless Toughened-Glass Shower Screen",
      "Floating Vanity, Vessel Basin & LED Mirror",
      "Concealed Diverter & Rain Shower Fittings",
    ],
  },
];

export const CORE_SERVICES: CoreServiceItem[] = [
  {
    id: "planning",
    number: "01",
    title: "Architectural Planning & Consulting",
    description:
      "2D/3D floor plans, structural grids, council approval blueprints, and Vastu-compliant spatial layouts.",
    image: "/images/villa-seelayampatti.jpg",
    highlights: ["2D CAD Floor Plans", "3D Front Elevations", "Vastu & Approval Drawings"],
  },
  {
    id: "construction",
    number: "02",
    title: "Residential & Commercial Construction",
    description:
      "Turnkey independent villas, duplex homes, apartments, and Main Road commercial complexes across Theni.",
    image: "/images/commercial-theni.jpg",
    highlights: ["Turnkey Villas", "Commercial Showrooms", "Fe-550D Steel & Quality Tests"],
  },
  {
    id: "interiors",
    number: "03",
    title: "Interior & Exterior Design",
    description:
      "Modular kitchens, full-height bedroom wardrobes, false ceilings, living paneling, and modern facades.",
    image: "/images/interior-modular.jpg",
    highlights: ["BWP Modular Kitchens", "Cove Ceilings & Teak", "Cladding & Facade Louvers"],
  },
  {
    id: "renovation",
    number: "04",
    title: "Renovation & Real Estate Services",
    description:
      "Structural remodeling, column retrofitting, waterproofing, land evaluation, and turnkey property assistance.",
    image: "/images/renovation-after.jpg",
    highlights: ["Facade Transformation", "Roof & Bath Waterproofing", "Land & Building Consulting"],
  },
];

export const LATEST_GALLERY_ITEMS: GalleryItem[] = [
  // Elevation (4 distinct architectural building models)
  {
    id: "gal-villa-elevation",
    title: "Cantilevered Courtyard Villa",
    category: "Elevation",
    location: "Seelayampatti Main Road, Theni",
    areaSqFt: 2850,
    duration: "9 Months",
    summary:
      "Two-story Vastu-aligned family residence featuring a cantilevered upper balcony, natural slate stone accents, and heat-filtering teakwood louvers.",
    image: "/images/villa-seelayampatti.jpg",
    specs: {
      structure: "G+1 RCC Framed Structure",
      vastu: "East-Facing · Agni Corner Kitchen",
      finish: "Ivory Plaster, Slate Stone & Teak",
    },
  },
  {
    id: "gal-elev-2",
    title: "Stone-Clad Carport Duplex Villa",
    category: "Elevation",
    location: "Allinagaram, Theni",
    areaSqFt: 3200,
    duration: "10 Months",
    summary:
      "Double-height modern elevation with natural stacked stone columns, recessed warm soffit lighting, and dual covered car parking.",
    image: "/images/elev-villa-dusk.jpg",
    specs: {
      structure: "G+2 Architectural Villa Frame",
      vastu: "North-Facing Courtyard Entry",
      finish: "Natural Split Stone & Timber Soffit",
    },
  },
  {
    id: "gal-elev-3",
    title: "Timber-Louver Urban G+1 Residence",
    category: "Elevation",
    location: "Seelayampatti, Theni",
    areaSqFt: 2250,
    duration: "8 Months",
    summary:
      "Symmetrical modern Tamil Nadu independent house featuring vertical timber louvers, cantilevered balcony parapet, and compound uplighting.",
    image: "/images/renovation-after.jpg",
    specs: {
      structure: "G+1 Independent Home Frame",
      vastu: "East Entrance · Balcony Verandah",
      finish: "Ivory Stucco & Vertical Teak Slats",
    },
  },
  {
    id: "gal-elev-4",
    title: "Slate & Copper-Fin Mixed-Use Elevation",
    category: "Elevation",
    location: "Main Road, Theni District",
    areaSqFt: 4600,
    duration: "11 Months",
    summary:
      "Contemporary three-tier commercial-and-studio elevation with full-height structural glazing, slate ACP cladding, and brushed copper vertical screens.",
    image: "/images/commercial-theni.jpg",
    specs: {
      structure: "G+2 Glazed RCC Frame",
      vastu: "North-East Corner Orientation",
      finish: "ACP Slate & Brushed Copper Fins",
    },
  },

  // Living (5)
  {
    id: "gal-living",
    title: "Fluted Teak & Marble Living Hall",
    category: "Living",
    location: "Allinagaram, Theni",
    areaSqFt: 420,
    duration: "6 Weeks",
    summary:
      "Double-height living room combining cream marble floors, fluted teak paneling, brass coffee tables, and concealed warm cove lighting.",
    image: "/images/room-living.jpg",
    specs: {
      structure: "Full Interior & False Ceiling",
      vastu: "North-East Living Orientation",
      finish: "Cream Marble & Natural Teak",
    },
  },
  {
    id: "gal-living-2",
    title: "Double-Height Atrium Glass Lounge",
    category: "Living",
    location: "Seelayampatti, Theni",
    areaSqFt: 540,
    duration: "7 Weeks",
    summary:
      "Dramatic double-height living room with vertical Burmese teak feature wall, brass table, L-shaped linen seating, and garden glazing.",
    image: "/images/room-living-2.jpg",
    specs: {
      structure: "Double-Height Atrium Slab",
      vastu: "Cross-Ventilated East Plan",
      finish: "Italian Marble & Teak Fluting",
    },
  },
  {
    id: "gal-living-3",
    title: "Backlit Onyx & Stone Formal Hall",
    category: "Living",
    location: "Theni Main Town",
    areaSqFt: 380,
    duration: "5 Weeks",
    summary:
      "Formal family hall crafted with split-face stone media wall, backlit warm onyx niche, navy velvet accent chairs, and cove ceiling.",
    image: "/images/room-living-3.jpg",
    specs: {
      structure: "WPC & Natural Stone Panelling",
      vastu: "North Reception Axis",
      finish: "Backlit Onyx, Stone & Velvet",
    },
  },
  {
    id: "gal-living-4",
    title: "Courtyard Verandah Open Living",
    category: "Living",
    location: "Chinnamanur Road, Theni",
    areaSqFt: 460,
    duration: "6 Weeks",
    summary:
      "Indoor-outdoor verandah lounge opening to palm landscaping via full-width sliding doors, solid teak furniture, and terrazzo marble.",
    image: "/images/room-living-4.jpg",
    specs: {
      structure: "UPVC Multi-Track Glazing",
      vastu: "North-East Garden Breeze",
      finish: "Terrazzo Marble & Cane Teak",
    },
  },
  {
    id: "gal-living-5",
    title: "Gypsum Cove Evening Family Lounge",
    category: "Living",
    location: "Periyakulam, Theni",
    areaSqFt: 350,
    duration: "5 Weeks",
    summary:
      "Warm evening lounge with layered gypsum ceiling coves, textured lime-plaster feature wall, floating walnut unit, and warm wall-washers.",
    image: "/images/room-living-5.jpg",
    specs: {
      structure: "Saint-Gobain Gypsum Ceiling",
      vastu: "Balanced West Evening Lounge",
      finish: "Lime Plaster & Walnut Veneer",
    },
  },

  // Bedroom (5)
  {
    id: "gal-bedroom",
    title: "Master Suite & Balcony Retreat",
    category: "Bedroom",
    location: "Seelayampatti, Theni",
    areaSqFt: 260,
    duration: "5 Weeks",
    summary:
      "Calm master suite with vertical teakwood slat headboard, navy linen styling, floating pendant lights, and full-height wardrobe storage.",
    image: "/images/room-bedroom.jpg",
    specs: {
      structure: "Custom Joinery & Lighting",
      vastu: "South-West Master Suite",
      finish: "Warm Linen, Navy & Teak Veneer",
    },
  },
  {
    id: "gal-bedroom-2",
    title: "Fluted Timber Balcony King Suite",
    category: "Bedroom",
    location: "NRT Nagar, Theni",
    areaSqFt: 285,
    duration: "5 Weeks",
    summary:
      "Ceiling-height fluted teak headboard with warm hidden LED glow, champagne ivory bedding, bronze pendants, and glass balcony access.",
    image: "/images/room-bedroom-2.jpg",
    specs: {
      structure: "BWP Ply & Acoustic Backwall",
      vastu: "South-West Bed Orientation",
      finish: "Natural Teak & Bronze Brass",
    },
  },
  {
    id: "gal-bedroom-3",
    title: "Navy & Glass-Louver Wardrobe Suite",
    category: "Bedroom",
    location: "Allinagaram, Theni",
    areaSqFt: 240,
    duration: "4.5 Weeks",
    summary:
      "Contemporary navy-and-beige master bedroom with full-height fluted glass wardrobe shutters, warm parquet flooring, and cove lights.",
    image: "/images/room-bedroom-3.jpg",
    specs: {
      structure: "Soft-Close Aluminium Profile Doors",
      vastu: "South-West Rest Zone",
      finish: "Royal Navy Matte & Oak Parquet",
    },
  },
  {
    id: "gal-bedroom-4",
    title: "Upper Master Suite & Bath Entry",
    category: "Bedroom",
    location: "Bodinayakanur, Theni",
    areaSqFt: 310,
    duration: "6 Weeks",
    summary:
      "Spacious upper-floor suite opening seamlessly to an attached marble spa bathroom and private palm-tree glass terrace.",
    image: "/images/room-bedroom-4.jpg",
    specs: {
      structure: "G+1 First Floor Master Block",
      vastu: "South-West Suite · West Bath",
      finish: "Italian Finish Tiles & Upholstered Bed",
    },
  },
  {
    id: "gal-bedroom-5",
    title: "Palm Balcony Corner Master Suite",
    category: "Bedroom",
    location: "Uthamapalayam, Theni",
    areaSqFt: 270,
    duration: "5 Weeks",
    summary:
      "Corner glazed master suite capturing morning daylight across palm trees with double-layered gypsum cove lighting and upholstered paneling.",
    image: "/images/room-bedroom-5.jpg",
    specs: {
      structure: "Corner Curtain Wall Glazing",
      vastu: "East Morning Daylight Exposure",
      finish: "Warm Grey Suede & Soft Cove LEDs",
    },
  },

  // Kitchen (5)
  {
    id: "gal-kitchen",
    title: "Navy & Ivory Island Modular Kitchen",
    category: "Kitchen",
    location: "NRT Nagar, Theni",
    areaSqFt: 185,
    duration: "4 Weeks",
    summary:
      "BWP marine plywood modular kitchen with veined quartz waterfall counter, soft-close hardware, and warm under-cabinet LED strips.",
    image: "/images/room-kitchen.jpg",
    specs: {
      structure: "BWP Marine Ply Carcass",
      vastu: "South-East Agni Zone",
      finish: "Matte Ivory, Navy & Quartz",
    },
  },
  {
    id: "gal-kitchen-2",
    title: "U-Shaped Ivory & Teak Tall Pantry",
    category: "Kitchen",
    location: "Seelayampatti, Theni",
    areaSqFt: 165,
    duration: "4 Weeks",
    summary:
      "Spacious U-shaped modular kitchen combining matte ivory upper cabinets, warm teak lower shutters, built-in appliance tower, and quartz top.",
    image: "/images/room-kitchen-2.jpg",
    specs: {
      structure: "BWP Marine Ply & Hettich Hardware",
      vastu: "South-East Cooking Hob Alignment",
      finish: "Teak Laminate & Matte Black Quartz",
    },
  },
  {
    id: "gal-kitchen-3",
    title: "Navy & White Breakfast Peninsula",
    category: "Kitchen",
    location: "Theni Main Town",
    areaSqFt: 195,
    duration: "4.5 Weeks",
    summary:
      "Open culinary kitchen featuring a deep navy base, crisp white upper shutters, Calacatta waterfall breakfast bar, and twin pendants.",
    image: "/images/room-kitchen-3.jpg",
    specs: {
      structure: "HDHMR / BWP Acrylic Finish",
      vastu: "South-East Agni Corner",
      finish: "Calacatta Quartz & Deep Navy",
    },
  },
  {
    id: "gal-kitchen-4",
    title: "Sage & Oak Window Modular Kitchen",
    category: "Kitchen",
    location: "Periyakulam, Theni",
    areaSqFt: 155,
    duration: "3.5 Weeks",
    summary:
      "Bright, airy Indian kitchen in soft sage-green and natural oak wood with under-mount granite sink below a garden casement window.",
    image: "/images/room-kitchen-4.jpg",
    specs: {
      structure: "Waterproof BWP Ply Carcass",
      vastu: "East Window Morning Cross-Airflow",
      finish: "Matte Sage, Natural Oak & Brass",
    },
  },
  {
    id: "gal-kitchen-5",
    title: "Calacatta Marble Island & Dining",
    category: "Kitchen",
    location: "Allinagaram, Theni",
    areaSqFt: 240,
    duration: "5 Weeks",
    summary:
      "Seamless open-plan island kitchen integrated directly with a six-seat family dining table, dark oak tall units, and halo chandelier.",
    image: "/images/room-kitchen-5.jpg",
    specs: {
      structure: "Custom Open-Plan Island Counter",
      vastu: "South-East Prep · North-West Dining",
      finish: "Calacatta Slab & Dark Oak Veneer",
    },
  },

  // Bathroom (5)
  {
    id: "gal-bathroom",
    title: "Travertine Spa Bath & Vanity",
    category: "Bathroom",
    location: "Periyakulam Road, Theni",
    areaSqFt: 72,
    duration: "3 Weeks",
    summary:
      "Wet-and-dry zoned luxury bathroom with anti-skid travertine tiles, frameless glass enclosure, floating teak vanity, and brushed brass fittings.",
    image: "/images/room-bathroom.jpg",
    specs: {
      structure: "Crystalline Waterproofing",
      vastu: "North-West Utility Alignment",
      finish: "Travertine & Brushed Brass",
    },
  },
  {
    id: "gal-bathroom-2",
    title: "Rain Shower & Backlit Oval Vanity",
    category: "Bathroom",
    location: "Seelayampatti, Theni",
    areaSqFt: 85,
    duration: "3 Weeks",
    summary:
      "Walk-in toughened-glass rain shower bathed in daylight via frosted garden glazing, paired with floating teak vanity and oval LED mirror.",
    image: "/images/room-bathroom-2.jpg",
    specs: {
      structure: "Concealed Diverter & Linear Drain",
      vastu: "West Daylit Bathroom Zone",
      finish: "Warm Travertine & Brushed Brass",
    },
  },
  {
    id: "gal-bathroom-3",
    title: "Monochrome Marble Soaking Tub Bath",
    category: "Bathroom",
    location: "NRT Nagar, Theni",
    areaSqFt: 96,
    duration: "3.5 Weeks",
    summary:
      "Sculptural white freestanding soaking tub set against book-matched monochrome marble slabs with concealed wall niches and louvers.",
    image: "/images/room-bathroom-3.jpg",
    specs: {
      structure: "Sunken Waterproof Slab + Trench",
      vastu: "North-West Spa Suite",
      finish: "Statuario Marble & Matte Fittings",
    },
  },
  {
    id: "gal-bathroom-4",
    title: "Open-Sky Slate Courtyard Bath",
    category: "Bathroom",
    location: "Bodinayakanur, Theni",
    areaSqFt: 110,
    duration: "4 Weeks",
    summary:
      "Resort-style courtyard bathroom featuring a skylit pebble shower zone, dark natural slate accent wall, and dual vessel basins on terrazzo.",
    image: "/images/room-bathroom-4.jpg",
    specs: {
      structure: "Ventilated Skylight Grid + Pebbles",
      vastu: "North-West Open-Air Airflow",
      finish: "Natural Slate, Terrazzo & Tropicals",
    },
  },
  {
    id: "gal-bathroom-5",
    title: "Book-Matched Dark Marble Dual Bath",
    category: "Bathroom",
    location: "Allinagaram, Theni",
    areaSqFt: 105,
    duration: "4 Weeks",
    summary:
      "Executive en-suite bath combining rich dark emperador marble walls, freestanding white soaking tub, dual floating vanities, and rain shower.",
    image: "/images/room-bathroom-5.jpg",
    specs: {
      structure: "Dual Wet-Dry Partition Enclosure",
      vastu: "West En-Suite Zone",
      finish: "Emperador Marble & Warm Teak",
    },
  },

  // Commercial & Renovation
  {
    id: "gal-commercial",
    title: "Main Road Commercial Complex",
    category: "Commercial",
    location: "Near Bus Stand, Theni District",
    areaSqFt: 4600,
    duration: "11 Months",
    summary:
      "Three-level retail showroom and consultancy block with high-load column spans, structural glazing, and copper vertical louvers.",
    image: "/images/commercial-theni.jpg",
    specs: {
      structure: "G+2 Commercial RCC Frame",
      vastu: "North-East Entry Alignment",
      finish: "ACP Slate & Brushed Copper Fins",
    },
  },
  {
    id: "gal-renovation",
    title: "1990s Residence Facade Remodel",
    category: "Renovation",
    location: "Seelayampatti, Theni",
    areaSqFt: 2100,
    duration: "4.5 Months",
    summary:
      "Structural column retrofitting, waterproofing, concealed rewiring, and modern copper-louver facade transformation.",
    image: "/images/renovation-after.jpg",
    beforeImage: "/images/renovation-before.jpg",
    afterImage: "/images/renovation-after.jpg",
    specs: {
      structure: "Existing Frame Retrofit",
      vastu: "Retained Core · Upgraded Airflow",
      finish: "Ivory Stucco & Warm LED Strips",
    },
  },
];

export const CONSTRUCTION_PACKAGES: ConstructionPackage[] = [
  {
    id: "Basic",
    name: "Essential Build",
    subtitle: "Reliable Structural Turnkey",
    groundFloorRate: 1850,
    firstFloorRate: 1750,
    accordions: [
      {
        title: "Design and Drawings",
        items: [
          "2D Vastu-aligned floor plan & furniture layout",
          "Basic 3D front elevation render",
          "Municipal approval drawing assistance",
        ],
      },
      {
        title: "Civil Construction",
        items: [
          "Earth excavation & anti-termite soil treatment",
          "M20 grade RCC footing, columns, beams & roof slab",
          "Chamber red brick / solid block 9\" exterior & 4.5\" interior walls",
        ],
      },
      {
        title: "Construction Materials",
        items: [
          "Primary Fe-500D TMT steel reinforcement",
          "ISI-certified PPC/OPC branded cement",
          "M-Sand & P-Sand for concrete and smooth plastering",
        ],
      },
      {
        title: "Flooring & Wall Tiles",
        items: [
          "Vitrified tiles up to ₹55/sq.ft for living & bedrooms",
          "Anti-skid ceramic bathroom tiles & dado up to 7' height",
          "Black granite kitchen platform with SS sink",
        ],
      },
    ],
  },
  {
    id: "Standard",
    name: "Modern Signature",
    subtitle: "Most Popular in Theni District",
    groundFloorRate: 2250,
    firstFloorRate: 2100,
    featured: true,
    accordions: [
      {
        title: "Design and Drawings",
        items: [
          "Complete 2D working CAD drawings & Vastu zoning",
          "Photorealistic 3D exterior & interior concept views",
          "Detailed electrical, plumbing & structural bar-bending schedules",
        ],
      },
      {
        title: "Civil Construction",
        items: [
          "10'6\" clear floor-to-ceiling height with waterproof sump",
          "Double-coat terrace weather-proofing & sunken slab sealing",
          "Architectural parapet, pergola & elevation projection detailing",
        ],
      },
      {
        title: "Construction Materials",
        items: [
          "Fe-550D branded TMT steel & 53-grade OPC/PPC cement",
          "First-class kiln-burnt bricks or AAC thermal blocks",
          "Concealed CPVC/UPVC plumbing & FRLS copper wiring",
        ],
      },
      {
        title: "Flooring & Wall Tiles",
        items: [
          "Large-format 4'×2' vitrified tiles up to ₹85/sq.ft",
          "Teakwood main door with brass lockset & UPVC windows",
          "Weather-coat exterior emulsion & two-coat royal interior putty",
        ],
      },
    ],
  },
  {
    id: "Luxury",
    name: "Architectural Luxury",
    subtitle: "Custom Villa + Modular Interiors",
    groundFloorRate: 2850,
    firstFloorRate: 2600,
    accordions: [
      {
        title: "Design and Drawings",
        items: [
          "Full 3D interior walkthrough for Living, Bedroom, Kitchen & Bath",
          "Custom facade lighting, landscape & cantilever engineering",
          "Dedicated senior site engineer & weekly photo/video reports",
        ],
      },
      {
        title: "Civil Construction",
        items: [
          "11' floor height with double-height living foyer option",
          "Acoustic & heat-reflective cool-roof terrace treatment",
          "Frameless glass balcony railings & brushed copper louvers",
        ],
      },
      {
        title: "Construction Materials",
        items: [
          "Premium Fe-550D steel, river/washed sand & waterproofing admixtures",
          "Modular kitchen (BWP Marine Ply) + bedroom wardrobes included",
          "Smart home switch provisions, video door phone & CCTV conduits",
        ],
      },
      {
        title: "Flooring & Wall Tiles",
        items: [
          "Italian-finish marble / travertine tiles up to ₹145/sq.ft",
          "Burma/African teak main entrance & fluted wall paneling",
          "Jaquar/Kohler concealed diverter sanitaryware & rain showers",
        ],
      },
    ],
  },
];

export const CONSTRUCTION_PROCESS: ProcessStep[] = [
  {
    stepNumber: "01",
    title: "Consultation & Site Visit",
    subtitle: "On-site evaluation in Seelayampatti & Theni",
    description:
      "We inspect your plot or existing house, verify road access, drainage slope, and sun path, and align on your budget and timeline.",
    deliverable: "Site Feasibility Notes & Preliminary Estimate",
    duration: "Days 1 – 3",
  },
  {
    stepNumber: "02",
    title: "2D/3D Architectural Blueprint",
    subtitle: "Vastu zoning, CAD drawings & 3D house preview",
    description:
      "Our architectural desk drafts Vastu-compliant 2D floor plans, structural grids, and 3D exterior and room views before site excavation.",
    deliverable: "2D Floor Plan, 3D Elevation & BOQ Schedule",
    duration: "Weeks 1 – 3",
  },
  {
    stepNumber: "03",
    title: "Precision Construction",
    subtitle: "Supervised RCC framing, masonry & MEP",
    description:
      "Site engineers oversee foundation excavation, primary-grade steel reinforcement, concrete pouring, curing, brickwork, and concealed MEP lines.",
    deliverable: "Milestone Inspections & Material Test Logs",
    duration: "Months 2 – 8",
  },
  {
    stepNumber: "04",
    title: "Handover & Room Interiors",
    subtitle: "Living, bedroom, kitchen & bath completion",
    description:
      "We finish exterior louvers, weatherproof painting, modular kitchen & bedroom wardrobes, bathroom glass partitions, and final snag verification.",
    deliverable: "As-Built Drawings, Warranties & Key Handover",
    duration: "Final Month",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "t1",
    name: "Karthikeyan R.",
    location: "Seelayampatti, Theni",
    projectType: "G+1 Turnkey Villa · 2,650 sq.ft",
    quote:
      "From the 3D exterior elevation to our modular kitchen and Vastu pooja layout, Theni Saravana Construction delivered every stage on schedule without surprise cost jumps.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Meenakshi Sundaram",
    location: "Allinagaram, Theni",
    projectType: "Full Home Interiors & Renovation",
    quote:
      "They transformed our 20-year-old concrete house with a new copper-louver facade, sunlit living room paneling, and leak-proof bathrooms while keeping the original structure solid.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Senthil Kumar P.",
    location: "Main Road, Theni",
    projectType: "Commercial Showroom · 4,200 sq.ft",
    quote:
      "Clear stage billing, clean RCC column alignment for our ground-floor showroom, and prompt site supervision directly from their Seelayampatti office.",
    rating: 5,
  },
];

export type ConstructionTier = "Basic" | "Standard" | "Luxury";
export type EstimatorServiceType =
  | "Turnkey Construction"
  | "Architectural Planning Only"
  | "Interior & Facade Design"
  | "Structural Renovation";

export const TIER_RATES_PER_SQFT: Record<
  ConstructionTier,
  {
    rate: number;
    label: string;
    specs: string[];
  }
> = {
  Basic: {
    rate: 1850,
    label: "Essential Build",
    specs: [
      "Standard RCC frame & chamber brick masonry",
      "Vitrified tile flooring & emulsion wall finish",
      "Standard UPVC windows & ISI electrical fittings",
    ],
  },
  Standard: {
    rate: 2250,
    label: "Modern Signature",
    specs: [
      "Primary Fe-550D steel & PPC/OPC branded cement",
      "2D/3D Vastu architectural plan + elevation louvers",
      "Teak main door, granite kitchen & branded CP fittings",
    ],
  },
  Luxury: {
    rate: 2850,
    label: "Architectural Luxury",
    specs: [
      "Custom cantilever elevation, natural stone & copper fins",
      "Italian-finish flooring, false ceilings & modular kitchen",
      "Bedroom wardrobes, smart provisions & terrace heat-proofing",
    ],
  },
};

export const SERVICE_MULTIPLIERS: Record<
  EstimatorServiceType,
  {
    factor: number;
    minFlatRatePerSqFt?: number;
    note: string;
  }
> = {
  "Turnkey Construction": {
    factor: 1.0,
    note: "Includes architectural plans, materials, labor, and site engineering.",
  },
  "Architectural Planning Only": {
    factor: 0.04,
    minFlatRatePerSqFt: 65,
    note: "Covers 2D floor plans, Vastu zoning, 3D elevation & structural drawings.",
  },
  "Interior & Facade Design": {
    factor: 0.38,
    note: "Covers modular kitchen, bedroom wardrobes, living paneling, bathroom vanity & facade.",
  },
  "Structural Renovation": {
    factor: 0.52,
    note: "Covers waterproofing, retrofitting, rewiring, flooring & new elevation finish.",
  },
};
