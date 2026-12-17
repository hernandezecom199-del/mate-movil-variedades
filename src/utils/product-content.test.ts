import { describe, expect, it } from "vitest";
import { getAllProducts } from "@/services/catalog";
import { products } from "@/data/products";

describe("product page content", () => {
  it("provides a complete information structure for all catalog items", () => {
    const catalog = getAllProducts();

    expect(catalog).toHaveLength(33);
    for (const product of catalog) {
      expect(product.shortDescription.length, product.id).toBeGreaterThan(40);
      expect(product.description.length, product.id).toBeGreaterThanOrEqual(2);
      expect(product.specifications.length, product.id).toBeGreaterThanOrEqual(3);
      expect(product.boxContents.length, product.id).toBeGreaterThan(0);
      expect(product.shipping.length, product.id).toBeGreaterThanOrEqual(3);
      expect(product.warranty.length, product.id).toBeGreaterThanOrEqual(3);
      expect(product.faq.length, product.id).toBeGreaterThanOrEqual(4);
    }
  });

  it("does not change prices, stock, variants, or purchase-example status", () => {
    const originalById = new Map(products.map((product) => [product.id, product]));

    for (const product of getAllProducts()) {
      const original = originalById.get(product.id);
      expect(original).toBeDefined();
      expect(product.originalPriceCents).toBe(original?.originalPriceCents);
      expect(product.promoPriceCents).toBe(original?.promoPriceCents);
      expect(product.stock).toBe(original?.stock);
      expect(product.variantGroups).toEqual(original?.variantGroups);
      expect(product.isExample).toBe(original?.isExample);
    }
  });
});
