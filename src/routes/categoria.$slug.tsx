import { createFileRoute, Link } from "@tanstack/react-router";
import { z } from "zod";
import { CatalogView } from "@/components/product/CatalogView";
import { getCategoryBySlug, getProductsByCategory } from "@/services/catalog";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/categoria/$slug")({
  validateSearch: z.object({ sort: z.string().default("destaque").catch("destaque") }),
  head: ({ params }) => {
    const category = getCategoryBySlug(params.slug);
    return {
      meta: pageMeta({
        title: category?.name ?? "Categoría no encontrada",
        description: category?.description ?? "Explorá otras categorías.",
      }),
    };
  },
  component: CategoryPage,
});
function CategoryPage() {
  const { slug } = Route.useParams();
  const { sort } = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = getCategoryBySlug(slug);
  if (!category)
    return (
      <div className="p-16 text-center">
        <h1 className="text-2xl font-bold">Categoría no encontrada</h1>
        <Link to="/catalogo" className="mt-4 inline-block underline">
          Ver todos los productos
        </Link>
      </div>
    );
  return (
    <CatalogView
      title={category.name}
      description={category.description}
      products={getProductsByCategory(category.id)}
      sort={sort}
      onSortChange={(value) => {
        void navigate({ search: { sort: value } });
      }}
    />
  );
}
