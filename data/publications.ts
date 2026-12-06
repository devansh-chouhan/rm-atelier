export interface EditorialArticle {
  number: string;
  title: string;
  author: string;
  readTime: string;
  excerpt: string;
  body: string[];
}

export interface BrandBookEdition {
  year: string;
  editionNumber: string;
  title: string;
  subtitle: string;
  coverImage: string;
  coverAlt: string;
  releaseDate: string;
  pages: string;
  isbnOrFormat: string;
  pdfUrl: string | null;
  pdfStatusLabel: string;
  intro: string;
  designerNote: string;
  featuredProjectSlugs: string[];
  featuredFurnitureIds: string[];
  articles: EditorialArticle[];
  gallery: Array<{
    src: string;
    alt: string;
    caption: string;
  }>;
  credits: Array<{ role: string; name: string }>;
}

export const BRAND_BOOKS: BrandBookEdition[] = [
  {
    year: "2026",
    editionNumber: "Edition IV",
    title: "Quiet Permanence",
    subtitle:
      "On geological weight, adaptive heritage, and objects built for slow habitation.",
    coverImage: "/images/brandbook-2026.jpg",
    coverAlt:
      "RM Atelier Brand Book Edition IV 2026 linen-bound monograph resting on travertine stone",
    releaseDate: "Autumn 2026",
    pages: "216 Pages · Thread-sewn Linen Hardcover",
    isbnOrFormat: "Print Folio & Digital Monograph",
    pdfUrl: null,
    pdfStatusLabel: "Digital Edition Available Online · Print Folio by Request",
    intro:
      "Our fourth annual publication gathers twelve months of architectural research across London, Kyoto, and Milan—examining how raw masonry, smoked timber, and quiet lighting repair our relationship with daily domestic rituals.",
    designerNote:
      "Every autumn we pause studio commissions for two weeks to edit this volume. Unlike a project brochure, the Brand Book preserves our unedited material trials, failed joinery prototypes, quarry field notes, and essays by the artisans who shape our rooms.",
    featuredProjectSlugs: ["clerkenwell-foundry-loft", "vespera-object-study"],
    featuredFurnitureIds: ["monolith-travertine-table", "clerkenwell-credenza"],
    articles: [
      {
        number: "Essay 01",
        title: "In Praise of Unsealed Stone",
        author: "RM Atelier",
        readTime: "7 min read",
        excerpt:
          "Why open-pore travertine and brushed limestone ask us to accept water marks, shadow, and living patina.",
        body: [
          "Modern specifications obsess over imperviousness—synthetic sealers that lock natural stone behind a glossy acrylic film. Yet the moment stone is sealed, it loses both its thermal breathability and its capacity to record life.",
          "Across our 2026 residences in Clerkenwell and Milan, we chose open-pore Roman travertine left completely raw beneath cold-honed mineral soap. Over years of daily meals and sunlit afternoons, its texture softens like ancient stair treads.",
        ],
      },
      {
        number: "Essay 02",
        title: "The Four-Millimetre Shadow Line",
        author: "Henrik Lind, Senior Joiner",
        readTime: "5 min read",
        excerpt:
          "How microscopic architectural reveals eliminate visual noise without sacrificing structural movement.",
        body: [
          "Timber breathes across seasons. Rather than fighting seasonal expansion with heavy architraves and cover moulds, a calibrated four-millimetre shadow gap lets lime plaster meet solid oak with calm precision.",
          "In Edition IV, we document twelve 1:1 junction drawings developed between our Clerkenwell workshop and site carpenters.",
        ],
      },
      {
        number: "Dialogue 03",
        title: "Light Before Objects: A Conversation in Kyoto",
        author: "RM Atelier & Kenji Nakamura",
        readTime: "9 min read",
        excerpt:
          "Notes from an autumn week studying threshold shadows, cedar joinery, and acoustic stillness.",
        body: [
          "When we began the Kamo Courtyard Pavilion, no furniture drawings existed for the first four months. Every afternoon was spent charting how rainlight enters beneath a deep timber eave.",
          "Only once the shadows felt balanced did we begin sketching the low walnut lounge chair and cedar tea plinth.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/hero-living.jpg",
        alt: "Spread photograph from Brand Book 2026 showing Clerkenwell living room",
        caption: "Chapter I — Clerkenwell Foundry Loft, morning northern light",
      },
      {
        src: "/images/studio-process.jpg",
        alt: "Material samples and tracing drawings documented in Edition IV",
        caption: "Chapter II — Mineral limewash & patinated bronze experiments",
      },
      {
        src: "/images/furniture-dining-table.jpg",
        alt: "Vespera Monolith Dining Table featured in furniture launches",
        caption: "Chapter IV — Series IV Furniture Launch in Milan",
      },
    ],
    credits: [
      { role: "Editorial Direction", name: "RM Atelier" },
      { role: "Architectural Photography", name: "Studio Archive & Collaborators" },
      { role: "Typography & Grid", name: "RM Atelier Editorial Press" },
      { role: "Paper Stock", name: "Fedrigoni Materica Limestone 120gsm" },
    ],
  },
  {
    year: "2025",
    editionNumber: "Edition III",
    title: "Thresholds of Craft",
    subtitle:
      "Documenting courtyard architecture, historic townhouse restorations, and collaborative joinery.",
    coverImage: "/images/brandbook-2025.jpg",
    coverAlt:
      "RM Atelier Brand Book Edition III 2025 charcoal cloth monograph on oak timber",
    releaseDate: "Autumn 2025",
    pages: "192 Pages · Charcoal Buckram Hardcover",
    isbnOrFormat: "Digital Monograph Edition",
    pdfUrl: null,
    pdfStatusLabel: "Digital Edition Available Online",
    intro:
      "Edition III traces three major commissions completed across London, Kyoto, and the Amalfi Coast—celebrating the stonemasons, limewrights, and cabinetmakers behind our architectural interiors.",
    designerNote:
      "In 2025 our practice expanded its bespoke furniture workshop relationships in Kyoto and Campania. This edition examines vernacular craft traditions and how contemporary minimalism depends upon them.",
    featuredProjectSlugs: [
      "kamo-courtyard-pavilion",
      "eaton-terrace-townhouse",
      "casa-ravello-sanctuary",
    ],
    featuredFurnitureIds: ["kamo-lounge-chair"],
    articles: [
      {
        number: "Essay 01",
        title: "Adaptive Quiet in Listed Townhouses",
        author: "RM Atelier",
        readTime: "6 min read",
        excerpt:
          "Introducing contemporary spatial clarity within Grade II Georgian walls without erasing history.",
        body: [
          "Historic interiors often suffer from two extremes: museum-piece pastiche or clinical white-box erasure. At Eaton Terrace, we sought a third path—honouring tall sash daylight and lime plaster proportions while tightening architectural thresholds.",
        ],
      },
      {
        number: "Essay 02",
        title: "Lime, Salt Air, and Vaulted Masonry",
        author: "Marco Bellini, Master Plasterer",
        readTime: "5 min read",
        excerpt:
          "Field trials from Ravello testing slaked lime ratios against coastal humidity.",
        body: [
          "Working on sixteenth-century vaults above the Tyrrhenian Sea reminded us that traditional slaked lime remains unmatched in regulating humidity and diffusing southern glare.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/project-kyoto.jpg",
        alt: "Kamo Courtyard Pavilion featured in Brand Book 2025",
        caption: "Feature Monograph — Kamo Courtyard Pavilion, Kyoto",
      },
      {
        src: "/images/project-belgravia.jpg",
        alt: "Eaton Terrace Townhouse drawing room",
        caption: "Feature Monograph — Eaton Terrace Townhouse, London",
      },
      {
        src: "/images/project-amalfi.jpg",
        alt: "Casa Ravello coastal sanctuary suite",
        caption: "Feature Monograph — Casa Ravello Sanctuary, Italy",
      },
    ],
    credits: [
      { role: "Editorial Direction", name: "RM Atelier" },
      { role: "Contributing Essays", name: "Marco Bellini & Studio Team" },
      { role: "Binding", name: "Smyth-sewn Charcoal Bookcloth" },
    ],
  },
  {
    year: "2024",
    editionNumber: "Edition II",
    title: "Northern Light & Grain",
    subtitle:
      "Early studio studies on Scandinavian timber, acoustic calm, and gallery architecture.",
    coverImage: "/images/brandbook-2024.jpg",
    coverAlt:
      "RM Atelier Brand Book Edition II 2024 warm grey linen monograph on handmade paper",
    releaseDate: "Autumn 2024",
    pages: "168 Pages · Raw Grey Linen Softcover",
    isbnOrFormat: "Digital Monograph Edition",
    pdfUrl: null,
    pdfStatusLabel: "Digital Edition Available Online",
    intro:
      "Our second annual journal focuses on northern daylight, wide-plank Douglas fir interiors in Copenhagen, and the architectural discipline of private exhibition rooms in Zurich.",
    designerNote:
      "Edition II marks the launch of the Limmat Mortise Console and documents our earliest material archive in Clerkenwell.",
    featuredProjectSlugs: [
      "nordhavn-harbour-residence",
      "limmat-gallery-atelier",
    ],
    featuredFurnitureIds: ["limmat-bronze-console"],
    articles: [
      {
        number: "Essay 01",
        title: "Horizontal Daylight on the Øresund",
        author: "RM Atelier",
        readTime: "6 min read",
        excerpt:
          "How low-angle Nordic winter sun shaped material reflectance in Nordhavn.",
        body: [
          "At fifty-five degrees north, daylight enters rooms almost horizontally for half the year. Every timber oil and mineral plaster formula in Copenhagen was tested against afternoon harbour reflection.",
        ],
      },
      {
        number: "Essay 02",
        title: "Designing Acoustic Stillness for Art",
        author: "RM Atelier Technical Team",
        readTime: "4 min read",
        excerpt:
          "Replacing stark gallery drywall with quarter-sawn oak baffles and honed Swiss basalt.",
        body: [
          "In Zurich, acoustic absorption was integrated directly into structural ceiling fins, turning technical necessity into rhythmic architectural cadence.",
        ],
      },
    ],
    gallery: [
      {
        src: "/images/project-copenhagen.jpg",
        alt: "Nordhavn Harbour Residence dining space",
        caption: "Nordhavn Harbour Residence — Dinesen Douglas fir and travertine",
      },
      {
        src: "/images/project-zurich.jpg",
        alt: "Limmat Gallery & Atelier in Zurich",
        caption: "Limmat Gallery & Atelier — Zurich exhibition space",
      },
    ],
    credits: [
      { role: "Editorial Direction", name: "RM Atelier" },
      { role: "Studio Archive", name: "Clerkenwell Library" },
    ],
  },
];
