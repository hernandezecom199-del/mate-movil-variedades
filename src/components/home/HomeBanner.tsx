import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";

import { getCategoryById } from "@/services/catalog";
import type { Product } from "@/types/product";

export function HomeBanner({ products }: { products: Product[] }) {
  const slides = products.filter((product) => product.images.some((image) => image.src));
  const [active, setActive] = useState(0);
  if (slides.length === 0) return null;

  const product = slides[active % slides.length];
  if (!product) return null;
  const image = product.images.find((item) => item.src)!;
  const category = getCategoryById(product.categoryId);
  const move = (direction: number) =>
    setActive((current) => (current + direction + slides.length) % slides.length);

  return (
    <section
      role="region"
      aria-label="Productos destacados"
      aria-roledescription="carrusel"
      className="mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:py-8"
    >
      <div className="relative isolate overflow-hidden rounded-[1.75rem] bg-surface">
        <div className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] bg-gradient-to-l from-brand-yellow/20 via-surface to-transparent sm:block" />
        <div
          key={product.id}
          className="grid min-h-[390px] animate-in fade-in duration-500 sm:min-h-[430px] lg:grid-cols-[1fr_0.9fr]"
        >
          <div className="order-2 flex flex-col items-start justify-center px-6 pb-7 pt-2 sm:px-10 sm:pb-10 sm:pt-5 lg:order-1 lg:px-14 lg:py-14">
            <span className="inline-flex items-center gap-2 rounded-full border bg-background/80 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-buy" />
              {category?.name ?? "Selección de la tienda"}
            </span>
            <h1 className="mt-5 max-w-xl text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[3.25rem]">
              {product.name}
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Descubrí esta opción del catálogo y conocé todos sus detalles.
            </p>
            {product.isExample && (
              <p className="mt-3 text-xs text-muted-foreground">
                Producto de ejemplo · información pendiente de confirmación
              </p>
            )}
            <Link
              to="/producto/$slug"
              params={{ slug: product.slug }}
              className="mt-7 inline-flex h-12 items-center gap-3 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Ver producto <ChevronRight className="size-4" aria-hidden />
            </Link>
          </div>
          <Link
            to="/producto/$slug"
            params={{ slug: product.slug }}
            aria-label={`Ver ${product.name}`}
            className="order-1 flex min-h-56 items-center justify-center overflow-hidden px-7 pt-7 sm:min-h-64 sm:px-12 sm:pt-10 lg:order-2 lg:min-h-0 lg:px-8 lg:py-10"
          >
            <img
              src={image.src}
              alt={image.alt}
              loading={active === 0 ? "eager" : "lazy"}
              fetchPriority={active === 0 ? "high" : "auto"}
              decoding="async"
              width={900}
              height={700}
              className="h-full max-h-[330px] w-full object-contain drop-shadow-[0_24px_36px_rgba(20,28,40,0.12)] transition-transform duration-500 hover:scale-[1.03] sm:max-h-[370px]"
            />
          </Link>
        </div>

        {slides.length > 1 && (
          <div className="absolute bottom-5 right-5 flex items-center gap-2 sm:bottom-7 sm:right-8">
            <span className="mr-2 text-xs font-medium tabular-nums text-muted-foreground">
              {String(active + 1).padStart(2, "0")} <span className="mx-1 text-border">/</span>{" "}
              {String(slides.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label="Banner anterior"
              className="flex size-10 items-center justify-center rounded-full border bg-background/90 transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowLeft className="size-4" aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => move(1)}
              aria-label="Siguiente banner"
              className="flex size-10 items-center justify-center rounded-full border bg-background/90 transition hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <ArrowRight className="size-4" aria-hidden />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
