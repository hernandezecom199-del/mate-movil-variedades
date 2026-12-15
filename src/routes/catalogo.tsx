import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogView } from "@/components/product/CatalogView";
import { getAllProducts } from "@/services/catalog";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/catalogo")({
  validateSearch: z.object({ sort: z.string().default("destaque").catch("destaque") }),
  head: () => ({
    meta: pageMeta({
      title: "Todos los productos",
      description: "Explorá el catálogo completo de Tienda online.",
    }),
  }),
  component: CatalogPage,
});
function CatalogPage() {
  const { sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CatalogView
      title="Todos los productos"
      description="Opciones para tu casa, para vos y para todos los días. Catálogo de demostración."
      products={getAllProducts()}
      sort={sort}
      onSortChange={(value) => {
        void navigate({ search: { sort: value } });
      }}
    />
  );
}
