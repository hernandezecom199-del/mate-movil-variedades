import type { Product, ProductImage } from "@/types/product";

/**
 * CATÁLOGO DA LOJA
 *
 * Todos los productos abaixo são DEMONSTRATIVOS (isExample: true): nomes, preços,
 * estoque e textos servem só para mostrar a loja funcionando. Troque pelos reais.
 * Como cadastrar, editar e trocar fotos: veja src/data/README.md.
 */

/** Cria espaços reservados de foto enquanto não há imagens próprias. */
function placeholders(name: string, count: number): ProductImage[] {
  return Array.from({ length: count }, (_, i) => ({ alt: `${name} — foto ${i + 1}` }));
}

const exampleShipping = [
  "Información de ejemplo: plazos, cobertura y formas de envío pendientes de configuración.",
  "El costo de envío se informará antes de pagar.",
];

const exampleWarranty = [
  "Información de ejemplo: plazo y condiciones de garantía pendientes de confirmación.",
];

export const products: Product[] = [
  {
    id: "mesa-dobravel-180",
    name: "Mesa Plegable 180 cm con Asa de Transporte (producto de ejemplo)",
    slug: "mesa-plegable-180-cm",
    categoryId: "casa",
    brand: "Marca de ejemplo",
    isExample: true,
    shortDescription:
      "Mesa plegable de ejemplo, con superficie resistente y estructura metálica, para fiestas, eventos y jardín.",
    description: [
      "Este es un producto de demostración. La descripción definitiva incluirá usos, materiales y características reales.",
      "La mesa se pliega por la mitad como un maletín con asa de transporte. Se abre en segundos y no requiere armado.",
      "Pensada para fiestas, eventos, ferias, camping, jardín o como superficie extra en casa.",
    ],
    originalPriceCents: 39990,
    promoPriceCents: 24990,
    installments: { count: 10, interestFree: true },
    images: placeholders("Mesa Plegable 180 cm", 5),
    extraImages: placeholders("Mesa Plegable 180 cm en uso", 3),
    variantGroups: [
      {
        id: "cor",
        name: "Color",
        options: [
          { id: "branca", label: "Blanca", available: true, imageIndex: 0 },
          { id: "preta", label: "Negra", available: true, imageIndex: 1 },
          { id: "cinza", label: "Gris", available: false },
        ],
      },
    ],
    stock: 25,
    specifications: [
      { label: "Medidas abierta", value: "180 × 70 × 74 cm" },
      { label: "Medidas plegada", value: "90 × 70 × 8 cm" },
      { label: "Material de la superficie", value: "Polietileno de alta densidad" },
      { label: "Estructura", value: "Acero pintado" },
      { label: "Capacidad de carga", value: "Hasta 120 kg distribuidos" },
      { label: "Armado", value: "No requiere" },
    ],
    boxContents: [
      "1 mesa plegable de 180 cm",
      "Asa de transporte integrada",
      "Guía de uso y cuidado",
    ],
    benefits: [
      "Se pliega como un maletín fácil de transportar",
      "Lista para usar en segundos, sin armado",
      "Superficie resistente y fácil de limpiar",
      "Estructura metálica estable",
    ],
    usage: [
      "Destrabá y abrí la superficie sobre un piso plano.",
      "Abrí las patas hasta que se traben.",
      "Colocá la mesa de pie y comprobá que esté firme antes de apoyarle peso.",
      "Para guardarla, limpiá con un paño húmedo, cerrá las patas y plegá la superficie.",
    ],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [
      {
        question: "¿La mesa necesita armado?",
        answer:
          "Respuesta de ejemplo: no, viene armada. Solo hay que abrir la superficie y las patas.",
      },
      {
        question: "¿Se puede dejar al sol y a la lluvia?",
        answer:
          "Respuesta de ejemplo: las condiciones de uso exterior se confirmarán para el producto real.",
      },
      {
        question: "¿Entra en el baúl?",
        answer: "Respuesta de ejemplo: plegada, mide 90 × 70 × 8 cm.",
      },
    ],
    relatedIds: ["cadeira-dobravel", "luminaria-mesa", "garrafa-termica"],
    featured: true,
    bestSeller: true,
  },
  {
    id: "cadeira-dobravel",
    name: "Silla Plegable Apilable (producto de ejemplo)",
    slug: "silla-plegable-apilable",
    categoryId: "casa",
    isExample: true,
    shortDescription: "Silla plegable de ejemplo para eventos y reuniones.",
    description: ["Producto de demostración. Descripción definitiva de la silla pendiente."],
    originalPriceCents: 14990,
    promoPriceCents: 9990,
    installments: { count: 4, interestFree: true },
    images: placeholders("Silla Plegable", 3),
    extraImages: [],
    variantGroups: [
      {
        id: "cor",
        name: "Color",
        options: [
          { id: "branca", label: "Blanca", available: true },
          { id: "preta", label: "Negra", available: true },
        ],
      },
    ],
    stock: 40,
    specifications: [
      { label: "Medidas", value: "45 × 50 × 80 cm" },
      { label: "Material", value: "Polietileno y acero" },
    ],
    boxContents: ["1 silla plegable"],
    benefits: ["Liviana y fácil de guardar", "Combina con la mesa plegable"],
    usage: ["Abrí el asiento hasta trabarlo.", "Para guardarla, plegala y apilala."],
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
    name: "Lámpara de Mesa Articulada (producto de ejemplo)",
    slug: "lampara-de-mesa-articulada",
    categoryId: "casa",
    isExample: true,
    shortDescription: "Lámpara articulada de ejemplo para leer y trabajar.",
    description: ["Producto de demostración. Descripción definitiva de la lámpara pendiente."],
    originalPriceCents: 12990,
    images: placeholders("Lámpara de Mesa", 3),
    extraImages: [],
    variantGroups: [],
    stock: 12,
    specifications: [
      { label: "Altura", value: "45 cm" },
      { label: "Portalámparas", value: "E27" },
    ],
    boxContents: ["1 lámpara de mesa"],
    benefits: ["Brazo articulado", "Base estable"],
    usage: ["Instalá la lámpara y ajustá el brazo en la posición deseada."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["mesa-dobravel-180", "fone-bluetooth"],
    featured: true,
  },
  {
    id: "fone-bluetooth",
    name: "Auriculares Bluetooth con Estuche (producto de ejemplo)",
    slug: "auriculares-bluetooth",
    categoryId: "eletronicos",
    isExample: true,
    shortDescription: "Auriculares inalámbricos de ejemplo con estuche de carga.",
    description: ["Producto de demostración. Descripción definitiva de los auriculares pendiente."],
    originalPriceCents: 19990,
    promoPriceCents: 14990,
    installments: { count: 6, interestFree: true },
    images: placeholders("Auriculares Bluetooth", 4),
    extraImages: [],
    variantGroups: [
      {
        id: "cor",
        name: "Color",
        options: [
          { id: "preto", label: "Negro", available: true },
          { id: "branco", label: "Blanco", available: true },
          { id: "azul", label: "Azul", available: false },
        ],
      },
    ],
    stock: 30,
    specifications: [
      { label: "Conexión", value: "Bluetooth" },
      { label: "Carga", value: "USB-C" },
    ],
    boxContents: ["1 par de auriculares", "1 estuche de carga", "1 cable USB-C"],
    benefits: ["Estuche compacto", "Conexión rápida"],
    usage: ["Abrí el estuche cerca del celular y completá la conexión."],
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
    name: "Mochila Urbana 20 L (producto de ejemplo)",
    slug: "mochila-urbana-20l",
    categoryId: "moda",
    isExample: true,
    shortDescription: "Mochila de ejemplo para todos los días, con compartimento para notebook.",
    description: ["Producto de demostración. Descripción definitiva de la mochila pendiente."],
    originalPriceCents: 24900,
    promoPriceCents: 18900,
    installments: { count: 6, interestFree: true },
    images: placeholders("Mochila Urbana", 4),
    extraImages: [],
    variantGroups: [
      {
        id: "cor",
        name: "Color",
        options: [
          { id: "grafite", label: "Grafito", available: true },
          { id: "areia", label: "Arena", available: true },
        ],
      },
    ],
    stock: 15,
    specifications: [
      { label: "Capacidad", value: "20 L" },
      { label: "Notebook", value: "Hasta 15,6 pulgadas" },
    ],
    boxContents: ["1 mochila"],
    benefits: ["Compartimento acolchado", "Correas ajustables"],
    usage: ["Ajustá las correas para distribuir el peso en ambos hombros."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["garrafa-termica", "fone-bluetooth"],
    featured: true,
  },
  {
    id: "garrafa-termica",
    name: "Botella Térmica de Acero Inoxidable 1 L (producto de ejemplo)",
    slug: "botella-termica-inox-1l",
    categoryId: "esporte",
    isExample: true,
    shortDescription: "Botella térmica de ejemplo para entrenar, trabajar y pasear.",
    description: ["Producto de demostración. Descripción definitiva de la botella pendiente."],
    originalPriceCents: 11990,
    images: placeholders("Botella Térmica", 3),
    extraImages: [],
    variantGroups: [],
    stock: 0,
    specifications: [
      { label: "Capacidad", value: "1 L" },
      { label: "Material", value: "Acero inoxidable" },
    ],
    boxContents: ["1 botella térmica con tapa"],
    benefits: ["Doble pared", "Tapa hermética"],
    usage: ["Lavá antes del primer uso.", "No usar en microondas."],
    shipping: exampleShipping,
    warranty: exampleWarranty,
    reviews: [],
    faq: [],
    relatedIds: ["mochila-urbana", "fone-bluetooth"],
    bestSeller: true,
  },
];
