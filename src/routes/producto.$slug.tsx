import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronRight,
  Heart,
  LockKeyhole,
  PackageCheck,
  ShieldCheck,
  ShoppingCart,
  Truck,
} from "lucide-react";
import { useState } from "react";
import { isValidArgentinePostalCode } from "@/services/checkout";
import { currentPriceCents, formatPrice } from "@/utils/price";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductInfoTabs } from "@/components/product/ProductInfoTabs";
import { ProductFaq } from "@/components/product/ProductFaq";
import { ProductReviews } from "@/components/product/ProductReviews";
import { ProductImageView } from "@/components/product/ProductImageView";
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
import { defaultSelection, maxQuantity, validateSelection } from "@/utils/cart";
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
  const [imageIndex, setImageIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [cep, setCep] = useState("");
  const [deliveryMessage, setDeliveryMessage] = useState<string | null>(null);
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
    const check = addItem(product, selection, quantity);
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
          <p className="text-[10px] text-muted-foreground">Precio de ejemplo · ARS</p>
          <p className="text-lg font-bold">{formatPrice(currentPriceCents(product))}</p>
        </div>
        <button
          disabled={!purchaseEnabled}
          onClick={() => add(true)}
          className="h-11 rounded-lg bg-buy px-5 text-sm font-bold text-buy-foreground disabled:opacity-50"
        >
          {product.isExample ? "Solo de ejemplo" : available ? "Comprar ahora" : "Agotado"}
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
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {category?.name}
              </p>
              {product.isExample && (
                <span className="rounded-md border bg-surface px-2 py-1 text-[11px] font-medium text-muted-foreground">
                  Producto de ejemplo
                </span>
              )}
            </div>
            <h1 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-[30px]">
              {product.name}
            </h1>
            {product.brand && <p className="mt-2 text-xs text-muted-foreground">{product.brand}</p>}
            {rating !== null && (
              <a href="#avaliacoes" className="mt-3 inline-flex">
                <Rating value={rating} count={product.reviews.length} />
              </a>
            )}
            <div className="my-6 border-y py-5">
              <PriceBlock product={product} />
            </div>
            {product.isExample && (
              <p className="mb-5 text-xs leading-relaxed text-muted-foreground">
                Precio, stock, cuotas e información de demostración. Este producto no está a la
                venta.
              </p>
            )}
            <VariantSelector
              groups={product.variantGroups}
              selection={selection}
              onSelect={select}
            />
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
                  ? "PRODUCTO DE EJEMPLO"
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
            <p className="my-4 flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground">
              <LockKeyhole className="size-3" /> Ningún cobro sin confirmación del pago
            </p>
            <div className="rounded-xl border p-4">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Truck className="size-4" />
                Envío a tu zona
              </div>
              <form
                onSubmit={(event) => {
                  event.preventDefault();
                  setDeliveryMessage(
                    isValidArgentinePostalCode(cep)
                      ? "Código postal válido. El costo se calculará al activar el servicio de envíos."
                      : "Ingresá 4 dígitos o un CPA válido (por ejemplo, C1000AAA).",
                  );
                }}
                className="mt-3 flex gap-2"
              >
                <input
                  aria-label="Código postal de entrega"
                  autoCapitalize="characters"
                  maxLength={8}
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="1000 o C1000AAA"
                  className="h-10 min-w-0 flex-1 rounded-lg border px-3 text-sm"
                />
                <button className="rounded-lg border px-4 text-xs font-semibold">Consultar</button>
              </form>
              {deliveryMessage && (
                <p role="status" className="mt-2 text-xs text-muted-foreground">
                  {deliveryMessage}
                </p>
              )}
              <p className="mt-3 text-xs text-muted-foreground">
                Plazos y costos de envío pendientes de configuración.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
              <p className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-muted-foreground" />
                Garantía en la pestaña de abajo
              </p>
              <p className="flex items-center gap-2">
                <PackageCheck className="size-4 text-muted-foreground" />
                Información completa
              </p>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8">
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
        {product.extraImages.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-5 text-2xl font-bold">Mirá el producto en detalle</h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {product.extraImages.map((image) => (
                <div key={image.alt} className="aspect-[4/3] overflow-hidden rounded-xl border">
                  <ProductImageView image={image} />
                </div>
              ))}
            </div>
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
          <ProductReviews reviews={product.reviews} />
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
