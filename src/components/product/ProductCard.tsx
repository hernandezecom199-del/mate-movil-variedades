import { Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { useFavorites } from "@/hooks/use-favorites";
import { cn } from "@/lib/utils";
import type { Product } from "@/types/product";
import {
  currentPriceCents,
  discountPercent,
  formatPrice,
  hasPromotion,
  installmentValueCents,
} from "@/utils/price";
import { averageRating } from "@/utils/reviews";

import { ProductImageView } from "./ProductImageView";
import { Rating } from "./Rating";

export function ProductCard({ product }: { product: Product }) {
  const { isFavorite, toggle } = useFavorites();
  const favorite = isFavorite(product.id);
  const current = currentPriceCents(product);
  const percent = discountPercent(product.originalPriceCents, current);
  const rating = averageRating(product.reviews);
  const soldOut = product.stock !== null && product.stock <= 0;

  return (
    <article className="group flex h-full min-w-0 flex-col">
      <div className="relative">
        <Link
          to="/producto/$slug"
          params={{ slug: product.slug }}
          aria-label={product.name}
          className="block aspect-square overflow-hidden rounded-xl border bg-surface"
        >
          <div className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03]">
            <ProductImageView image={product.images[0]} />
          </div>
        </Link>
        <div className="pointer-events-none absolute left-2.5 top-2.5 flex flex-col items-start gap-1.5">
          {percent > 0 && (
            <span className="rounded-md bg-sale px-2 py-0.5 text-xs font-bold text-sale-foreground">
              -{percent}%
            </span>
          )}
          {product.isExample && (
            <span className="rounded-md border bg-background px-2 py-0.5 text-xs font-medium text-muted-foreground">
              Ejemplo
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-pressed={favorite}
          aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
          className="absolute right-2.5 top-2.5 flex size-9 items-center justify-center rounded-full border bg-background/95 text-foreground transition-colors hover:bg-accent"
        >
          <Heart className={cn("size-4", favorite && "fill-sale text-sale")} aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-3">
        <Link
          to="/producto/$slug"
          params={{ slug: product.slug }}
          className="line-clamp-2 text-sm font-medium leading-snug hover:underline"
        >
          {product.name}
        </Link>
        {rating !== null && (
          <Rating value={rating} count={product.reviews.length} className="mt-1.5" />
        )}
        <div className="mt-2">
          {hasPromotion(product) && (
            <p className="text-xs text-muted-foreground">
              <s>{formatPrice(product.originalPriceCents)}</s>
            </p>
          )}
          <p className="font-display text-lg font-bold">{formatPrice(current)}</p>
          {product.installments && product.installments.count > 1 && (
            <p className="text-xs text-muted-foreground">
              {product.installments.count}x de{" "}
              {formatPrice(installmentValueCents(current, product.installments.count))}
              {product.installments.interestFree ? " sin interés" : ""}
            </p>
          )}
          {soldOut && <p className="mt-1 text-xs font-medium text-muted-foreground">Agotado</p>}
        </div>
        <div className="flex-1" />
        <Link
          to="/producto/$slug"
          params={{ slug: product.slug }}
          className="mt-3 inline-flex h-10 items-center justify-center rounded-lg border border-foreground/15 text-sm font-semibold transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          Ver producto
        </Link>
      </div>
    </article>
  );
}
