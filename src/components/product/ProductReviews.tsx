import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
  MessageSquareText,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ProductImage, Review } from "@/types/product";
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

/** Exibe somente conteúdo cadastrado; as fotos permanecem ligadas à avaliação de origem. */
export function ProductReviews({ reviews }: { reviews: Review[] }) {
  const average = averageRating(reviews);
  const [activePhoto, setActivePhoto] = useState<number | null>(null);
  const photos = useMemo<ReviewPhoto[]>(
    () =>
      reviews.flatMap((review) =>
        (review.photos ?? [])
          .filter((photo) => photo.src)
          .map((image) => ({ reviewId: review.id, author: review.author, image })),
      ),
    [reviews],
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
            Opiniones de clientes
          </h2>
        </div>
        {reviews.length > 0 && (
          <span className="shrink-0 text-sm text-muted-foreground">
            {reviews.length} {reviews.length === 1 ? "opinión" : "opiniones"}
          </span>
        )}
      </div>

      {average === null ? (
        <div className="mt-6 flex items-start gap-4 rounded-2xl border border-dashed bg-surface/70 p-5 sm:p-7">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-background text-muted-foreground">
            <MessageSquareText className="size-5" aria-hidden />
          </span>
          <div>
            <h3 className="font-semibold">Sé la primera persona en compartir su experiencia</h3>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              Este producto todavía no recibió opiniones. Cuando haya comentarios de compradores,
              aparecerán aquí.
            </p>
          </div>
        </div>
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
            {reviews.map((review) => (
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
                    {review.verifiedPurchase && (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 font-medium text-muted-foreground">
                        <BadgeCheck className="size-3.5 text-buy" aria-hidden />
                        Compra verificada
                      </span>
                    )}
                  </div>
                </article>
              </li>
            ))}
          </ul>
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
