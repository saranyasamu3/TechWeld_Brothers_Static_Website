// ─────────────────────────────────────────────────────────────
//  SERVICES DATA — the single source for cards, popup & gallery
//  To add a service: copy one object, change slug/name/details,
//  and put its photos in /public/images/services/<slug>/
// ─────────────────────────────────────────────────────────────

export type ServiceImage = {
  src: string;
  title: string;
};

export type Service = {
  slug: string; // used in URLs: /gallery/?service=<slug>
  name: string;
  icon: string; // emoji keeps it dependency-free; swap for an SVG if you like
  short: string; // one-line summary shown on the card
  details: string[]; // bullet points shown on the card / services page
  images: ServiceImage[];
};

const img = (slug: string, file: string, title: string): ServiceImage => ({
  src: `/images/services/${slug}/${file}`,
  title,
});

export const services: Service[] = [
  {
    slug: "precision-welding",
    name: "Precision Welding",
    icon: "🔥",
    short: "Arc, MIG and TIG welding for strong, clean and long-lasting joints.",
    details: ["MIG / TIG / Arc welding", "Mild steel & stainless steel", "On-site welding service"],
    images: [
      { src: "/images/brand/welding-crop.jpg", title: "Welding in progress" },
      img("precision-welding", "1.svg", "MIG Welding Joint"),
      img("precision-welding", "2.svg", "TIG Stainless Weld"),
      img("precision-welding", "3.svg", "Structural Beam Weld"),
      img("precision-welding", "4.svg", "Pipe Welding"),
    ],
  },
  {
    slug: "gate-grill-work",
    name: "Gate & Grill Work",
    icon: "🚪",
    short: "Main gates, sliding gates and window grills made to your design.",
    details: ["Swing & sliding gates", "Window & balcony grills", "Rust-proof painting"],
    images: [
      img("gate-grill-work", "1.svg", "Main Gate Design"),
      img("gate-grill-work", "2.svg", "Sliding Gate"),
      img("gate-grill-work", "3.svg", "Window Grill"),
      img("gate-grill-work", "4.svg", "Compound Gate"),
    ],
  },
  {
    slug: "metal-fabrication",
    name: "Metal Fabrication",
    icon: "⚙️",
    short: "Steel structures, frames and sheet metal work for homes and industry.",
    details: ["Structural steel frames", "Industrial sheds", "Sheet metal & machine bases"],
    images: [
      img("metal-fabrication", "1.svg", "Steel Frame Structure"),
      img("metal-fabrication", "2.svg", "Industrial Shed Frame"),
      img("metal-fabrication", "3.svg", "Sheet Metal Work"),
      img("metal-fabrication", "4.svg", "Machine Base Frame"),
    ],
  },
  {
    slug: "roofing-works",
    name: "Roofing Works",
    icon: "🏠",
    short: "Metal roofing sheets, trusses and parking sheds built to last.",
    details: ["Roofing sheet installation", "Truss fabrication", "Car parking & terrace sheds"],
    images: [
      { src: "/images/brand/roofing-crop.jpg", title: "Roofing works" },
      img("roofing-works", "1.svg", "Metal Roofing Sheet"),
      img("roofing-works", "2.svg", "Truss Installation"),
      img("roofing-works", "3.svg", "Car Parking Shed"),
      img("roofing-works", "4.svg", "Terrace Roofing"),
    ],
  },
  {
    slug: "custom-designs",
    name: "Custom Designs",
    icon: "🛠️",
    short: "Unique decorative and functional metal work, made to order.",
    details: ["Decorative panels", "Furniture frames", "Name boards & signage frames"],
    images: [
      img("custom-designs", "1.svg", "Decorative Panel"),
      img("custom-designs", "2.svg", "Custom Furniture Frame"),
      img("custom-designs", "3.svg", "Name Board Frame"),
      img("custom-designs", "4.svg", "Laser-cut Design"),
    ],
  },
  {
    slug: "staircase-railing",
    name: "Staircase & Railings",
    icon: "🪜",
    short: "Spiral staircases, handrails and balcony railings in MS and SS.",
    details: ["Spiral & straight staircases", "SS / MS handrails", "Balcony & glass railings"],
    images: [
      img("staircase-railing", "1.svg", "Spiral Staircase"),
      img("staircase-railing", "2.svg", "SS Handrail"),
      img("staircase-railing", "3.svg", "Balcony Railing"),
      img("staircase-railing", "4.svg", "Glass Railing Frame"),
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
