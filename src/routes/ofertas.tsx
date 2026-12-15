import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogView } from "@/components/product/CatalogView";
import { getProductsOnSale } from "@/services/catalog";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/ofertas")({
  validateSearch: z.object({ sort: z.string().default("destaque").catch("destaque") }),
  head: () => ({
    meta: pageMeta({
      title: "Ofertas",
      description: "Compará precios y encontrá ofertas en Tienda online.",
    }),
  }),
  component: OffersPage,
});
function OffersPage() {
  const { sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CatalogView
      title="Ofertas para aprovechar"
      description="Descuentos calculados a partir de los precios publicados. Productos de demostración."
      products={getProductsOnSale()}
      sort={sort}
      onSortChange={(value) => {
        void navigate({ search: { sort: value } });
      }}
    />
  );
}
