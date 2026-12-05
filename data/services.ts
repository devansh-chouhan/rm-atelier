export interface ServiceDivision {
  slug: "design-build" | "interior-design" | "bespoke-furniture";
  number: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  overview: string;
  philosophy: string;
  idealFor: string;
  timeline: string;
  deliverables: string[];
  phases: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  highlights: Array<{
    label: string;
    value: string;
  }>;
}

export const ATELIER_SERVICES: ServiceDivision[] = [
  {
    slug: "design-build",
    number: "01",
    title: "Design & Build",
    shortTitle: "Design & Build",
    subtitle: "Complete architectural conception through turnkey site execution",
    heroImage: "/images/project-clerkenwell.jpg",
    heroAlt:
      "Converted heritage loft showcasing RM Atelier turnkey Design & Build architecture and stone joinery",
    overview:
      "Our comprehensive Design & Build commission carries a project seamlessly from raw shell or listed structure to quiet completion. By uniting architectural design, technical engineering, procurement, and site stewardship under one studio roof, nothing is diluted between drawing and hand-finished reality.",
    philosophy:
      "Great architecture relies on construction tolerances—the shadow gap beneath a floating plaster wall or the flush alignment of stone to oak. Managing execution in-house protects the poetic intent of every detail.",
    idealFor:
      "Full residential refurbishments, historic townhouse restorations, penthouse shells, and boutique hospitality sanctuaries requiring single-point accountability.",
    timeline: "6 – 18 Months depending on structural scope",
    deliverables: [
      "Initial consultation & site feasibility",
      "Comprehensive site analysis & measured survey",
      "Architectural concept development",
      "Spatial & structural interior planning",
      "Photorealistic 3D architectural lighting visualisation",
      "Curated material, stone & finish selection",
      "Full RIBA Stage 4 technical & joinery drawings",
      "Specialist contractor & artisan tender coordination",
      "Dedicated project management & cost governance",
      "On-site execution & weekly craft inspections",
      "Bespoke furniture styling & final white-glove installation",
    ],
    phases: [
      {
        step: "01",
        title: "Consultation & Site Analysis",
        detail:
          "Structural assessment, heritage constraints, daylight mapping, and establishing programme, budget parameters, and architectural ambition.",
      },
      {
        step: "02",
        title: "Concept, Planning & Visualisation",
        detail:
          "Volumetric spatial planning, material palette curation, and atmospheric 3D daylight studies before any walls are moved.",
      },
      {
        step: "03",
        title: "Technical Drawings & Contractor Coordination",
        detail:
          "1:5 architectural section packages, MEP coordination, bespoke stone/timber tender scheduling, and vetted master contractor appointment.",
      },
      {
        step: "04",
        title: "Site Execution, Styling & Installation",
        detail:
          "Continuous site management, workshop quality inspections, lighting scene programming, and final turnkey handover.",
      },
    ],
    highlights: [
      { label: "Accountability", value: "Single Studio Lead" },
      { label: "Drawing Detail", value: "1:1 & 1:5 Joinery" },
      { label: "Coverage", value: "UK, Europe & International" },
    ],
  },
  {
    slug: "interior-design",
    number: "02",
    title: "Interior Architecture & Design",
    shortTitle: "Design",
    subtitle: "Thoughtful spatial architecture, materiality, and lighting composition",
    heroImage: "/images/project-belgravia.jpg",
    heroAlt:
      "Georgian townhouse drawing room designed by RM Atelier featuring fluted oak paneling and travertine",
    overview:
      "Focused on spatial proportion, atmospheric lighting, and tactile materiality, our Interior Architecture & Design practice works alongside external architects or directly with private clients to sculpt serene, enduring interiors.",
    philosophy:
      "We treat interior architecture as sculptural volume rather than surface decoration—shaping thresholds, acoustic calm, and natural daylight before introducing a single object.",
    idealFor:
      "Private homes, apartments, galleries, and commercial ateliers seeking deep architectural direction alongside existing build teams.",
    timeline: "4 – 10 Months design & specification",
    deliverables: [
      "Architectural spatial planning & flow optimisation",
      "Interior architecture & bespoke millwork design",
      "Architectural & decorative lighting design",
      "Stone, lime plaster, timber & textile material selection",
      "Custom hardware & architectural detailing",
      "Complete furniture, art & object planning",
      "Final curation & spatial styling",
    ],
    phases: [
      {
        step: "01",
        title: "Spatial Planning & Interior Architecture",
        detail:
          "Reorganising room proportions, threshold alignments, ceiling coffers, and integrated storage walls for effortless movement.",
      },
      {
        step: "02",
        title: "Lighting & Material Direction",
        detail:
          "Warm-dimming architectural lighting plans paired with hand-sourced mineral plasters, honed limestones, and natural weaves.",
      },
      {
        step: "03",
        title: "Custom Detailing & Specification",
        detail:
          "Detailed elevation packages for kitchens, bathrooms, stair balustrades, and bespoke metalware issued for contractor execution.",
      },
      {
        step: "04",
        title: "Furniture Planning & Styling",
        detail:
          "Sourcing collectible vintage pieces, commissioning studio furniture, and curating final tactile objects.",
      },
    ],
    highlights: [
      { label: "Focus", value: "Space, Light & Material" },
      { label: "Collaboration", value: "Architect & Builder Ready" },
      { label: "Palette", value: "Bespoke Physical Sample Box" },
    ],
  },
  {
    slug: "bespoke-furniture",
    number: "03",
    title: "Bespoke Furniture",
    shortTitle: "Bespoke Furniture",
    subtitle: "Architectural objects and heirloom pieces crafted to individual spaces",
    heroImage: "/images/furniture-credenza.jpg",
    heroAlt:
      "Bespoke fluted oak credenza with travertine slab crafted by RM Atelier",
    overview:
      "Operating as an independent furniture house within the studio, we design and commission singular tables, credenzas, seating, and lighting tailored to exact architectural proportions, sightlines, and client rituals.",
    philosophy:
      "A bespoke object should belong to its room as naturally as a carved stone lintel—calibrated in scale, grain direction, and patina to anchor the architecture around it.",
    idealFor:
      "Private collectors, architectural residences, gallery lobbies, and hospitality suites seeking numbered or one-of-a-kind heirloom furniture.",
    timeline: "8 – 16 Weeks from prototype sign-off",
    deliverables: [
      "Custom furniture design & proportional studies",
      "Rare quarry stone, timber & metal exploration",
      "1:1 joinery & hardware detailing",
      "Full-scale mockups & finish prototyping",
      "Master artisan fabrication & craft supervision",
      "Custom dimensions, upholstery & hand-rubbed finishes",
      "White-glove global crating & in-situ installation",
    ],
    phases: [
      {
        step: "01",
        title: "Commission Brief & Material Exploration",
        detail:
          "Assessing room dimensions, daylight direction, and ergonomic use while selecting specific timber flitches or quarry stone slabs.",
      },
      {
        step: "02",
        title: "Furniture Detailing & Prototyping",
        detail:
          "CAD engineering, 1:1 edge-profile mockups, bronze patination trials, and ergonomic cushion density testing.",
      },
      {
        step: "03",
        title: "Workshop Craftsmanship",
        detail:
          "Hand-cut joinery and masonry crafted by partner workshops in England, Denmark, and northern Italy.",
      },
      {
        step: "04",
        title: "Production & Installation",
        detail:
          "Individual edition numbering, oil-curing, custom crating, and precise placement within your space.",
      },
    ],
    highlights: [
      { label: "Production", value: "Made to Measure" },
      { label: "Provenance", value: "Numbered Studio Pieces" },
      { label: "Workshops", value: "UK, Denmark & Italy" },
    ],
  },
];
