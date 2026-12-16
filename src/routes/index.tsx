import { createFileRoute, Link } from "@tanstack/react-router";
import { Armchair, ArrowRight, Boxes, Lightbulb, ImageIcon, Wrench, Smartphone } from "lucide-react";
import { Benefits } from "@/components/home/Benefits";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductSection } from "@/components/product/ProductSection";
import { store } from "@/data/store";
import {
  getAllCategories,
  getBestSellers,
  getFeaturedProducts,
  getProductsOnSale,
} from "@/services/catalog";
import { pageMeta } from "@/utils/seo";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: pageMeta({ title: "Variedades para tu día a día", description: store.description }),
  }),
  component: Index,
});

const categoryIcons = {
  armchair: Armchair,
  smartphone: Smartphone,
  wrench: Wrench,
  lightbulb: Lightbulb,
};
function Index() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:py-8">
        <div className="grid overflow-hidden rounded-2xl bg-surface lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start justify-center px-5 py-7 sm:px-10 lg:px-12 lg:py-14">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-buy">
              {store.hero.eyebrow}
            </p>
            <h1 className="max-w-lg text-[28px] font-bold leading-[1.15] sm:text-4xl lg:text-[42px]">
              {store.hero.title}
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {store.hero.text}
            </p>
            <Link
              to="/catalogo"
              className="mt-7 inline-flex h-12 items-center gap-4 rounded-lg bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Explorar productos
              <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="relative hidden min-h-48 lg:flex items-center justify-center border-t border-dashed border-foreground/10 bg-muted lg:min-h-96 lg:border-l lg:border-t-0">
            <div className="flex flex-col items-center gap-3 text-muted-foreground/60">
              <ImageIcon className="size-12" strokeWidth={1} />
              <p className="text-xs">Espacio para tu imagen principal</p>
            </div>
            <div className="absolute bottom-5 left-5 rounded-lg border bg-background/90 px-4 py-2.5">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground">
                Opciones para todos los días
              </p>
              <p className="mt-0.5 text-sm font-semibold">Hogar, herramientas, electrónica e iluminación</p>
            </div>
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 pb-9 pt-3 sm:px-6">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">Comprá por categoría</h2>
          <Link to="/catalogo" className="flex items-center gap-1 text-xs font-medium sm:text-sm">
            Ver todas
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-5">
          {getAllCategories().map((category) => {
            const Icon = categoryIcons[category.icon];
            return (
              <li key={category.id}>
                <Link
                  to="/categoria/$slug"
                  params={{ slug: category.slug }}
                  className="flex items-center gap-3 rounded-xl border px-4 py-5 transition-colors hover:border-foreground/30 hover:bg-surface sm:gap-4"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-surface sm:size-12">
                    <Icon className="size-6" strokeWidth={1.3} />
                  </span>
                  <span className="text-sm font-semibold">{category.name}</span>
                  <ArrowRight className="ml-auto hidden size-4 text-muted-foreground sm:block" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
      <Benefits />
      <ProductSection
        title="Productos destacados"
        subtitle="Una selección para ayudarte a elegir."
        products={getFeaturedProducts().slice(0, 4)}
        action={
          <Link to="/catalogo" className="flex items-center gap-1 text-xs font-semibold sm:text-sm">
            Ver todos
            <ArrowRight className="size-3.5" />
          </Link>
        }
      />
      <div className="bg-surface">
        <ProductSection
          title="Ofertas para aprovechar"
          subtitle="Compará precios y encontrá tu mejor opción."
          products={getProductsOnSale().slice(0, 4)}
          action={
            <Link
              to="/ofertas"
              className="flex items-center gap-1 text-xs font-semibold text-sale sm:text-sm"
            >
              Ver ofertas
              <ArrowRight className="size-3.5" />
            </Link>
          }
        />
      </div>
      <ProductSection
        title="Más vendidos"
        subtitle="Selección de demostración: todavía no hay datos de ventas reales."
        products={getBestSellers()}
      />
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 rounded-2xl border p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="flex size-11 items-center justify-center rounded-xl bg-surface">
              <Boxes className="size-6" strokeWidth={1.4} />
            </span>
            <h2 className="mt-4 text-2xl font-bold">
              Una tienda pensada
              <br />
              para comprar mejor
            </h2>
          </div>
          <div>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Productos de distintas categorías, información completa y una compra sin
              complicaciones. Tienda online reúne opciones para hacer tu día a día más práctico.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Hogar, herramientas, electrónica e iluminación en un solo lugar.
            </p>
            <Link
              to="/nosotros"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold"
            >
              Conocé la tienda
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
      <Newsletter />
    </>
  );
}
