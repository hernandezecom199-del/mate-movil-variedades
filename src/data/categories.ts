import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    id: "casa",
    slug: "hogar-y-muebles",
    name: "Hogar y muebles",
    description: "Muebles y soluciones para organizar y disfrutar tu hogar.",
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
  {
    id: "jardin",
    slug: "jardin-y-exterior",
    name: "Jardín y exterior",
    description: "Mobiliario plegable para reuniones y espacios al aire libre.",
    icon: "tree",
  },
  {
    id: "bano",
    slug: "bano-y-plomeria",
    name: "Baño y plomería",
    description: "Equipamiento y soluciones para el baño y la instalación de agua.",
    icon: "bath",
  },
];
