import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogView } from "@/components/product/CatalogView";
import { searchProducts } from "@/services/catalog";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/buscar")({
  validateSearch: z.object({
    q: z.string().default("").catch(""),
    sort: z.string().default("destaque").catch("destaque"),
  }),
  head: () => ({
    meta: [
      ...pageMeta({
        title: "Buscar productos",
        description: "Encontrá productos por nombre, categoría y marca.",
      }),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
});
function SearchPage() {
  const { q, sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  return (
    <CatalogView
      title={q.trim() ? `Resultados para “${q}”` : "Explorá los productos"}
      description="Buscá por nombre, categoría o marca."
      products={searchProducts(q)}
      sort={sort}
      onSortChange={(value) => {
        void navigate({ search: { q, sort: value } });
      }}
    />
  );
}
