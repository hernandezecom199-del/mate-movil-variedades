import type { Product } from "@/types/product";
import {
  currentPriceCents,
  discountPercent,
  formatPrice,
  hasPromotion,
  installmentValueCents,
} from "@/utils/price";

/** Preço completo da página de produto: de/por, desconto calculado, economia e parcelamento. */
export function PriceBlock({ product }: { product: Product }) {
  const current = currentPriceCents(product);
  const onSale = hasPromotion(product);
  const percent = discountPercent(product.originalPriceCents, current);

  return (
    <div className="space-y-1">
      {onSale && (
        <p className="text-sm text-muted-foreground">
          Antes <s>{formatPrice(product.originalPriceCents)}</s>
        </p>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-display text-4xl font-bold tracking-tight">{formatPrice(current)}</p>
        {percent > 0 && (
          <span className="rounded-md bg-sale px-2 py-1 text-sm font-bold text-sale-foreground">
            -{percent}%
          </span>
        )}
      </div>
      {onSale && (
        <p className="text-sm font-medium text-buy">
          Ahorrás {formatPrice(product.originalPriceCents - current)}
        </p>
      )}
      {product.installments && product.installments.count > 1 && (
        <p className="text-sm text-muted-foreground">
          o{" "}
          <strong className="font-semibold text-foreground">
            {product.installments.count}x de{" "}
            {formatPrice(installmentValueCents(current, product.installments.count))}
          </strong>
          {product.installments.interestFree ? " sin interés" : ""}
        </p>
      )}
    </div>
  );
}
