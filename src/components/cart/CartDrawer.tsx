import { Link } from "@tanstack/react-router";
import { ArrowRight, ShoppingBag, Trash2 } from "lucide-react";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { ProductImageView } from "@/components/product/ProductImageView";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { useCart } from "@/hooks/use-cart";
import { maxQuantity } from "@/utils/cart";
import { formatPrice } from "@/utils/price";

export function CartDrawer() {
  const { isOpen, closeCart, openCart, lines, totals, updateQuantity, removeItem } = useCart();
  return (
    <Sheet open={isOpen} onOpenChange={(open) => (open ? openCart() : closeCart())}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-[450px]">
        <div className="border-b px-6 py-6">
          <SheetTitle className="flex items-center gap-2">
            <ShoppingBag className="size-5" />
            Tu carrito{" "}
            <span className="ml-1 text-sm font-normal text-muted-foreground">
              ({totals.itemCount})
            </span>
          </SheetTitle>
          <SheetDescription className="mt-1">
            Revisá tus productos antes de continuar.
          </SheetDescription>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <ShoppingBag className="mb-4 size-12 text-muted-foreground" strokeWidth={1} />
            <p className="text-lg font-semibold">Tu carrito está vacío</p>
            <p className="mt-2 text-sm text-muted-foreground">Encontrá algo para tu día a día.</p>
            <button
              onClick={closeCart}
              className="mt-6 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
            >
              Seguir comprando
            </button>
          </div>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-6">
              <li className="sr-only">Productos en el carrito</li>
              {lines.map((line) => (
                <li key={line.key} className="flex gap-4 border-b py-6">
                  <div className="size-20 shrink-0 overflow-hidden rounded-lg border">
                    <ProductImageView image={line.image} compact />
                  </div>
                  <div className="min-w-0 flex-1">
                    <Link
                      to="/producto/$slug"
                      params={{ slug: line.product.slug }}
                      onClick={closeCart}
                      className="line-clamp-2 text-sm font-medium hover:underline"
                    >
                      {line.product.name}
                    </Link>
                    {line.variantLabel && (
                      <p className="mt-1 text-xs text-muted-foreground">{line.variantLabel}</p>
                    )}
                    <p className="mt-2 text-sm font-bold">
                      {formatPrice(line.unitPriceCents * line.quantity)}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <QuantitySelector
                        value={line.quantity}
                        max={maxQuantity(line.product)}
                        onChange={(value) => updateQuantity(line.key, value)}
                        size="sm"
                      />
                      <button
                        onClick={() => removeItem(line.key)}
                        aria-label={`Quitar ${line.product.name}`}
                        className="flex size-9 items-center justify-center text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="space-y-3 border-t p-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal de productos</span>
                <span>{formatPrice(totals.originalSubtotalCents)}</span>
              </div>
              {totals.discountCents > 0 && (
                <div className="flex justify-between text-sm text-buy">
                  <span>Descuentos</span>
                  <span>− {formatPrice(totals.discountCents)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold">
                <span>Total</span>
                <span>{formatPrice(totals.totalCents)}</span>
              </div>
              <p className="text-xs text-muted-foreground">Envío a definir antes de pagar.</p>
              <Link
                to="/checkout"
                onClick={closeCart}
                className="flex h-12 items-center justify-center gap-2 rounded-lg bg-buy text-sm font-bold text-buy-foreground"
              >
                Finalizar compra
                <ArrowRight className="size-4" />
              </Link>
              <button
                onClick={closeCart}
                className="h-10 w-full text-sm font-medium underline underline-offset-4"
              >
                Seguir comprando
              </button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
