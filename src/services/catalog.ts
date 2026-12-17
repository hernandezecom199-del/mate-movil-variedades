import { categories } from "@/data/categories";
import importedReviews from "@/data/imported-reviews.json";
import { products } from "@/data/products";
import type { Category, Product, Review } from "@/types/product";
import type { ImportedReview } from "@/utils/review-import";
import { enrichProductContent } from "@/utils/product-content";
import { hasPromotion } from "@/utils/price";

/**
 * Acesso ao catálogo. As telas só leem produtos por aqui, então trocar a origem
 * dos dados (arquivo local hoje, banco ou API depois) muda apenas este arquivo.
 */

const reviewRecords = importedReviews as ImportedReview[];
const catalogProducts: Product[] = products.map((product) =>
  enrichProductContent({
    ...product,
    reviews: [
      ...product.reviews,
      ...reviewRecords
        .filter((record) => record.productId === product.id)
        .map(({ productId: _productId, ...review }) => review as Review),
    ],
  }),
);

export function getAllProducts(): Product[] {
  return catalogProducts;
}

export function getProductBySlug(slug: string): Product | undefined {
  return catalogProducts.find((product) => product.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return catalogProducts.find((product) => product.id === id);
}

export function getAllCategories(): Category[] {
  return categories;
}

export function getCategoryBySlug(slug: string): Category | undefined {
  // Preserve the old shared category URL after its display name changed.
  if (slug === "hogar-y-jardin") {
    return categories.find((category) => category.id === "casa");
  }
  return categories.find((category) => category.slug === slug);
}

export function getCategoryById(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return catalogProducts.filter((product) => product.categoryId === categoryId);
}

export function getFeaturedProducts(): Product[] {
  return catalogProducts.filter((product) => product.featured);
}

export function getBestSellers(): Product[] {
  return catalogProducts.filter((product) => product.bestSeller);
}

export function getProductsOnSale(): Product[] {
  return catalogProducts.filter((product) => hasPromotion(product));
}

export function getRelatedProducts(product: Product): Product[] {
  return product.relatedIds
    .map((id) => getProductById(id))
    .filter((item): item is Product => item !== undefined && item.id !== product.id);
}

/** Outros produtos para recomendar, sem repetir o atual nem os relacionados. */
export function getRecommendedProducts(product: Product, limit = 4): Product[] {
  const excluded = new Set([product.id, ...product.relatedIds]);
  const rest = catalogProducts.filter((item) => !excluded.has(item.id));
  const sameCategory = rest.filter((item) => item.categoryId === product.categoryId);
  const others = rest.filter((item) => item.categoryId !== product.categoryId);
  return [...sameCategory, ...others].slice(0, limit);
}

function normalize(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

/** Busca por nome, descrição curta, marca e categoria, ignorando acentos. */
export function searchProducts(query: string): Product[] {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  if (terms.length === 0) return products;
  return catalogProducts.filter((product) => {
    const category = getCategoryById(product.categoryId);
    const haystack = normalize(
      [product.name, product.shortDescription, product.brand ?? "", category?.name ?? ""].join(" "),
    );
    return terms.every((term) => haystack.includes(term));
  });
}
