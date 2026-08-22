export type Brand = {
  id: string;
  name: string;
  logo: string;
};

export const brands: Brand[] = [
  // todo: Pesca
  { id: "shimano", name: "Shimano", logo: "/images/brands/shimano.svg" },
  { id: "okuma", name: "Okuma", logo: "/images/brands/okuma.jpg" },
  { id: "rapala", name: "Rapala", logo: "/images/brands/Rapala.webp" },
  { id: "yo-zuri", name: "Yo-Zuri", logo: "/images/brands/yo-zuri.png" },
  { id: "yamaha", name: "Yamaha", logo: "/images/brands/Yamaha.png" },
  { id: "yellow-tail", name: "yellow-tail", logo: "/images/brands/yellowtail.jpg" },

  // todo: Ferretería
  { id: "truper", name: "Truper", logo: "/images/brands/truper.svg" },
  { id: "pretul", name: "Pretul", logo: "/images/brands/pretul.png" },
  { id: "surteck", name: "Surteck", logo: "/images/brands/surtek.png" },
  { id: "foset", name: "Foset", logo: "/images/brands/foset.png" },
  { id: "volteck", name: "Volteck", logo: "/images/brands/volteck.png" },
  { id: "iusa", name: "Iusa", logo: "/images/brands/iusa.png" },

  // todo: Hogar
  { id: "oster", name: "Oster", logo: "/images/brands/oster.png" },
  { id: "mabe", name: "Mabe", logo: "/images/brands/mabe.png" },

  // todo: Pinturas y acabados
  { id: "ultracolor", name: "Ultracolor", logo: "/images/brands/ultracolor.png" },

  // todo: Plomería / conexiones
  { id: "pyagsa", name: "Pyagsa", logo: "/images/brands/pyagsa.png" },
  { id: "igoto", name: "Igoto", logo: "/images/brands/igoto.webp" },

  // todo: Otras marcas
  { id: "royer", name: "Royer", logo: "/images/brands/royer.png" },
];