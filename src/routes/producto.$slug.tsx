import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Box,
  Check,
  ChevronRight,
  Gift,
  Heart,
  LockKeyhole,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useState } from "react";
import logo from "@/assets/store-logo-hq.png.asset.json";
import { currentPriceCents, formatPrice } from "@/utils/price";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfoTabs } from "@/components/product/ProductInfoTabs";
import { ProductFaq } from "@/components/product/ProductFaq";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductSection } from "@/components/product/ProductSection";
import { PriceBlock } from "@/components/product/PriceBlock";
import { QuantitySelector } from "@/components/product/QuantitySelector";
import { VariantSelector } from "@/components/product/VariantSelector";
import { Rating } from "@/components/product/Rating";
import { useCart } from "@/hooks/use-cart";
import { useFavorites } from "@/hooks/use-favorites";
import {
  getCategoryById,
  getProductBySlug,
  getRecommendedProducts,
  getRelatedProducts,
} from "@/services/catalog";
import {
  defaultSelection,
  GIFT_WRAP_OPTION_ID,
  GIFT_WRAP_SELECTION_KEY,
  maxQuantity,
  validateSelection,
} from "@/utils/cart";
import { averageRating } from "@/utils/reviews";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/producto/$slug")({
  head: ({ params }) => {
    const product = getProductBySlug(params.slug);
    const meta = pageMeta({
      title: product?.name ?? "Producto no encontrado",
      description: product?.shortDescription ?? "Este producto no está disponible.",
      type: "product",
    });
    if (!product) meta.push({ name: "robots", content: "noindex" });
    const photo = product?.images.find((image) => image.src?.startsWith("https://"));
    if (photo?.src)
      meta.push(
        { property: "og:image", content: photo.src },
        { name: "twitter:image", content: photo.src },
      );
    return { meta };
  },
  component: ProductRoute,
});
function ProductRoute() {
  const { slug } = Route.useParams();
  const product = getProductBySlug(slug);
  if (!product)
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold">Producto no encontrado</h1>
        <p className="mt-3 text-muted-foreground">
          El producto puede haber sido retirado del catálogo.
        </p>
        <Link
          to="/catalogo"
          className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          Explorar productos
        </Link>
      </div>
    );
  return <ProductPage key={product.id} product={product} />;
}
function ProductPage({ product }: { product: NonNullable<ReturnType<typeof getProductBySlug>> }) {
  const navigate = Route.useNavigate();
  const category = getCategoryById(product.categoryId);
  const { addItem, openCart, ready } = useCart();
  const { isFavorite, toggle } = useFavorites();
  const [selection, setSelection] = useState(() => defaultSelection(product));
  const [quantity, setQuantity] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [imageIndex, setImageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const rating = averageRating(product.reviews);
  const available = validateSelection(product, selection, quantity).ok;
  const purchaseEnabled = !product.isExample && available && ready;
  const favorite = isFavorite(product.id);
  function select(groupId: string, optionId: string) {
    setSelection((current) => ({ ...current, [groupId]: optionId }));
    setError(null);
    const option = product.variantGroups
      .find((group) => group.id === groupId)
      ?.options.find((item) => item.id === optionId);
    if (option?.imageIndex !== undefined) setImageIndex(option.imageIndex);
  }
  function add(buyNow: boolean) {
    if (product.isExample) {
      setError("Este producto es de demostración y todavía no está a la venta.");
      return;
    }
    const itemSelection = giftWrap
      ? { ...selection, [GIFT_WRAP_SELECTION_KEY]: GIFT_WRAP_OPTION_ID }
      : selection;
    const check = addItem(product, itemSelection, quantity);
    if (!check.ok) {
      setError(check.reason);
      return;
    }
    setError(null);
    if (buyNow) void navigate({ to: "/checkout" });
    else openCart();
  }
  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-t bg-background p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <div>
          <p className="text-[10px] text-muted-foreground">Precio informativo · ARS</p>
          <p className="text-lg font-bold">{formatPrice(currentPriceCents(product))}</p>
        </div>
        <button
          disabled={!purchaseEnabled}
          onClick={() => add(true)}
          className="h-11 rounded-lg bg-buy px-5 text-sm font-bold text-buy-foreground disabled:opacity-50"
        >
          {product.isExample ? "Próximamente" : available ? "Comprar ahora" : "Agotado"}
        </button>
      </div>
      <div className="mx-auto max-w-7xl px-4 pb-12 pt-6 sm:px-6">
        <nav
          aria-label="Ruta de navegación"
          className="mb-6 flex min-w-0 items-center gap-2 text-xs text-muted-foreground"
        >
          <Link to="/" className="hover:text-foreground">
            Inicio
          </Link>
          <ChevronRight className="size-3 shrink-0" />
          {category && (
            <>
              <Link
                to="/categoria/$slug"
                params={{ slug: category.slug }}
                className="shrink-0 hover:text-foreground"
              >
                {category.name}
              </Link>
              <ChevronRight className="size-3 shrink-0" />
            </>
          )}
          <span className="truncate">{product.name}</span>
        </nav>
        <div className="grid items-start gap-7 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
          <ProductGallery
            images={product.images}
            productName={product.name}
            index={imageIndex}
            onIndexChange={setImageIndex}
          />
          <div className="min-w-0 rounded-2xl border bg-card p-5 sm:p-7 lg:sticky lg:top-24">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {product.brand && (
                  <span className="text-xs font-bold uppercase tracking-[0.12em]">
                    {product.brand}
                  </span>
                )}
                <span className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <img
                    src={logo.url}
                    alt="Logo de la tienda"
                    className="h-8 w-auto object-contain"
                  />
                  <span>Atención de la tienda</span>
                </span>
              </div>
              {product.isExample && (
                <span className="rounded-full border bg-muted px-3 py-1 text-[11px] font-semibold text-muted-foreground">
                  Próximamente
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-[30px]">
              {product.name}
            </h1>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-muted-foreground">
              <span>{category?.name}</span>
              <span aria-hidden>·</span>
              <span>Código de catálogo: {product.id}</span>
            </div>
            <p className="mt-4 text-sm leading-6 text-muted-foreground sm:text-[15px]">
              {product.shortDescription}
            </p>
            {product.specifications.length > 0 && (
              <dl className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {product.specifications.slice(0, 3).map(({ label, value }) => (
                  <div key={label} className="min-w-0 rounded-xl border bg-surface/50 p-3">
                    <dt className="truncate text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                      {label}
                    </dt>
                    <dd className="mt-1 line-clamp-2 text-sm font-semibold">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
            {rating !== null && (
              <a href="#avaliacoes" className="mt-3 inline-flex">
                <Rating value={rating} count={product.reviews.length} />
              </a>
            )}
            {rating === null && product.externalRating && (
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1">
                <Rating value={product.externalRating.rating} />
                <span className="text-xs text-muted-foreground">
                  {product.externalRating.reviewCount.toLocaleString("es-AR")} calificaciones
                  externas en {product.externalRating.source}
                </span>
                <a
                  href={product.externalRating.sourceUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium underline underline-offset-2"
                >
                  Ver fuente
                </a>
              </div>
            )}
            {rating === null && !product.externalRating && (
              <a
                href="#avaliacoes"
                className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <BookOpen className="size-4" aria-hidden />
                Reseña editorial de la tienda · todavía sin opiniones de compradores
              </a>
            )}
            <div className="my-6 border-y py-5">
              <PriceBlock product={product} />
            </div>
            {product.isExample && (
              <p className="mb-5 text-xs leading-relaxed text-muted-foreground">
                Estamos confirmando precio y disponibilidad. La compra se habilitará cuando esos
                datos estén listos.
              </p>
            )}
            <VariantSelector
              groups={product.variantGroups}
              selection={selection}
              onSelect={select}
            />
            <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border bg-surface/60 p-4 transition-colors hover:bg-surface">
              <input
                type="checkbox"
                checked={giftWrap}
                onChange={(event) => setGiftWrap(event.target.checked)}
                className="mt-0.5 size-4 shrink-0 accent-primary"
              />
              <Gift className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden />
              <span className="flex flex-col gap-0.5">
                <span className="text-sm font-semibold">Preparar para regalo</span>
                <span className="text-xs text-muted-foreground">
                  Envoltorio para regalo sin costo adicional.
                </span>
              </span>
            </label>
            <div className="my-5 flex items-center justify-between gap-3">
              <div>
                <p className="mb-2 text-sm text-muted-foreground">Cantidad</p>
                <QuantitySelector
                  value={quantity}
                  max={maxQuantity(product)}
                  onChange={setQuantity}
                />
              </div>
              <button
                onClick={() => toggle(product.id)}
                aria-label={favorite ? "Quitar de favoritos" : "Agregar a favoritos"}
                aria-pressed={favorite}
                className="flex size-11 items-center justify-center rounded-lg border"
              >
                <Heart className={`size-5 ${favorite ? "fill-sale text-sale" : ""}`} />
              </button>
            </div>
            <div className="space-y-3">
              <button
                type="button"
                disabled={!purchaseEnabled}
                onClick={() => add(true)}
                className="flex h-13 w-full items-center justify-center gap-3 rounded-lg bg-buy text-sm font-bold tracking-wide text-buy-foreground transition-colors hover:bg-buy/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {product.isExample
                  ? "PRÓXIMAMENTE"
                  : available
                    ? "COMPRAR AHORA"
                    : "PRODUCTO AGOTADO"}
                <ArrowRight className="size-4" />
              </button>
              <button
                type="button"
                disabled={!purchaseEnabled}
                onClick={() => add(false)}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg border border-foreground/25 text-sm font-semibold transition-colors hover:bg-accent disabled:cursor-not-allowed disabled:opacity-50"
              >
                <ShoppingCart className="size-4" />
                AGREGAR AL CARRITO
              </button>
              {error && (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              )}
            </div>
            {product.isExample && (
              <p className="my-4 flex items-center justify-center gap-2 rounded-lg bg-muted/60 px-3 py-2.5 text-center text-[11px] text-muted-foreground">
                <LockKeyhole className="size-3.5 shrink-0" aria-hidden />
                La compra todavía no está habilitada para este producto.
              </p>
            )}
            <div className="mt-4 overflow-hidden rounded-xl border bg-background">
              <a
                href="#product-information"
                className="flex items-start gap-3 border-b p-3.5 transition-colors hover:bg-muted/50"
              >
                <Truck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="block text-xs font-semibold">Entrega y costo</span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                    Cobertura, tarifa y plazo se publicarán cuando estén confirmados.
                  </span>
                </span>
              </a>
              <a
                href="#product-information"
                className="flex items-start gap-3 border-b p-3.5 transition-colors hover:bg-muted/50"
              >
                <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="block text-xs font-semibold">Garantía de esta variante</span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                    Plazo y cobertura visibles en la pestaña de garantía.
                  </span>
                </span>
              </a>
              <a
                href="#product-information"
                className="flex items-start gap-3 p-3.5 transition-colors hover:bg-muted/50"
              >
                <Box className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                <span>
                  <span className="block text-xs font-semibold">Contenido del paquete</span>
                  <span className="mt-0.5 block text-[11px] leading-relaxed text-muted-foreground">
                    Accesorios confirmados y pendientes, listados en la ficha.
                  </span>
                </span>
              </a>
            </div>
          </div>
        </div>
        <div id="product-information" className="mt-12 scroll-mt-24 border-t pt-8">
          <ProductInfoTabs product={product} />
        </div>
        {product.benefits.length > 0 && (
          <section className="mt-12 rounded-2xl bg-surface p-6 sm:p-8">
            <h2 className="text-2xl font-bold">Pensado para facilitar tu día</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {product.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3 text-sm">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-background text-buy">
                    <Check className="size-4" />
                  </span>
                  <span className="pt-0.5">{benefit}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
        {product.usage.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">Cómo usarlo</h2>
            <ol className="mt-5 grid gap-4 sm:grid-cols-2">
              {product.usage.map((text, i) => (
                <li key={text} className="flex gap-3 rounded-xl border p-4">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-surface text-xs font-bold">
                    {i + 1}
                  </span>
                  <p className="pt-1 text-sm leading-relaxed text-muted-foreground">{text}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
        <div className="mt-12">
          <ProductReviews
            reviews={product.reviews}
            {...(product.externalRating ? { externalRating: product.externalRating } : {})}
            product={product}
          />
        </div>
        <div className="mt-12">
          <ProductFaq items={product.faq} />
        </div>
      </div>
      <div className="border-t">
        <ProductSection title="También te puede interesar" products={getRelatedProducts(product)} />
      </div>
      <ProductSection title="Otras opciones para vos" products={getRecommendedProducts(product)} />
    </>
  );
}
