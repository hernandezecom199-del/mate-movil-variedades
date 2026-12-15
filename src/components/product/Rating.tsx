import { Star } from "lucide-react";

import { cn } from "@/lib/utils";

interface RatingProps {
  /** Média de 0 a 5. */
  value: number;
  count?: number;
  size?: "sm" | "md";
  className?: string;
}

/** Estrelas de avaliação. Use apenas quando houver avaliações reais. */
export function Rating({ value, count, size = "sm", className }: RatingProps) {
  const starSize = size === "sm" ? "size-3.5" : "size-4.5";
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex" role="img" aria-label={`Nota ${value.toLocaleString("pt-BR")} de 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            aria-hidden
            className={cn(starSize, star <= Math.round(value) ? "fill-star text-star" : "text-border")}
          />
        ))}
      </div>
      <span className="text-sm font-medium">{value.toLocaleString("pt-BR", { minimumFractionDigits: 1 })}</span>
      {count !== undefined && (
        <span className="text-sm text-muted-foreground">
          ({count} {count === 1 ? "avaliação" : "avaliações"})
        </span>
      )}
    </div>
  );
}
