import type { Product, ProductImage } from "@/types/product";

/**
 * CATÁLOGO DA LOJA
 *
 * Todos os produtos abaixo são DEMONSTRATIVOS (isExample: true): nomes, preços,
 * estoque e textos servem só para mostrar a loja funcionando. Troque pelos reais.
 * Como cadastrar, editar e trocar fotos: veja src/data/README.md.
 */

/** Cria espaços reservados de foto enquanto não há imagens próprias. */
function placeholders(name: string, count: number): ProductImage[] {
  return Array.from({ length: count }, (_, i) => ({ alt: `${name} — foto ${i + 1}` }));
}

const exampleShipping = [
  "Texto de exemplo: informe aqui prazos, regiões atendidas e formas de envio.",
  "O valor do frete é calculado no fechamento do pedido.",
];

const exampleWarranty = [
  "Texto de exemplo: informe aqui o prazo e as condições de garantia deste produto.",
];

export const products: Product[] = [
  {
    id: "mesa-dobravel-180",
    name: "Mesa Dobrável 180 cm com Alça de Transporte (produto de exemplo)",
    slug: "mesa-dobravel-180-cm",
    categoryId: "casa",
    brand: "Marca de exemplo",
    isExample: true,
    shortDescription:
      "Mesa dobrável de exemplo, com tampo resistente e estrutura metálica, para festas, eventos e uso no jardim.",
    description: [
      "Este é um produto demonstrativo. Substitua este texto pela descrição real: para que serve, de que é feito e o que o diferencia.",
      "A mesa dobra ao meio e fica no formato de uma maleta, com alça para transporte. Abre em segundos e não exige montagem.",
      "Indicada para festas, buffets, feiras, camping, jardim ou como superfície extra em casa.",
    ],
    originalPriceCents: 39990,
    promoPriceCents: 24990,
    installments: { count: 10, interestFree: true },
    images: placeholders("Mesa Dobrável 180 cm", 5),
    extraImages: placeholders("Mesa Dobrável 180 cm em uso", 3),
    variantGroups: [
      {
        id: "cor",
        name: "Cor",
        options: [
          { id: "branca", label: "Branca", available: true, imageIndex: 0 },
          { id: "preta", label: "Preta", available: true, imageIndex: 1 },
          { id: "cinza", label: "Cinza", available: false },
        ],
      },
    ],
    stock: 25,
    specifications: [
      { label: "Dimensões aberta", value: "180 × 70 × 74 cm" },
      { label: "Dimensões fechada", value: "90 × 70 × 8 cm" },
      { label: "Material do tampo", value: "Polietileno de alta densidade" },
      { label: "Estrutura", value: "Aço pintado" },
      { label: "Capacidade de carga", value: "Até 120 kg distribuídos" },
      { label: "Montagem", value: "Não requer" },
    ],
    boxContents: ["1 mesa dobrável de 180 cm", "Alça de transporte integrada", "Guia de uso e cuidados"],
    benefits: [
      "Dobra ao meio e vira uma maleta fácil de carregar",
      "Pronta para usar em segundos, sem montagem",
      "Tampo resistente e fácil de limpar",
      "Estrutura metálica estável",
    ],
    usage: [
      "Destrave e abra o tampo sobre uma superfície plana.",
      "Abra as pernas até ouvir o clique das travas.",
      "Vire a mesa e confira se está firme antes de apoiar peso.",
      "Para guardar, limpe com pano úmido, feche as pernas e dobre o tampo.",
    ],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [
      {
        question: "A mesa precisa de montagem?",
        answer: "Resposta de exemplo: não, ela já vem montada. Basta abrir o tampo e as pernas.",
      },
      {
        question: "Pode ficar exposta ao sol e à chuva?",
        answer: "Resposta de exemplo: informe aqui as condições de uso externo do produto real.",
      },
      {
        question: "Cabe no porta-malas?",
        answer: "Resposta de exemplo: fechada, mede 90 × 70 × 8 cm.",
      },
    ],
    relatedIds: ["cadeira-dobravel", "luminaria-mesa", "garrafa-termica"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "cadeira-dobravel",
    name: "Cadeira Dobrável Empilhável (produto de exemplo)",
    slug: "cadeira-dobravel-empilhavel",
    categoryId: "casa",
    isExample: true,
    shortDescription: "Cadeira dobrável de exemplo para complementar mesas em eventos e reuniões.",
    description: ["Produto demonstrativo. Substitua pela descrição real da cadeira."],
    originalPriceCents: 14990,
    promoPriceCents: 9990,
    installments: { count: 4, interestFree: true },
    images: placeholders("Cadeira Dobrável", 3),
    extraImages: [],
    variantGroups: [
      {
        id: "cor",
        name: "Cor",
        options: [
          { id: "branca", label: "Branca", available: true },
          { id: "preta", label: "Preta", available: true },
        ],
      },
    ],
    stock: 40,
    specifications: [
      { label: "Dimensões", value: "45 × 50 × 80 cm" },
      { label: "Material", value: "Polietileno e aço" },
    ],
    boxContents: ["1 cadeira dobrável"],
    benefits: ["Leve e fácil de guardar", "Combina com a mesa dobrável"],
    usage: ["Abra o assento até travar.", "Para guardar, feche e empilhe."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["mesa-dobravel-180", "luminaria-mesa"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "luminaria-mesa",
    name: "Luminária de Mesa Articulada (produto de exemplo)",
    slug: "luminaria-de-mesa-articulada",
    categoryId: "casa",
    isExample: true,
    shortDescription: "Luminária articulada de exemplo para leitura e trabalho.",
    description: ["Produto demonstrativo. Substitua pela descrição real da luminária."],
    originalPriceCents: 12990,
    images: placeholders("Luminária de Mesa", 3),
    extraImages: [],
    variantGroups: [],
    stock: 12,
    specifications: [
      { label: "Altura", value: "45 cm" },
      { label: "Soquete", value: "E27" },
    ],
    boxContents: ["1 luminária de mesa"],
    benefits: ["Braço articulado", "Base estável"],
    usage: ["Instale a lâmpada e ajuste o braço na posição desejada."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["mesa-dobravel-180", "fone-bluetooth"],
    featured: true,
  },
  {
    id: "fone-bluetooth",
    name: "Fone de Ouvido Bluetooth com Estojo (produto de exemplo)",
    slug: "fone-de-ouvido-bluetooth",
    categoryId: "eletronicos",
    isExample: true,
    shortDescription: "Fone sem fio de exemplo, com estojo de recarga.",
    description: ["Produto demonstrativo. Substitua pela descrição real do fone."],
    originalPriceCents: 19990,
    promoPriceCents: 14990,
    installments: { count: 6, interestFree: true },
    images: placeholders("Fone de Ouvido Bluetooth", 4),
    extraImages: [],
    variantGroups: [
      {
        id: "cor",
        name: "Cor",
        options: [
          { id: "preto", label: "Preto", available: true },
          { id: "branco", label: "Branco", available: true },
          { id: "azul", label: "Azul", available: false },
        ],
      },
    ],
    stock: 30,
    specifications: [
      { label: "Conexão", value: "Bluetooth" },
      { label: "Recarga", value: "USB-C" },
    ],
    boxContents: ["1 par de fones", "1 estojo de recarga", "1 cabo USB-C"],
    benefits: ["Estojo compacto", "Pareamento rápido"],
    usage: ["Abra o estojo perto do celular e conclua o pareamento."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["mochila-urbana", "garrafa-termica"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "mochila-urbana",
    name: "Mochila Urbana 20 L (produto de exemplo)",
    slug: "mochila-urbana-20l",
    categoryId: "moda",
    isExample: true,
    shortDescription: "Mochila de exemplo para o dia a dia, com compartimento para notebook.",
    description: ["Produto demonstrativo. Substitua pela descrição real da mochila."],
    originalPriceCents: 24900,
    promoPriceCents: 18900,
    installments: { count: 6, interestFree: true },
    images: placeholders("Mochila Urbana", 4),
    extraImages: [],
    variantGroups: [
      {
        id: "cor",
        name: "Cor",
        options: [
          { id: "grafite", label: "Grafite", available: true },
          { id: "areia", label: "Areia", available: true },
        ],
      },
    ],
    stock: 15,
    specifications: [
      { label: "Capacidade", value: "20 L" },
      { label: "Notebook", value: "Até 15,6 polegadas" },
    ],
    boxContents: ["1 mochila"],
    benefits: ["Compartimento acolchoado", "Alças ajustáveis"],
    usage: ["Ajuste as alças para distribuir o peso nos dois ombros."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["garrafa-termica", "fone-bluetooth"],
    featured: true,
  },
  {
    id: "garrafa-termica",
    name: "Garrafa Térmica de Inox 1 L (produto de exemplo)",
    slug: "garrafa-termica-inox-1l",
    categoryId: "esporte",
    isExample: true,
    shortDescription: "Garrafa térmica de exemplo para treino, trabalho e passeios.",
    description: ["Produto demonstrativo. Substitua pela descrição real da garrafa."],
    originalPriceCents: 11990,
    images: placeholders("Garrafa Térmica", 3),
    extraImages: [],
    variantGroups: [],
    stock: 0,
    specifications: [
      { label: "Capacidade", value: "1 L" },
      { label: "Material", value: "Aço inox" },
    ],
    boxContents: ["1 garrafa térmica com tampa"],
    benefits: ["Parede dupla", "Tampa com vedação"],
    usage: ["Lave antes do primeiro uso.", "Não leve ao micro-ondas."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["mochila-urbana", "fone-bluetooth"],
    bestSeller: true,
  },
];
