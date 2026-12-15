import type { Product } from "@/types/product";

const brl = new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" });

export function formatPrice(cents: number): string {
  return brl.format(cents / 100);
}

/** Uma promoção só vale quando o preço promocional é menor que o original. */
export function hasPromotion(
  product: Pick<Product, "originalPriceCents" | "promoPriceCents">,
): boolean {
  return (
    product.promoPriceCents !== undefined &&
    product.promoPriceCents > 0 &&
    product.promoPriceCents < product.originalPriceCents
  );
}

/** Preço efetivamente cobrado. */
export function currentPriceCents(
  product: Pick<Product, "originalPriceCents" | "promoPriceCents">,
): number {
  return hasPromotion(product) && product.promoPriceCents !== undefined
    ? product.promoPriceCents
    : product.originalPriceCents;
}

/** Percentual de desconto arredondado, calculado dos preços reais. 0 = sem desconto. */
export function discountPercent(originalCents: number, currentCents: number): number {
  if (originalCents <= 0 || currentCents >= originalCents || currentCents < 0) return 0;
  return Math.round(((originalCents - currentCents) / originalCents) * 100);
}

/** Valor de cada parcela, em centavos, arredondado para cima para cobrir o total. */
export function installmentValueCents(totalCents: number, count: number): number {
  if (count <= 0) return totalCents;
  return Math.ceil(totalCents / count);
}
