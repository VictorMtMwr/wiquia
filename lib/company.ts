export const COMPANY = {
  name: "WIQUIA SAS",
  shortName: "WIQUIA",
  tagline: "Energía Solar Inteligente para Colombia",
  description:
    "Somos una empresa antioqueña pionera en la región. Instalamos paneles solares para hogares e industrias, con proyectos culminados en Córdoba, Antioquia, Sucre y otros departamentos de Colombia.",
  email: "wquintanaavila@gmail.com",
  phone: "+57 320 784 8926",
  whatsapp: "573207848926",
  city: "Arboletes, Antioquia",
  address: "Arboletes, Antioquia, Colombia",
  hours: "Lun a Sáb · 8:00 a.m. – 6:00 p.m.",
  maps: {
    lat: 8.851111,
    lng: -76.427222,
    embedUrl:
      "https://maps.google.com/maps?q=8.851111,-76.427222+(Casco+urbano+Arboletes)&ll=8.851111,-76.427222&z=16&hl=es&t=m&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=8.851111,-76.427222",
  },
  regions: ["Antioquia", "Córdoba", "Sucre", "Otros departamentos"],
  partner: {
    name: "TAI ENERGY",
    url: "https://www.taienergy.cn/",
    logo: "/logo-tai-energy.png",
    title: "Respaldados por TAI ENERGY",
    description:
      "Instalamos con tecnología y productos de TAI ENERGY, fabricante fotovoltaico con más de 10 años de experiencia en paneles, inversores y sistemas solares.",
  },
} as const;

export const NAV = [
  { href: "#inicio", label: "Inicio" },
  { href: "#residencial", label: "Residencial" },
  { href: "#industrial", label: "Industrial" },
  { href: "#nosotros", label: "Nosotros" },
] as const;
