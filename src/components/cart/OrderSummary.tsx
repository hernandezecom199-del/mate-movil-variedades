import { ProductImageView } from "@/components/product/ProductImageView";
import { useCart } from "@/hooks/use-cart";
import { formatPrice } from "@/utils/price";
export function OrderSummary() {
  const { lines, totals } = useCart();
  return (
    <aside className="rounded-xl border p-5 sm:p-6">
      <h2 className="text-lg font-bold">Resumen del pedido</h2>
      <ul className="mt-5 space-y-5">
        {lines.map((line) => (
          <li key={line.key} className="flex gap-3">
            <div className="size-16 shrink-0 overflow-hidden rounded-lg border">
              <ProductImageView image={line.image} compact />
            </div>
            <div className="min-w-0 flex-1">
              <p className="line-clamp-2 text-xs font-medium">{line.product.name}</p>
              <p className="mt-1 text-[11px] text-muted-foreground">
                {line.variantLabel} · Cant. {line.quantity}
              </p>
              <p className="mt-1 text-sm font-bold">
                {formatPrice(line.unitPriceCents * line.quantity)}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <dl className="mt-6 space-y-3 border-t pt-5 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd>{formatPrice(totals.originalSubtotalCents)}</dd>
        </div>
        {totals.discountCents > 0 && (
          <div className="flex justify-between text-buy">
            <dt>Descuentos</dt>
            <dd>− {formatPrice(totals.discountCents)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-muted-foreground">Entrega</dt>
          <dd>A confirmar</dd>
        </div>
        <div className="flex justify-between border-t pt-4 text-lg font-bold">
          <dt>Total de productos</dt>
          <dd>{formatPrice(totals.totalCents)}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs text-muted-foreground">
        El envío se agregará al activar la integración de logística.
      </p>
    </aside>
  );
}
