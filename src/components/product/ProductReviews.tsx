import { BadgeCheck } from "lucide-react";

import type { Review } from "@/types/product";
import { averageRating, formatReviewDate } from "@/utils/reviews";

import { Rating } from "./Rating";

/** Avaliações de clientes. Mostra apenas o que está cadastrado no produto. */
export function ProductReviews({ reviews }: { reviews: Review[] }) {
  const average = averageRating(reviews);

  return (
    <section id="avaliacoes" aria-labelledby="avaliacoes-titulo" className="scroll-mt-40">
      <h2 id="avaliacoes-titulo" className="text-2xl font-bold">
        Avaliações de clientes
      </h2>
      {average === null ? (
        <p className="mt-4 rounded-xl border border-dashed p-6 text-sm text-muted-foreground">
          Este produto ainda não recebeu avaliações.
        </p>
      ) : (
        <>
          <Rating value={average} count={reviews.length} size="md" className="mt-3" />
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <li key={review.id} className="rounded-xl border p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Rating value={review.rating} />
                  <time dateTime={review.date} className="text-xs text-muted-foreground">
                    {formatReviewDate(review.date)}
                  </time>
                </div>
                {review.title && <h3 className="mt-3 font-semibold">{review.title}</h3>}
                <p className="mt-2 text-sm leading-relaxed">{review.comment}</p>
                <p className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="font-medium text-foreground">{review.author}</span>
                  {review.verifiedPurchase && (
                    <>
                      <BadgeCheck className="size-3.5 text-buy" aria-hidden /> Compra verificada
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}
