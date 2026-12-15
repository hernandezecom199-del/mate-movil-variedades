import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";
import { ProductGrid } from "@/components/product/ProductGrid";
import { useFavorites } from "@/hooks/use-favorites";
import { getAllProducts } from "@/services/catalog";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/favoritos")({
  head: () => ({
    meta: [
      ...pageMeta({
        title: "Mis favoritos",
        description: "Tus productos favoritos en un solo lugar.",
      }),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: FavoritesPage,
});
function FavoritesPage() {
  const { ids, ready } = useFavorites();
  const products = getAllProducts().filter((product) => ids.includes(product.id));
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Mis favoritos</h1>
      <p className="mt-2 mb-8 text-sm text-muted-foreground">
        Tus favoritos se guardan en este navegador.
      </p>
      {!ready ? (
        <p>Cargando favoritos…</p>
      ) : products.length ? (
        <ProductGrid products={products} />
      ) : (
        <div className="py-16 text-center">
          <Heart className="mx-auto size-12 text-muted-foreground" strokeWidth={1.1} />
          <h2 className="mt-4 text-xl font-semibold">Todavía no tenés favoritos</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Tocá el corazón de un producto para guardarlo acá.
          </p>
          <Link
            to="/catalogo"
            className="mt-6 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Explorar productos
          </Link>
        </div>
      )}
    </div>
  );
}
