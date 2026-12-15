import type { ReactNode } from "react";

import type { Product } from "@/types/product";

import { ProductGrid } from "./ProductGrid";

interface ProductSectionProps {
  id?: string;
  title: string;
  subtitle?: string;
  products: Product[];
  action?: ReactNode;
}

/** Seção com título e grade de produtos. Não aparece quando não há produtos. */
export function ProductSection({ id, title, subtitle, products, action }: ProductSectionProps) {
  if (products.length === 0) return null;
  return (
    <section id={id} className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-2xl font-bold sm:text-3xl">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
      <ProductGrid products={products} />
    </section>
  );
}
