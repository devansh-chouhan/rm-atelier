export interface PhilosophyPrinciple {
  number: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface ProcessStage {
  stage: string;
  title: string;
  summary: string;
  deliverable: string;
}

export interface StudioImageryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: string;
  aspect: "portrait" | "landscape" | "square";
}

export const STUDIO_INFO = {
  name: "RM Atelier",
  shortMark: "RM",
  tagline: "Luxury Lifestyle · Interior Architecture",
  heroHeadline: "Bespoke Spaces Crafted for Timeless Living",
  heroSupporting: "THE INTERIOR DESIGN PRACTICE OF R MALVI",
  foundedYear: "2018",
  philosophyExcerpt:
    "Founded by architect R. Malvi, the practice operates at the quiet threshold between spatial permanence and tactile intimacy—treating every wall, joinery shadow line, and bespoke object as a single continuous architectural thought.",
  story: [
    "RM Atelier began in 2018 inside a converted letterpress room in Clerkenwell, London, after a decade of architectural practice spanning Copenhagen and Zurich. Rather than separating the building envelope from the objects placed within it, the studio was established to treat interior architecture, natural materiality, and bespoke furniture as one unified discipline.",
    "Each commission begins with quiet observation: how northern daylight travels across lime plaster at four in the afternoon, where a hand rests on oiled oak, and how acoustic stillness can alter the rhythm of domestic life. We accept a purposefully limited number of commissions each year so that the studio remains intimately involved from initial feasibility sketches through on-site joinery installation.",
    "Our work rejects seasonal ornamentation in favour of quiet longevity—honouring unsealed travertine, hand-troweled mineral lime, smoked European oak, and patinated bronze that deepen in character over decades of habitation.",
  ],
  designer: {
    name: "R. Malvi",
    role: "Founder & Principal Interior Architect",
    credentials: "M.Arch (KADK Copenhagen) · ARB / RIBA",
    portrait: "/images/studio-founder.jpg",
    portraitAlt:
      "R. Malvi, founder and principal architect of RM Atelier, studying architectural drawings and material swatches in the Clerkenwell studio",
    biography: [
      "Trained in Copenhagen at the Royal Danish Academy before completing architectural commissions in London and Zurich, R. Malvi founded RM Atelier to bridge Nordic tectonic restraint with historic European craft.",
      "His practice is shaped by an enduring fascination with monastic proportion, vernacular masonry, and twentieth-century cabinetmaking—where structural honesty eliminates the need for decorative excess.",
    ],
    quote:
      "We believe in the art of thoughtful curation, weaving heritage and modern comfort into the places you call home.",
    influences: [
      "Danish tectonic timber joinery and daylight choreography",
      "Italian monolithic stone masonry and mineral lime surfaces",
      "Japanese ma (negative space) and threshold transitions",
      "Mid-century studio cabinetmaking and bronze casting",
    ],
    perspective:
      "When we design a chair or a dining table for a residence, we are not accessorising an interior; we are extending the architecture into human scale—where timber grain meets hand and stone anchors stillness.",
  },
  principles: [
    {
      number: "01",
      title: "Simplicity with Intention",
      subtitle: "Proportion over ornament",
      description:
        "Restraint is never emptiness. Every recess, threshold, and shadow gap is calibrated to calm visual noise and heighten spatial clarity.",
    },
    {
      number: "02",
      title: "Material Honesty",
      subtitle: "Living surfaces that age",
      description:
        "We work exclusively with raw, authentic substrates—unsealed limestone, mineral lime plaster, solid timber, and unlacquered brass—allowing patina to record time.",
    },
    {
      number: "03",
      title: "Timelessness over Trends",
      subtitle: "Architecture for decades",
      description:
        "Our spaces resist stylistic cycles. By grounding each project in structural proportion and vernacular craft, interiors remain relevant across generations.",
    },
    {
      number: "04",
      title: "Craftsmanship & Joinery",
      subtitle: "The intelligence of the hand",
      description:
        "Close collaboration with master stonemasons, metalworkers, and cabinetmakers ensures every millimetre of execution honours the drawing.",
    },
    {
      number: "05",
      title: "Function & Emotion",
      subtitle: "Choreographing daily rituals",
      description:
        "From morning coffee light to acoustic hush in a reading library, technical precision exists to nurture quiet human comfort.",
    },
    {
      number: "06",
      title: "Attention to Detail",
      subtitle: "Tactile resolution",
      description:
        "Door pulls turned in solid bronze, flush skirting reveals, and hand-rubbed oil finishes define the quiet integrity felt at close range.",
    },
  ] satisfies PhilosophyPrinciple[],
  process: [
    {
      stage: "01",
      title: "Research",
      summary:
        "Site archaeology, solar orientation study, heritage context review, and intimate conversations around daily rituals.",
      deliverable: "Spatial Brief & Feasibility Dossier",
    },
    {
      stage: "02",
      title: "Concept",
      summary:
        "Establishing the architectural thesis, poetic references, volumetric rhythm, and emotional atmosphere of the space.",
      deliverable: "Architectural Narrative & Mood Studies",
    },
    {
      stage: "03",
      title: "Spatial Planning",
      summary:
        "Refining circulation, sightlines, ceiling datum lines, natural light thresholds, and functional zoning.",
      deliverable: "Measured General Arrangement Plans",
    },
    {
      stage: "04",
      title: "Material Exploration",
      summary:
        "Curating bespoke stone quarries, timber cuts, limewash pigment trials, woven textiles, and patinated hardware.",
      deliverable: "Physical Materiality Box & Sample Library",
    },
    {
      stage: "05",
      title: "Design Development",
      summary:
        "Translating every architectural junction, lighting fixture, and bespoke furniture piece into 1:5 and 1:1 technical drawings.",
      deliverable: "Joinery, MEP & Bespoke Object Drawings",
    },
    {
      stage: "06",
      title: "Execution",
      summary:
        "Rigorous site supervision, artisan workshop inspections, contractor coordination, and tolerance verification.",
      deliverable: "Site Stewardship & Quality Sign-off",
    },
    {
      stage: "07",
      title: "Final Space",
      summary:
        "Placement of commissioned furniture, tactile art curation, lighting scene calibration, and serene handover.",
      deliverable: "Completed Residence & Care Monograph",
    },
  ] satisfies ProcessStage[],
  studioImagery: [
    {
      id: "process-flatlay",
      src: "/images/studio-process.jpg",
      alt: "Architectural tracing plans, travertine stone blocks, smoked oak swatches, and patinated brass hardware on the studio workbench",
      caption: "Materiality study & hand-drafted joinery sections, Clerkenwell",
      category: "Material Samples",
      aspect: "landscape",
    },
    {
      id: "process-founder",
      src: "/images/studio-founder.jpg",
      alt: "Principal architect R. Malvi studying architectural floor plans and finish swatches in the studio",
      caption: "Morning review in the Clerkenwell studio library",
      category: "Studio Workspace",
      aspect: "portrait",
    },
    {
      id: "process-credenza",
      src: "/images/furniture-credenza.jpg",
      alt: "Fluted smoked oak and honed travertine detail on bespoke studio credenza",
      caption: "Cabinetmaking trial — fluted European oak & unsealed travertine",
      category: "Furniture Details",
      aspect: "portrait",
    },
    {
      id: "process-kyoto",
      src: "/images/project-kyoto.jpg",
      alt: "Architectural threshold showing timber joinery and soft filtered courtyard daylight",
      caption: "Threshold proportion and cedar joinery calibration",
      category: "Architectural Study",
      aspect: "landscape",
    },
  ] satisfies StudioImageryItem[],
  contact: {
    // Editable placeholders for studio details
    addressLine1: "14 Sekforde Street, Clerkenwell",
    addressLine2: "London EC1R 0HD, United Kingdom",
    addressNote: "Studio visits strictly by prior appointment",
    email: "studio@rmatelier.example",
    pressEmail: "press@rmatelier.example",
    phone: "+44 (0) 20 7946 0184",
    hours: "Monday – Friday, 09:30 – 18:00 GMT",
    coordinatesLabel: "51.5238° N, 0.1046° W",
    socials: [
      { label: "Instagram", href: "https://instagram.com/rmatelier.example" },
      { label: "Pinterest", href: "https://pinterest.com/rmatelier.example" },
      { label: "LinkedIn", href: "https://linkedin.com/company/rmatelier-example" },
      { label: "ArchDaily", href: "https://archdaily.com" },
    ],
  },
};
