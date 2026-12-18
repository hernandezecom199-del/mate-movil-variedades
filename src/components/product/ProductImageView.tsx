import { ImageIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/product";

interface ProductImageViewProps {
  image: ProductImage | undefined;
  /** Primeira imagem visível da página: carrega com prioridade. */
  priority?: boolean;
  /** Miniaturas mostram só o ícone do espaço reservado. */
  compact?: boolean;
  className?: string;
}

/** Mostra a foto do produto ou, sem foto cadastrada, um espaço reservado discreto. */
export function ProductImageView({
  image,
  priority = false,
  compact = false,
  className,
}: ProductImageViewProps) {
  if (image?.src) {
    return (
      <div className="relative h-full w-full">
      <img
        src={image.src}
        alt={image.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding="async"
        width={1200}
        height={1200}
        className={cn("h-full w-full object-contain bg-background", className)}
      />
      {image.illustrative && !compact && (
        <span className="absolute bottom-2 left-2 right-2 rounded bg-background/95 px-2 py-1 text-center text-[10px] text-muted-foreground">
          Imagen ilustrativa · modelo similar
        </span>
      )}
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={image?.alt ?? "Imagen del producto"}
      className={cn(
        "flex h-full w-full flex-col items-center justify-center gap-2 bg-surface text-muted-foreground/70",
        className,
      )}
    >
      <ImageIcon className={compact ? "size-5" : "size-9"} strokeWidth={1.25} aria-hidden />
      {!compact && (
        <span className="px-3 text-center text-xs">Espacio para la foto del producto</span>
      )}
    </div>
  );
}
