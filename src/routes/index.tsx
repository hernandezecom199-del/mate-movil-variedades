import { createFileRoute, Link } from "@tanstack/react-router";
import logo from "@/assets/store-logo-hq.png.asset.json";
import { Armchair, ArrowRight, Bath, Lightbulb, Smartphone, Trees, Wrench } from "lucide-react";
import { HomeBanner } from "@/components/home/HomeBanner";
import { ChristmasAnnouncement } from "@/components/home/ChristmasAnnouncement";
import { Benefits } from "@/components/home/Benefits";
import { Newsletter } from "@/components/home/Newsletter";
import { ProductSection } from "@/components/product/ProductSection";
import { store } from "@/data/store";
import {
  getAllCategories,
  getFeaturedProducts,
  getProductById,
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
  tree: Trees,
  bath: Bath,
};
function Index() {
  const bannerProducts = [
    "mesa-dobravel-180",
    "armario-flexhome",
    "taladro-dewalt-con-malet-n-166-piezas",
  ].flatMap((id) => {
    const product = getProductById(id);
    return product ? [product] : [];
  });
  const bannerProductIds = new Set(bannerProducts.map((product) => product.id));

  return (
    <>
      <ChristmasAnnouncement />
      <HomeBanner products={bannerProducts} />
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
          products={getProductsOnSale()
            .filter((product) => !product.featured && !bannerProductIds.has(product.id))
            .slice(0, 4)}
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
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 rounded-2xl border p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <span className="flex size-14 items-center justify-center rounded-xl bg-background p-2">
              <img
                src={logo.url}
                alt="Logo de la tienda"
                className="max-h-full max-w-full object-contain"
              />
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
