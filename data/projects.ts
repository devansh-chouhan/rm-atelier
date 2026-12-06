export type ProjectCategory =
  | "Residential"
  | "Private Homes"
  | "Apartments"
  | "Hospitality"
  | "Commercial"
  | "Furniture";

export interface ProjectGalleryImage {
  src: string;
  alt: string;
  caption: string;
  layout: "full" | "wide" | "portrait" | "split";
}

export interface ProjectItem {
  slug: string;
  number: string;
  title: string;
  location: string;
  country: string;
  year: string;
  category: ProjectCategory;
  categories: ProjectCategory[];
  featured: boolean;
  proportion: "tall" | "wide" | "editorial";
  coverImage: string;
  coverAlt: string;
  shortDescription: string;
  intro: string;
  concept: string;
  story: string[];
  materials: string[];
  furnitureDetails: string[];
  specifications: Array<{ label: string; value: string }>;
  gallery: ProjectGalleryImage[];
}

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Residential",
  "Private Homes",
  "Apartments",
  "Hospitality",
  "Commercial",
  "Furniture",
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "clerkenwell-foundry-loft",
    number: "01",
    title: "Clerkenwell Foundry Loft",
    location: "London",
    country: "United Kingdom",
    year: "2026",
    category: "Apartments",
    categories: ["Apartments", "Residential"],
    featured: true,
    proportion: "tall",
    coverImage: "/images/project-clerkenwell.jpg",
    coverAlt:
      "Clerkenwell Foundry Loft featuring soaring timber columns, lime-plaster walls, and monolithic limestone kitchen island",
    shortDescription:
      "A former Victorian ironworks reimagined around a monolithic limestone hearth, smoked oak joinery, and northern loft light.",
    intro:
      "Carved inside an 1884 Clerkenwell warehouse, this 310 sqm residence strips away decades of drywall partitions to let raw cast-iron columns and four-metre Douglas fir joists dictate a calm domestic rhythm.",
    concept:
      "Rather than domesticating the industrial shell with ornate partitions, we inserted two freestanding architectural volumes—a smoked-oak sleeping pavilion and a honed Belgian bluestone culinary monolith—leaving the perimeter light unobstructed.",
    story: [
      "The original warehouse floor suffered from uneven Victorian timber boarding and acoustic echo. Working with specialist limewrights, we laid wide-plank Dinesen heart-oak boards over acoustic battens and finished every perimeter brick wall in breathable chalk-toned mineral lime plaster.",
      "In the main living volume, morning light enters through tall steel-framed crittall apertures and washes across the unsealed limestone island, casting crisp geometric shadows that shift throughout the day.",
      "Every door pull, cabinet recess, and lighting canopy was custom-cast in sulfur-patinated bronze by our partner foundry in Shropshire, ensuring tactile continuity from entrance threshold to bathhouse.",
    ],
    materials: [
      "Hand-troweled mineral lime plaster in Warm Chalk",
      "Honed Belgian bluestone & Roman travertine",
      "Kiln-smoked European oak joinery",
      "Sulfur-patinated cast bronze hardware",
    ],
    furnitureDetails: [
      "Sekforde Fluted Credenza (custom 2600 mm length)",
      "Bespoke low-slung Belgian linen sectional",
      "Patina bronze architectural pendant over dining plinth",
    ],
    specifications: [
      { label: "Location", value: "Clerkenwell, London" },
      { label: "Area", value: "310 sq m / 3,340 sq ft" },
      { label: "Completion", value: "January 2026" },
      { label: "Scope", value: "Full Design & Build" },
      { label: "Lead Architect", value: "RM Atelier" },
    ],
    gallery: [
      {
        src: "/images/hero-living.jpg",
        alt: "Main living pavilion with monolithic travertine fireplace and smoked oak ceiling beams",
        caption: "Living pavilion — morning northern daylight across limewash plaster",
        layout: "full",
      },
      {
        src: "/images/furniture-credenza.jpg",
        alt: "Custom fluted smoked oak credenza with recessed travertine top",
        caption: "Bespoke fluted oak storage running parallel to the dining threshold",
        layout: "portrait",
      },
      {
        src: "/images/studio-process.jpg",
        alt: "Architectural joinery drawings and stone samples prepared for the loft",
        caption: "Material board & 1:5 joinery details developed during Stage 4",
        layout: "wide",
      },
    ],
  },
  {
    slug: "kamo-courtyard-pavilion",
    number: "02",
    title: "Kamo Courtyard Pavilion",
    location: "Kyoto",
    country: "Japan",
    year: "2025",
    category: "Private Homes",
    categories: ["Private Homes", "Residential"],
    featured: true,
    proportion: "wide",
    coverImage: "/images/project-kyoto.jpg",
    coverAlt:
      "Kamo Courtyard Pavilion with oiled cedar joinery, limestone floors, and sliding doors opening onto a quiet moss garden",
    shortDescription:
      "A dialogue between Japanese spatial restraint and Nordic timber craft, organised around a contemplative moss courtyard.",
    intro:
      "Set along a quiet residential lane east of the Kamo River, this private family house unfolds as a sequence of low cedar pavilions framing three pocket gardens.",
    concept:
      "Guided by the concept of ma—the charged interval between objects—sliding Yoshino cedar screens dissolve the boundary between interior limestone plinths and rain-washed courtyard moss.",
    story: [
      "Local master carpenters executed all mortise-and-tenon cedar joinery without exposed metal fasteners, pairing traditional Japanese kumiko proportion with heavier Nordic timber sections.",
      "Filtered daylight passes through handmade washi transoms onto honed limestone slabs warmed hydronically from beneath, allowing bare-foot living across every season.",
      "Custom walnut seating and bronze tea cabinetry were fabricated between London and Kyoto, arriving at completion as part of the house's permanent architecture.",
    ],
    materials: [
      "Unstained Yoshino Japanese cedar",
      "Honed Jura limestone floor slabs",
      "Handmade Kurotani washi paper screens",
      "Oiled European walnut & bridle leather",
    ],
    furnitureDetails: [
      "Kamo Architectural Lounge Chair (Pair, Edition 01 & 02)",
      "Low cedar tatami-proportioned tea plinth",
      "Custom mortised library shelving",
    ],
    specifications: [
      { label: "Location", value: "Sakyo-ku, Kyoto" },
      { label: "Area", value: "265 sq m / 2,850 sq ft" },
      { label: "Completion", value: "October 2025" },
      { label: "Scope", value: "Interior Architecture & Bespoke Furniture" },
      { label: "Collaborators", value: "Nakamura Timber Craft" },
    ],
    gallery: [
      {
        src: "/images/project-kyoto.jpg",
        alt: "Interior threshold looking out onto moss courtyard",
        caption: "Primary threshold framing the eastern moss garden",
        layout: "full",
      },
      {
        src: "/images/furniture-lounge-chair.jpg",
        alt: "Kamo Architectural Lounge Chair crafted in walnut and Belgian linen",
        caption: "Kamo Lounge Chair prototyped specifically for the reading alcove",
        layout: "portrait",
      },
    ],
  },
  {
    slug: "eaton-terrace-townhouse",
    number: "03",
    title: "Eaton Terrace Townhouse",
    location: "London",
    country: "United Kingdom",
    year: "2025",
    category: "Private Homes",
    categories: ["Private Homes", "Residential"],
    featured: true,
    proportion: "editorial",
    coverImage: "/images/project-belgravia.jpg",
    coverAlt:
      "Eaton Terrace Townhouse drawing room featuring fluted smoked oak paneling and arched stone doorway",
    shortDescription:
      "Restoring vertical calm to a Grade II listed Belgravia residence through fluted oak panelling and monolithic stone portals.",
    intro:
      "Spanning five narrow storeys in Belgravia, Eaton Terrace demanded a disciplined architectural intervention capable of honouring Georgian cornicing while introducing monastic quiet.",
    concept:
      "Rather than mimicking nineteenth-century ornament, we introduced crisp arched limestone portals and full-height fluted oak panelling that frame sightlines from the front drawing room deep into the rear garden.",
    story: [
      "Every historic floor level was subtly re-levelled and unified under pale limewash plaster, allowing natural south-western light to bounce effortlessly up the stairwell void.",
      "In the first-floor salon, concealed library doors disappear into continuous smoked oak fluting, preserving uninterrupted wall planes around a sculpted Roman travertine hearth.",
    ],
    materials: [
      "Fluted smoked European oak panelling",
      "Unfilled vein-cut Roman travertine",
      "Natural undyed Belgian wool bouclé",
      "Hand-rubbed limewash wall finishes",
    ],
    furnitureDetails: [
      "Vespera Monolith Dining Table (2800 mm)",
      "Bespoke curved bouclé salon chairs",
      "Turned alabaster wall sconces",
    ],
    specifications: [
      { label: "Location", value: "Belgravia, London" },
      { label: "Area", value: "420 sq m / 4,520 sq ft" },
      { label: "Completion", value: "June 2025" },
      { label: "Scope", value: "Full Design & Build (Grade II Listed)" },
      { label: "Lead Architect", value: "RM Atelier" },
    ],
    gallery: [
      {
        src: "/images/project-belgravia.jpg",
        alt: "First floor drawing room with arched limestone doorway and fluted oak",
        caption: "Drawing room threshold into the private study",
        layout: "portrait",
      },
      {
        src: "/images/furniture-dining-table.jpg",
        alt: "Monolithic travertine dining table in sunlit Georgian room",
        caption: "Roman travertine dining table anchored beneath restored Georgian plasterwork",
        layout: "wide",
      },
    ],
  },
  {
    slug: "nordhavn-harbour-residence",
    number: "04",
    title: "Nordhavn Harbour Residence",
    location: "Copenhagen",
    country: "Denmark",
    year: "2024",
    category: "Apartments",
    categories: ["Apartments", "Residential"],
    featured: true,
    proportion: "wide",
    coverImage: "/images/project-copenhagen.jpg",
    coverAlt:
      "Nordhavn Harbour Residence dining room with wide pale Douglas fir planks and travertine table overlooking northern light",
    shortDescription:
      "Pale Douglas fir planks, chalk plaster, and sculpted stone surfaces tuned to shifting Scandinavian harbour light.",
    intro:
      "Occupying the top floor of a former grain silo warehouse in Copenhagen's Nordhavn district, this 220 sqm apartment frames wide horizontal views across the Øresund strait.",
    concept:
      "To echo the pale maritime horizon without feeling austere, we selected lye-treated Douglas fir floorboards spanning eight metres uninterrupted alongside warm chalk plaster and hand-oiled oak cabinetry.",
    story: [
      "Nordic light enters horizontally throughout winter months; every material surface was chosen for matte light diffusion rather than glossy reflection.",
      "The open kitchen and dining room revolve around a custom stone dining table and low cantilevered shelving that sits below window sill datum so the sea line remains continuous.",
    ],
    materials: [
      "Lye & white-oil treated Dinesen Douglas fir",
      "Warm chalk mineral clay plaster",
      "Honed Silver Travertine",
      "Saddle leather & oiled Danish oak",
    ],
    furnitureDetails: [
      "Vespera Monolith Dining Table in Silver Travertine",
      "Bespoke Danish oak dining chairs",
      "Integrated Douglas fir window bench",
    ],
    specifications: [
      { label: "Location", value: "Nordhavn, Copenhagen" },
      { label: "Area", value: "220 sq m / 2,368 sq ft" },
      { label: "Completion", value: "November 2024" },
      { label: "Scope", value: "Interior Architecture & Styling" },
      { label: "Lead Architect", value: "RM Atelier" },
    ],
    gallery: [
      {
        src: "/images/project-copenhagen.jpg",
        alt: "Harbourfront dining room bathed in northern afternoon light",
        caption: "Harbourfront dining room at late afternoon",
        layout: "full",
      },
      {
        src: "/images/project-zurich.jpg",
        alt: "Patinated bronze and ash console table in entry corridor",
        caption: "Entrance gallery featuring the Limmat Mortise Console",
        layout: "wide",
      },
    ],
  },
  {
    slug: "casa-ravello-sanctuary",
    number: "05",
    title: "Casa Ravello Sanctuary",
    location: "Ravello",
    country: "Italy",
    year: "2025",
    category: "Hospitality",
    categories: ["Hospitality"],
    featured: false,
    proportion: "tall",
    coverImage: "/images/project-amalfi.jpg",
    coverAlt:
      "Casa Ravello Sanctuary coastal suite with vaulted lime plaster ceiling, olive wood bench, and sheer linen drapery",
    shortDescription:
      "Six intimate hillside suites carved from historic vaulted masonry, olive wood, and sun-bleached coastal linen.",
    intro:
      "Perched high above the Tyrrhenian Sea in Ravello, this boutique hospitality sanctuary restores a sixteenth-century stone monastery into six quiet private suites.",
    concept:
      "Instead of conventional hotel amenities, each suite reads as an architect's summer study—vaulted hand-troweled lime ceilings, monolithic stone washbasins, and timber shutters filtering Mediterranean glare.",
    story: [
      "Working alongside Campanian stone artisans, we preserved original vaulted masonry while integrating discreet radiant cooling beneath hand-chiselled travertine slabs.",
      "Unbleached linen curtains soften the threshold to private lemon-grove loggias, moving gently in the afternoon coastal breeze.",
    ],
    materials: [
      "Traditional Campanian slaked lime plaster",
      "Reclaimed Calabrian olive wood",
      "Chiselled Amalfi limestone",
      "Sun-washed heavyweight Italian linen",
    ],
    furnitureDetails: [
      "Bespoke olive wood daybeds and corridor benches",
      "Carved stone bedside plinths",
      "Hand-woven terracotta-dyed wool throws",
    ],
    specifications: [
      { label: "Location", value: "Ravello, Amalfi Coast" },
      { label: "Scale", value: "6 Private Suites · 580 sq m" },
      { label: "Completion", value: "May 2025" },
      { label: "Scope", value: "Hospitality Architecture & Furniture" },
      { label: "Client", value: "Casa Ravello Hospitality" },
    ],
    gallery: [
      {
        src: "/images/project-amalfi.jpg",
        alt: "Vaulted coastal suite opening toward Mediterranean daylight",
        caption: "Suite 04 — Vaulted plaster sanctuary and reclaimed olive wood bench",
        layout: "portrait",
      },
      {
        src: "/images/hero-living.jpg",
        alt: "Shared reading salon with travertine hearth",
        caption: "Communal library & evening aperitivo salon",
        layout: "wide",
      },
    ],
  },
  {
    slug: "limmat-gallery-atelier",
    number: "06",
    title: "Limmat Gallery & Atelier",
    location: "Zurich",
    country: "Switzerland",
    year: "2024",
    category: "Commercial",
    categories: ["Commercial", "Furniture"],
    featured: false,
    proportion: "wide",
    coverImage: "/images/project-zurich.jpg",
    coverAlt:
      "Limmat Gallery and Atelier in Zurich with blackened steel shelving, honed basalt floor, and warm oak acoustic ceiling baffles",
    shortDescription:
      "A private art foundation and collector reading room anchored in honed basalt, blackened steel, and warm oak acoustics.",
    intro:
      "Designed for an independent art advisory and sculptural objects foundation beside the Limmat river, this commercial space bridges exhibition stillness with intimate client hospitality.",
    concept:
      "Dark honed basalt floors ground the exhibition room while warm acoustic oak ceiling baffles soften reverberation and frame dramatic gallery skylights.",
    story: [
      "Blackened mild steel vitrines span the western wall without visible bracketry, housing archival monographs and small-scale ceramic works.",
      "At the heart of the gallery sits our bespoke patinated bronze and ash console alongside private consultation tables crafted in smoked oak.",
    ],
    materials: [
      "Honed Swiss dark basalt slabs",
      "Oil-blackened hot-rolled steel",
      "Quarter-sawn European oak baffles",
      "Patinated cast bronze",
    ],
    furnitureDetails: [
      "Limmat Mortise Console (Prototype 01)",
      "6-metre bespoke oak library table",
      "Architectural blackened steel vitrine system",
    ],
    specifications: [
      { label: "Location", value: "Zurich, Switzerland" },
      { label: "Area", value: "195 sq m / 2,100 sq ft" },
      { label: "Completion", value: "March 2024" },
      { label: "Scope", value: "Commercial Architecture & Custom Objects" },
      { label: "Client", value: "Limmat Kunststiftung" },
    ],
    gallery: [
      {
        src: "/images/project-zurich.jpg",
        alt: "Main gallery workspace with oak acoustic baffles and basalt floors",
        caption: "Main exhibition room and collector consultation table",
        layout: "full",
      },
      {
        src: "/images/project-zurich.jpg",
        alt: "Limmat Mortise Console in patinated bronze and Alpine ash",
        caption: "Limmat Mortise Console positioned along the private archive corridor",
        layout: "wide",
      },
    ],
  },
  {
    slug: "vespera-object-study",
    number: "07",
    title: "Vespera Object Study",
    location: "Milan",
    country: "Italy",
    year: "2026",
    category: "Furniture",
    categories: ["Furniture"],
    featured: false,
    proportion: "editorial",
    coverImage: "/images/furniture-dining-table.jpg",
    coverAlt:
      "Vespera Object Study gallery presentation showcasing monolithic Roman travertine dining table",
    shortDescription:
      "An architectural furniture presentation exploring geological weight, fluted oak joinery, and cast bronze tension.",
    intro:
      "Staged inside a seventeenth-century Brera courtyard gallery during Milan Design Week, Vespera Object Study presents four numbered architectural furniture pieces conceived as room-scale sculptures.",
    concept:
      "Each piece investigates how architectural tectonics—columns, lintels, flutes, and mortises—translate cleanly to tactile domestic objects.",
    story: [
      "Visitors moved through four silent monochromatic rooms illuminated strictly by calibrated skylight and low grazing spots.",
      "All four works are now available to private collectors and architects as made-to-measure commissions through RM Atelier.",
    ],
    materials: [
      "Open-pore Roman & Silver Travertine",
      "Kiln-smoked oak & European walnut",
      "Sulfur-patinated cast bronze",
      "Unbleached Belgian linen",
    ],
    furnitureDetails: [
      "Vespera Monolith Dining Table",
      "Sekforde Fluted Credenza",
      "Kamo Architectural Lounge Chair",
      "Limmat Mortise Console",
    ],
    specifications: [
      { label: "Exhibition", value: "Brera, Milan" },
      { label: "Edition", value: "Series IV — 4 Architectural Objects" },
      { label: "Year", value: "2026" },
      { label: "Scope", value: "Bespoke Furniture Collection" },
      { label: "Availability", value: "Commissioned to Order" },
    ],
    gallery: [
      {
        src: "/images/furniture-dining-table.jpg",
        alt: "Vespera Monolith Dining Table",
        caption: "Vespera Monolith Dining Table — Roman travertine",
        layout: "full",
      },
      {
        src: "/images/furniture-credenza.jpg",
        alt: "Sekforde Fluted Credenza",
        caption: "Sekforde Fluted Credenza — smoked oak and stone",
        layout: "portrait",
      },
      {
        src: "/images/furniture-lounge-chair.jpg",
        alt: "Kamo Architectural Lounge Chair",
        caption: "Kamo Architectural Lounge Chair — oiled walnut and linen",
        layout: "portrait",
      },
    ],
  },
];
