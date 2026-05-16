export const site = {
  name: "Black Optics",
  nameCn: "黑光",
  tagline: "Engineering Light. Globally.",
  legalName: "Black Optics Technology Co., Ltd.",
  hq: "Shenzhen · Guangdong · China",
  founded: 2011,
  description:
    "Black Optics designs and manufactures high-performance LED systems for architectural, commercial and horticultural applications—shipped to 80+ countries.",
  stats: {
    countries: "80+",
    annualOutput: "52M",
    rdEngineers: "180+",
    factoryArea: "65,000m²",
  },
  contact: {
    email: "sales@blackoptics.com",
    phone: "+86 755 0000 0000",
    address: "No. 88 Guangming Avenue, Shenzhen, China 518000",
  },
};

export const navLinks = [
  {
    label: "Products",
    href: "/products/lighting",
    children: [
      { label: "Architectural Lighting", href: "/products/lighting" },
      { label: "Horticulture Grow Lights", href: "/products/horticulture" },
    ],
  },
  { label: "Technology", href: "/technology" },
  { label: "About", href: "/about" },
  { label: "Certifications", href: "/certifications" },
  { label: "Contact", href: "/contact" },
];
