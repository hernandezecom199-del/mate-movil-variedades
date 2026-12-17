import {
  BadgeCheck,
  BookOpenText,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  Sparkles,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ExternalRating, Product, ProductImage, Review } from "@/types/product";
import { averageRating, formatReviewDate } from "@/utils/reviews";

type ReviewPhoto = { reviewId: string; author: string; image: ProductImage };

function ReviewPhotoImage({ image, className = "" }: { image: ProductImage; className?: string }) {
  const [broken, setBroken] = useState(false);
  if (!image.src || broken) {
    return (
      <span
        className={`flex items-center justify-center bg-muted text-muted-foreground ${className}`}
        aria-label="Imagem indisponível"
      >
        <ImageIcon className="size-6" aria-hidden />
      </span>
    );
  }
  return (
    <img
      src={image.src}
      alt={image.alt}
      loading="lazy"
      decoding="async"
      onError={() => setBroken(true)}
      className={`h-full w-full object-cover ${className}`}
    />
  );
}

function ReviewStars({ value, large = false }: { value: number; large?: boolean }) {
  return (
    <span
      className="inline-flex items-center gap-0.5"
      role="img"
      aria-label={`${value} de 5 estrellas`}
    >
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden
          className={`${large ? "size-5" : "size-4"} ${star <= value ? "fill-star text-star" : "text-border"}`}
        />
      ))}
    </span>
  );
}

function EditorialPoints({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h5 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {title}
      </h5>
      <ul className="mt-2 grid gap-1.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2 leading-relaxed">
            <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Exibe somente conteúdo cadastrado; as fotos permanecem ligadas à avaliação de origem. */
export function ProductReviews({
  reviews,
  externalRating,
  product,
}: {
  reviews: Review[];
  externalRating?: ExternalRating;
  product: Pick<Product, "images" | "editorialReviews">;
}) {
  const average = averageRating(reviews);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const [visibleReviewCount, setVisibleReviewCount] = useState(8);
  const visibleReviews = useMemo(
    () => reviews.slice(0, visibleReviewCount),
    [reviews, visibleReviewCount],
  );
  const photos = useMemo<ReviewPhoto[]>(
    () =>
      visibleReviews.flatMap((review) =>
        (review.photos ?? [])
          .filter((photo) => photo.src)
          .map((image) => ({ reviewId: review.id, author: review.author, image })),
      ),
    [visibleReviews],
  );
  const productImages = useMemo(
    () => product.images.filter((image) => image.src).slice(0, 6),
    [product.images],
  );
  const distribution = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((review) => Math.round(review.rating) === rating).length,
  }));

  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-titulo" className="scroll-mt-40">
      <div className="flex items-end justify-between gap-4 border-b pb-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
            Experiências de compra
          </p>
          <h2 id="avaliacoes-titulo" className="mt-2 text-2xl font-bold sm:text-3xl">
            Reseñas y opiniones del producto
          </h2>
        </div>
        {reviews.length > 0 && (
          <span className="shrink-0 text-sm text-muted-foreground">
            {reviews.length} {reviews.length === 1 ? "opinión" : "opiniones"}
          </span>
        )}
      </div>

      {externalRating && (
        <div className="mt-6 rounded-2xl border bg-card p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <span className="font-display text-4xl font-bold tracking-tight">
              {externalRating.rating.toLocaleString("es-AR", {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </span>
            <div>
              <ReviewStars value={Math.round(externalRating.rating)} large />
              <p className="mt-1 text-sm text-muted-foreground">
                {externalRating.reviewCount.toLocaleString("es-AR")} opiniones publicadas en{" "}
                {externalRating.source}
              </p>
            </div>
          </div>
          {externalRating.distribution && (
            <div
              className="mt-5 grid max-w-xl gap-2"
              aria-label={`Distribución externa de calificaciones en ${externalRating.source}`}
            >
              {[5, 4, 3, 2, 1].map((rating) => {
                const count = externalRating.distribution?.[rating as 1 | 2 | 3 | 4 | 5] ?? 0;
                return (
                  <div
                    key={rating}
                    className="grid grid-cols-[2.5rem_1fr_2.5rem] items-center gap-3 text-xs"
                  >
                    <span className="flex items-center gap-1 text-muted-foreground">
                      {rating}
                      <Star className="size-3 fill-star text-star" aria-hidden />
                    </span>
                    <span className="h-2 overflow-hidden rounded-full bg-muted">
                      <span
                        className="block h-full rounded-full bg-star"
                        style={{ width: `${(count / externalRating.reviewCount) * 100}%` }}
                      />
                    </span>
                    <span className="text-right tabular-nums text-muted-foreground">
                      {count.toLocaleString("es-AR")}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
          <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
            Calificación externa; no corresponde a compradores de esta tienda.{" "}
            <a
              href={externalRating.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-foreground underline underline-offset-4"
            >
              Consultar fuente en {externalRating.source}
            </a>
          </p>
        </div>
      )}

      <section aria-labelledby="analisis-editorial-titulo" className="mt-7">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
              <Sparkles className="size-3.5" aria-hidden />
              Mirada de la tienda
            </p>
            <h3 id="analisis-editorial-titulo" className="mt-2 text-xl font-bold sm:text-2xl">
              Análisis editorial del producto
            </h3>
          </div>
          <span className="rounded-full border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
            Contenido original · no son opiniones de compradores
          </span>
        </div>
        <p className="mb-6 max-w-3xl text-sm leading-6 text-muted-foreground">
          Características, usos y puntos a considerar, organizados a partir de la información
          publicada para este modelo.
        </p>

        {productImages.length > 0 ? (
          <div className="mb-6">
            <h4 className="mb-3 text-sm font-semibold">Galería del producto</h4>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {productImages.map((image, index) => (
                <li key={`${image.src}-${index}`}>
                  <figure className="overflow-hidden rounded-xl border bg-surface">
                    <div className="aspect-square">
                      <img
                        src={image.src}
                        alt={image.alt}
                        loading="lazy"
                        decoding="async"
                        className="size-full object-contain p-2"
                      />
                    </div>
                    <figcaption className="truncate border-t px-2.5 py-2 text-[11px] text-muted-foreground">
                      {image.alt}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <p className="mb-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
            La ficha todavía no tiene fotografías de producto disponibles.
          </p>
        )}

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {(product.editorialReviews ?? []).map((editorial) => (
            <article
              key={editorial.id}
              className="flex h-full flex-col rounded-2xl border bg-card p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <BookOpenText className="size-4" aria-hidden />
                Análisis editorial de la tienda
              </div>
              <h4 className="mt-3 text-lg font-bold leading-snug">{editorial.title}</h4>
              <p className="mt-3 text-sm leading-6 text-foreground/85">{editorial.text}</p>
              <div className="mt-5 grid gap-4 border-t pt-4 text-sm">
                <EditorialPoints title="Puntos positivos" items={editorial.positives} />
                <EditorialPoints
                  title="Características relevantes"
                  items={editorial.characteristics}
                />
                <EditorialPoints title="Aplicaciones" items={editorial.applications} />
                <EditorialPoints title="A tener en cuenta" items={editorial.observations} />
              </div>
            </article>
          ))}
        </div>
      </section>

      {average === null ? (
        <p className="mt-6 rounded-xl border border-dashed p-4 text-sm text-muted-foreground">
          Todavía no hay opiniones de compradores para este producto. El análisis editorial de
          arriba es contenido de la tienda y no se mezcla con calificaciones reales.
        </p>
      ) : (
        <>
          <div className="mt-6 grid gap-6 rounded-2xl border bg-card p-5 sm:grid-cols-[minmax(190px,0.8fr)_1.2fr] sm:p-7">
            <div className="flex flex-col justify-center border-b pb-5 sm:border-b-0 sm:border-r sm:pb-0 sm:pr-7">
              <span className="font-display text-5xl font-bold tracking-tight">
                {average.toLocaleString("es-AR", {
                  minimumFractionDigits: 1,
                  maximumFractionDigits: 1,
                })}
              </span>
              <ReviewStars value={Math.round(average)} large />
              <p className="mt-2 text-sm text-muted-foreground">
                Promedio de {reviews.length} {reviews.length === 1 ? "opinión" : "opiniones"}
              </p>
            </div>
            <div
              className="flex flex-col justify-center gap-2"
              aria-label="Distribución de calificaciones"
            >
              {distribution.map(({ rating, count }) => (
                <div
                  key={rating}
                  className="grid grid-cols-[2.5rem_1fr_2rem] items-center gap-3 text-xs"
                >
                  <span className="flex items-center gap-1 text-muted-foreground">
                    {rating}
                    <Star className="size-3 fill-star text-star" aria-hidden />
                  </span>
                  <span className="h-2 overflow-hidden rounded-full bg-muted">
                    <span
                      className="block h-full rounded-full bg-star transition-[width]"
                      style={{ width: `${(count / reviews.length) * 100}%` }}
                    />
                  </span>
                  <span className="text-right tabular-nums text-muted-foreground">{count}</span>
                </div>
              ))}
            </div>
          </div>

          {photos.length > 0 && (
            <div className="mt-8">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h3 className="text-lg font-semibold">Fotos de compradores</h3>
                <span className="text-xs text-muted-foreground">
                  {photos.length} {photos.length === 1 ? "foto" : "fotos"}
                </span>
              </div>
              <ul className="flex gap-3 overflow-x-auto pb-2">
                {photos.map(({ reviewId, author, image }, index) => (
                  <li key={`${reviewId}-${image.src}-${index}`} className="shrink-0">
                    <button
                      type="button"
                      onClick={() => setActivePhoto(index)}
                      aria-label={`Ampliar foto de ${author}`}
                      className="block size-24 overflow-hidden rounded-xl border bg-muted transition hover:ring-2 hover:ring-ring focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:size-28"
                    >
                      <ReviewPhotoImage image={image} />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <ul className="mt-6 divide-y rounded-2xl border bg-card">
            {visibleReviews.map((review) => (
              <li key={review.id} className="p-5 sm:p-7">
                <article>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <ReviewStars value={Math.round(review.rating)} />
                      {review.title && <h3 className="mt-2 font-semibold">{review.title}</h3>}
                    </div>
                    <time dateTime={review.date} className="text-xs text-muted-foreground">
                      {formatReviewDate(review.date)}
                    </time>
                  </div>
                  <p className="mt-3 text-sm leading-7 text-foreground/85">{review.comment}</p>
                  {review.photos && review.photos.filter((photo) => photo.src).length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {review.photos
                        .filter((photo) => photo.src)
                        .map((image, index) => {
                          const photoIndex = photos.findIndex(
                            (photo) =>
                              photo.reviewId === review.id && photo.image.src === image.src,
                          );
                          return (
                            <li key={`${image.src}-${index}`}>
                              <button
                                type="button"
                                onClick={() => setActivePhoto(photoIndex >= 0 ? photoIndex : 0)}
                                aria-label={`Ver foto ${index + 1} de la opinión de ${review.author}`}
                                className="size-[4.5rem] overflow-hidden rounded-lg border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                              >
                                <ReviewPhotoImage image={image} />
                              </button>
                            </li>
                          );
                        })}
                    </ul>
                  )}
                  <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t pt-4 text-xs">
                    <span className="font-semibold">{review.author}</span>
                    {review.source && (
                      <span className="text-muted-foreground">
                        Fuente:{" "}
                        {review.source.url ? (
                          <a
                            href={review.source.url}
                            target="_blank"
                            rel="noreferrer"
                            className="underline underline-offset-2"
                          >
                            {review.source.name}
                          </a>
                        ) : (
                          review.source.name
                        )}
                      </span>
                    )}
                    {review.verifiedPurchase && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 font-medium text-muted-foreground">
                        <BadgeCheck className="size-3.5 text-buy" aria-hidden />
                        Compra verificada en {review.source?.name ?? "la tienda"}
                      </span>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
          {reviews.length > visibleReviews.length && (
            <button
              type="button"
              onClick={() => setVisibleReviewCount((count) => count + 8)}
              className="mt-5 w-full rounded-xl border px-4 py-3 text-sm font-semibold transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Ver más opiniones ({reviews.length - visibleReviews.length} restantes)
            </button>
          )}
        </>
      )}

      <Dialog open={activePhoto !== null} onOpenChange={(open) => !open && setActivePhoto(null)}>
        <DialogContent className="w-[calc(100vw-1.25rem)] max-w-3xl gap-3 p-3 sm:p-5">
          <DialogTitle className="pr-8 text-base">
            {activePhoto === null
              ? "Foto de comprador"
              : `Foto de ${photos[activePhoto]?.author ?? "comprador"}`}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Galería de fotos compartidas en opiniones de clientes
          </DialogDescription>
          <div className="relative flex aspect-square max-h-[72dvh] items-center justify-center overflow-hidden rounded-xl bg-muted">
            {activePhoto !== null && photos[activePhoto] && (
              <ReviewPhotoImage image={photos[activePhoto].image} className="object-contain" />
            )}
            {photos.length > 1 && activePhoto !== null && (
              <>
                <button
                  type="button"
                  aria-label="Foto anterior"
                  onClick={() => setActivePhoto((activePhoto - 1 + photos.length) % photos.length)}
                  className="absolute left-3 flex size-10 items-center justify-center rounded-full border bg-background/95 shadow"
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label="Siguiente foto"
                  onClick={() => setActivePhoto((activePhoto + 1) % photos.length)}
                  className="absolute right-3 flex size-10 items-center justify-center rounded-full border bg-background/95 shadow"
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </>
            )}
          </div>
          {activePhoto !== null && photos.length > 1 && (
            <p className="text-center text-xs text-muted-foreground">
              {activePhoto + 1} de {photos.length}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
