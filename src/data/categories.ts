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
    id: "moda",
    slug: "moda-y-accesorios",
    name: "Moda y accesorios",
    description: "Bolsos, mochilas y accesorios.",
    icon: "shirt",
  },
  {
    id: "esporte",
    slug: "deporte-y-tiempo-libre",
    name: "Deporte y tiempo libre",
    description: "Artículos para entrenar, pasear y disfrutar del tiempo libre.",
    icon: "dumbbell",
  },
];
