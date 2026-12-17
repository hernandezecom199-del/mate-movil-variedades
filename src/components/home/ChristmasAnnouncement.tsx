import { Link } from "@tanstack/react-router";
import { ArrowRight, Gift } from "lucide-react";

export function ChristmasAnnouncement() {
  return (
    <section
      aria-label="Promociones de Navidad"
      className="mx-auto max-w-7xl px-4 pt-4 sm:px-6 lg:pt-6"
    >
      <div className="flex flex-col gap-5 rounded-2xl bg-primary p-5 text-primary-foreground sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
            <Gift className="size-5" aria-hidden />
          </span>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">
              Especial de Navidad
            </p>
            <h2 className="mt-1 text-lg font-bold sm:text-xl">
              ¡Celebrá la Navidad con descuentos especiales!
            </h2>
            <p className="mt-1 text-sm text-primary-foreground/80">
              Promociones navideñas para encontrar el regalo ideal.
            </p>
          </div>
        </div>
        <Link
          to="/ofertas"
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-lg bg-background px-4 text-sm font-semibold text-foreground transition-colors hover:bg-background/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-background focus-visible:ring-offset-2 focus-visible:ring-offset-primary"
        >
          Ver ofertas <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  );
}
