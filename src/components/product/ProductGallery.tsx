import { ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { useState, type PointerEvent } from "react";

import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import type { ProductImage } from "@/types/product";

import { ProductImageView } from "./ProductImageView";

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
  index: number;
  onIndexChange: (index: number) => void;
}

const arrowClass =
  "absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full border bg-background/95 shadow-sm transition-colors hover:bg-accent";

/**
 * Galeria do produto: foto principal, miniaturas, setas, zoom ao passar o mouse
 * e janela ampliada ao clicar.
 */
export function ProductGallery({ images, productName, index, onIndexChange }: ProductGalleryProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState<string | null>(null);

  const total = images.length;
  const safeIndex = Math.min(Math.max(index, 0), Math.max(total - 1, 0));
  const current = images[safeIndex];
  if (!current) return null;

  const go = (delta: number) => onIndexChange((safeIndex + delta + total) % total);

  const handlePointerMove = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin(`${x}% ${y}%`);
  };

  return (
    <div className="min-w-0">
      <div className="relative aspect-square overflow-hidden rounded-2xl border bg-surface">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setZoomOrigin(null)}
          aria-label="Ampliar imagen"
          className="block h-full w-full cursor-zoom-in"
        >
          <div
            key={safeIndex}
            className="h-full w-full animate-in fade-in duration-300 transition-transform ease-out"
            style={
              zoomOrigin ? { transform: "scale(1.8)", transformOrigin: zoomOrigin } : undefined
            }
          >
            <ProductImageView image={current} priority={safeIndex === 0} />
          </div>
        </button>

        <span className="pointer-events-none absolute right-3 top-3 flex size-9 items-center justify-center rounded-full border bg-background/95">
          <Expand className="size-4" aria-hidden />
        </span>

        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Imagen anterior"
              className={cn(arrowClass, "left-3")}
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Siguiente imagen"
              className={cn(arrowClass, "right-3")}
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
            <span className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-foreground/80 px-2.5 py-1 text-xs font-medium text-background">
              {safeIndex + 1} / {total}
            </span>
          </>
        )}
      </div>

      {total > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {images.map((image, i) => (
            <li key={i} className="shrink-0">
              <button
                type="button"
                onClick={() => onIndexChange(i)}
                aria-label={`Ver imagen ${i + 1}`}
                aria-current={i === safeIndex}
                className={cn(
                  "block size-16 overflow-hidden rounded-lg border-2 transition-colors sm:size-20",
                  i === safeIndex ? "border-foreground" : "border-transparent hover:border-input",
                )}
              >
                <ProductImageView image={image} compact />
              </button>
            </li>
          ))}
        </ul>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="w-[calc(100vw-1.5rem)] max-w-3xl gap-3 p-3 sm:p-5">
          <DialogTitle className="pr-8 text-base">{productName}</DialogTitle>
          <DialogDescription className="sr-only">
            Imagen {safeIndex + 1} de {total} en tamaño ampliado
          </DialogDescription>
          <div className="relative aspect-square overflow-hidden rounded-xl bg-surface">
            <div key={safeIndex} className="h-full w-full animate-in fade-in duration-300">
              <ProductImageView image={current} className="object-contain" />
            </div>
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Imagen anterior ampliada"
                  className={cn(arrowClass, "left-3")}
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Siguiente imagen ampliada"
                  className={cn(arrowClass, "right-3")}
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </>
            )}
          </div>
          <p className="text-center text-sm text-muted-foreground">
            Imagen {safeIndex + 1} de {total}
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}
