import type { Product, ProductImage } from "./product";

/** Opção escolhida por grupo de variante: { [groupId]: optionId }. */
export type VariantSelection = Record<string, string>;

/** O que fica salvo no navegador: só identificadores, nunca preços. */
export interface CartItem {
  productId: string;
  selection: VariantSelection;
  quantity: number;
}

/** Item do carrinho já cruzado com o catálogo atual. */
export interface CartLine {
  key: string;
  product: Product;
  selection: VariantSelection;
  quantity: number;
  variantLabel: string;
  unitOriginalCents: number;
  unitPriceCents: number;
  image: ProductImage | undefined;
}

export interface CartTotals {
  itemCount: number;
  /** Soma a preço cheio, antes dos descontos. */
  originalSubtotalCents: number;
  discountCents: number;
  totalCents: number;
}
