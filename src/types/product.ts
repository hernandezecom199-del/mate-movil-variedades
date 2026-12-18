/** Tipos centrais do catálogo. Todos os preços são inteiros em centavos (ARS 249,90 = 24990). */

export interface ProductImage {
  /** Caminho ou URL da foto. Sem `src`, a loja mostra um espaço reservado elegante. */
  src?: string;
  alt: string;
  /** Imagen de un modelo similar, no una fotografía del producto exacto. */
  illustrative?: boolean;
}

export interface VariantOption {
  id: string;
  label: string;
  /** `false` impede a seleção e a compra desta opção. */
  available: boolean;
  /** Índice da foto (em `images`) mostrada ao escolher esta opção. */
  imageIndex?: number;
}

export interface VariantGroup {
  id: string;
  /** Nome exibido, como "Cor" ou "Tamanho". */
  name: string;
  options: VariantOption[];
}

export interface Review {
  id: string;
  author: string;
  /** Nota de 1 a 5. */
  rating: number;
  /** Data no formato AAAA-MM-DD. */
  date: string;
  title?: string;
  comment: string;
  /** Sitio de origen del comentario importado o de la opinión de tienda. */
  source?: ReviewSource;
  verifiedPurchase?: boolean;
  /** Fotos enviadas junto a esta avaliação, sempre vinculadas à própria avaliação. */
  photos?: ProductImage[];
}

export interface ReviewSource {
  kind: "store" | "marketplace" | "brand" | "other";
  name: string;
  url?: string;
}

/** Análisis original de la tienda; no corresponde a una experiencia de compra. */
export interface EditorialProductAnalysis {
  id: string;
  title: string;
  text: string;
  positives: string[];
  characteristics: string[];
  applications: string[];
  observations: string[];
}

/** Nota publicada por una fuente externa, nunca mezclada con opiniones de la tienda. */
export interface ExternalRating {
  rating: number;
  reviewCount: number;
  source: string;
  sourceUrl: string;
  /** Conteos por nota (1 a 5), cuando publicados pela fonte. */
  distribution?: Partial<Record<1 | 2 | 3 | 4 | 5, number>>;
}

export interface Installments {
  count: number;
  interestFree: boolean;
}

export interface Specification {
  label: string;
  value: string;
}

export interface ProductSource {
  name: string;
  url: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  categoryId: string;
  brand?: string;
  /** Marca o produto como demonstrativo; a loja mostra o selo "Exemplo". */
  isExample: boolean;
  shortDescription: string;
  description: string[];
  originalPriceCents: number;
  /** Só vale como promoção quando é menor que o preço original. */
  promoPriceCents?: number;
  installments?: Installments;
  images: ProductImage[];
  /** Fotos complementares mostradas mais abaixo na página. */
  extraImages: ProductImage[];
  variantGroups: VariantGroup[];
  /** Unidades disponíveis. `null` = estoque não informado (sem limite na loja). */
  stock: number | null;
  specifications: Specification[];
  /** Referencias públicas usadas para comprobar los datos técnicos del producto. */
  informationSources?: ProductSource[];
  boxContents: string[];
  benefits: string[];
  usage: string[];
  shipping: string[];
  warranty: string[];
  /** Somente avaliações reais. Vazio = a loja não mostra estrelas. */
  reviews: Review[];
  /** Contenido editorial propio, separado de las reseñas de clientes. */
  editorialReviews?: EditorialProductAnalysis[];
  externalRating?: ExternalRating;
  faq: FaqItem[];
  relatedIds: string[];
  /** Curadoria manual das seções da página inicial. */
  featured?: boolean;
  bestSeller?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  description: string;
  icon: "armchair" | "smartphone" | "wrench" | "lightbulb" | "tree" | "bath";
}
