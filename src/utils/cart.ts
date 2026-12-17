import type { CartTotals, VariantSelection } from "@/types/cart";
import type { Product } from "@/types/product";

/** Limite de unidades por item quando o estoque não é informado. */
export const MAX_QUANTITY_WITHOUT_STOCK = 99;
export const GIFT_WRAP_SELECTION_KEY = "giftWrap";
export const GIFT_WRAP_OPTION_ID = "gift";

export type SelectionCheck = { ok: true } | { ok: false; reason: string };

/** Identifica um item do carrinho: mesmo produto + mesmas opções = mesma linha. */
export function cartItemKey(productId: string, selection: VariantSelection): string {
  const parts = Object.keys(selection)
    .sort()
    .map((groupId) => `${groupId}=${selection[groupId] ?? ""}`);
  return [productId, ...parts].join("|");
}

export function maxQuantity(product: Pick<Product, "stock">): number {
  return product.stock === null ? MAX_QUANTITY_WITHOUT_STOCK : product.stock;
}

/**
 * Regra de compra: só entra no carrinho uma combinação existente e disponível,
 * com todas as variantes escolhidas e quantidade dentro do estoque.
 */
export function validateSelection(
  product: Pick<Product, "variantGroups" | "stock"> & Partial<Pick<Product, "isExample">>,
  selection: VariantSelection,
  quantity: number,
): SelectionCheck {
  if (product.isExample) {
    return { ok: false, reason: "Este producto de demostración todavía no está a la venta." };
  }
  if (!Number.isInteger(quantity) || quantity < 1) {
    return { ok: false, reason: "Ingresá una cantidad válida." };
  }
  const groupIds = new Set(product.variantGroups.map((group) => group.id));
  for (const key of Object.keys(selection)) {
    if (key === GIFT_WRAP_SELECTION_KEY) {
      if (selection[key] !== GIFT_WRAP_OPTION_ID) {
        return { ok: false, reason: "Opción inválida para este producto." };
      }
      continue;
    }
    if (!groupIds.has(key)) return { ok: false, reason: "Opción inválida para este producto." };
  }
  for (const group of product.variantGroups) {
    const optionId = selection[group.id];
    if (!optionId) return { ok: false, reason: `Elegí una opción de ${group.name.toLowerCase()}.` };
    const option = group.options.find((item) => item.id === optionId);
    if (!option) return { ok: false, reason: "Opción inválida para este producto." };
    if (!option.available) return { ok: false, reason: `${option.label} no está disponible.` };
  }
  if (product.stock !== null && product.stock <= 0) {
    return { ok: false, reason: "Producto no disponible por el momento." };
  }
  if (quantity > maxQuantity(product)) {
    return { ok: false, reason: `Cantidad máxima disponible: ${maxQuantity(product)}.` };
  }
  return { ok: true };
}

/** Texto das opções escolhidas, como "Color: Blanca". */
export function describeSelection(
  product: Pick<Product, "variantGroups">,
  selection: VariantSelection,
): string {
  const labels = product.variantGroups
    .map((group) => {
      const option = group.options.find((item) => item.id === selection[group.id]);
      return option ? `${group.name}: ${option.label}` : null;
    })
    .filter((text): text is string => text !== null);
  if (selection[GIFT_WRAP_SELECTION_KEY] === GIFT_WRAP_OPTION_ID) {
    labels.push("Embalaje para regalo");
  }
  return labels.join(" · ");
}

/** Primeira opção disponível de cada grupo, para já abrir a página com uma escolha válida. */
export function defaultSelection(product: Pick<Product, "variantGroups">): VariantSelection {
  const selection: VariantSelection = {};
  for (const group of product.variantGroups) {
    const first = group.options.find((option) => option.available);
    if (first) selection[group.id] = first.id;
  }
  return selection;
}

export function computeTotals(
  lines: { unitOriginalCents: number; unitPriceCents: number; quantity: number }[],
): CartTotals {
  let itemCount = 0;
  let originalSubtotalCents = 0;
  let totalCents = 0;
  for (const line of lines) {
    itemCount += line.quantity;
    originalSubtotalCents += line.unitOriginalCents * line.quantity;
    totalCents += line.unitPriceCents * line.quantity;
  }
  return {
    itemCount,
    originalSubtotalCents,
    discountCents: originalSubtotalCents - totalCents,
    totalCents,
  };
}
