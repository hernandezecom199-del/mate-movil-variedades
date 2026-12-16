import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    id: "casa",
    slug: "hogar-y-jardin",
    name: "Hogar y jardín",
    description: "Muebles, iluminación y artículos para interiores y exteriores.",
    icon: "armchair",
  },
  {
    id: "eletronicos",
    slug: "electronica",
    name: "Electrónica",
    description: "Audio, accesorios y dispositivos para todos los días.",
    icon: "smartphone",
  },
  {
    id: "herramientas",
    slug: "herramientas",
    name: "Herramientas",
    description: "Herramientas eléctricas, manuales y accesorios para tus proyectos.",
    icon: "wrench",
  },
  {
    id: "iluminacion",
    slug: "iluminacion",
    name: "Iluminación",
    description: "Lámparas de mesa, de pie y de techo.",
    icon: "lightbulb",
  },
];
