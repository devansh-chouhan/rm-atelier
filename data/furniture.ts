export interface FurniturePiece {
  id: string;
  slug: string;
  name: string;
  edition: string;
  category: string;
  materials: string;
  dimensions: string;
  leadTime: string;
  description: string;
  craftNotes: string;
  image: string;
  alt: string;
  aspect: "portrait" | "landscape";
}

export const FURNITURE_COLLECTION: FurniturePiece[] = [
  {
    id: "monolith-travertine-table",
    slug: "soren-monolith-dining-table",
    name: "Vespera Monolith Dining Table",
    edition: "Numbered Edition · Series IV",
    category: "Dining & Gathering",
    materials: "Unsealed Roman Travertine, Recessed Brass Dowels",
    dimensions: "2800 × 1050 × 740 mm",
    leadTime: "12–14 Weeks",
    description:
      "Carved from three interlocking blocks of open-pore Roman travertine, balanced on twin fluted stone columns that anchor an entire dining room in geological stillness.",
    craftNotes:
      "Honed by hand in Verona using progressive diamond pads to preserve natural mineral cavities without resin fill.",
    image: "/images/furniture-dining-table.jpg",
    alt: "Vespera Monolith Dining Table in unsealed Roman travertine inside a sunlit architectural gallery",
    aspect: "landscape",
  },
  {
    id: "clerkenwell-credenza",
    slug: "sekforde-fluted-credenza",
    name: "Sekforde Fluted Credenza",
    edition: "Bespoke Commission · Custom Lengths",
    category: "Storage & Joinery",
    materials: "Kiln-Smoked European Oak, Honed Silver Travertine Top",
    dimensions: "2200 × 480 × 760 mm",
    leadTime: "10–12 Weeks",
    description:
      "A low architectural vessel defined by hand-planed vertical flutes, concealed brass pivot hinges, and an inset travertine plateau recessed 4 mm below the oak perimeter.",
    craftNotes:
      "Finished in raw cold-pressed linseed oil and beeswax for a dry matte lustre that resists sheen.",
    image: "/images/furniture-credenza.jpg",
    alt: "Sekforde Fluted Credenza crafted from smoked European oak with honed travertine top against limewash plaster",
    aspect: "portrait",
  },
  {
    id: "kamo-lounge-chair",
    slug: "kamo-sling-lounge-chair",
    name: "Kamo Architectural Lounge Chair",
    edition: "Studio Collection · Edition of 24",
    category: "Seating",
    materials: "Oiled European Walnut, Unbleached Belgian Linen, Bridle Leather",
    dimensions: "780 × 820 × 690 mm",
    leadTime: "8–10 Weeks",
    description:
      "Low-slung timber geometry suspended around tensioned saddle leather straps and deeply relaxed Belgian linen cushions tailored for unhurried reading.",
    craftNotes:
      "All primary frame joints are wedged mortise-and-tenon with zero exposed mechanical fasteners.",
    image: "/images/furniture-lounge-chair.jpg",
    alt: "Kamo Architectural Lounge Chair in oiled walnut and raw unbleached Belgian linen in dramatic side light",
    aspect: "portrait",
  },
  {
    id: "limmat-bronze-console",
    slug: "limmat-mortise-console",
    name: "Limmat Mortise Console",
    edition: "Atelier Series · Made to Measure",
    category: "Tables & Consoles",
    materials: "Patinated Cast Bronze, Aged Alpine Ash",
    dimensions: "1800 × 380 × 780 mm",
    leadTime: "10 Weeks",
    description:
      "Designed initially for gallery threshold corridors, pairing knife-thin patinated bronze legs with a hand-brushed Alpine ash plank showing deep cathedral grain.",
    craftNotes:
      "Bronze uprights are sulfur-patinated by hand and sealed with microcrystalline wax.",
    image: "/images/project-zurich.jpg",
    alt: "Limmat Mortise Console in patinated cast bronze and aged Alpine ash in a quiet corridor",
    aspect: "landscape",
  },
];
