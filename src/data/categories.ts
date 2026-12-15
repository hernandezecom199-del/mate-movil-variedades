import type { Category } from "@/types/product";

export const categories: Category[] = [
  {
    id: "casa",
    slug: "casa-e-jardim",
    name: "Casa e jardim",
    description: "Móveis, iluminação e itens para dentro e fora de casa.",
    icon: "armchair",
  },
  {
    id: "eletronicos",
    slug: "eletronicos",
    name: "Eletrônicos",
    description: "Áudio, acessórios e aparelhos para o dia a dia.",
    icon: "smartphone",
  },
  {
    id: "moda",
    slug: "moda-e-acessorios",
    name: "Moda e acessórios",
    description: "Bolsas, mochilas e acessórios.",
    icon: "shirt",
  },
  {
    id: "esporte",
    slug: "esporte-e-lazer",
    name: "Esporte e lazer",
    description: "Itens para treinar, passear e aproveitar o tempo livre.",
    icon: "dumbbell",
  },
];
