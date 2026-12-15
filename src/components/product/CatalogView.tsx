import { SearchX } from "lucide-react";
import type { Product } from "@/types/product";
import { currentPriceCents } from "@/utils/price";
import { ProductGrid } from "./ProductGrid";

export function CatalogView({
  title,
  description,
  products,
  sort,
  onSortChange,
}: {
  title: string;
  description: string;
  products: Product[];
  sort: string;
  onSortChange: (sort: string) => void;
}) {
  const sorted = [...products];
  if (sort === "menor-preco") sorted.sort((a, b) => currentPriceCents(a) - currentPriceCents(b));
  if (sort === "maior-preco") sorted.sort((a, b) => currentPriceCents(b) - currentPriceCents(a));
  if (sort === "nome") sorted.sort((a, b) => a.name.localeCompare(b.name, "es-AR"));
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12">
      <h1 className="text-3xl font-bold">{title}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{description}</p>
      <div className="my-7 flex items-center justify-between gap-3 border-y py-4">
        <p className="text-sm text-muted-foreground">
          {products.length} {products.length === 1 ? "producto" : "productos"}
        </p>
        <select
          aria-label="Ordenar productos"
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="h-10 max-w-[65%] rounded-lg border bg-background px-3 text-sm"
        >
          <option value="destaque">Destacados</option>
          <option value="menor-preco">Menor precio</option>
          <option value="maior-preco">Mayor precio</option>
          <option value="nome">Nombre: A a Z</option>
        </select>
      </div>
      {products.length > 0 ? (
        <ProductGrid products={sorted} />
      ) : (
        <div className="py-16 text-center">
          <SearchX className="mx-auto size-10 text-muted-foreground" strokeWidth={1.3} />
          <h2 className="mt-4 text-xl font-semibold">No encontramos productos</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Probá otra búsqueda o explorá las categorías.
          </p>
        </div>
      )}
    </div>
  );
}
