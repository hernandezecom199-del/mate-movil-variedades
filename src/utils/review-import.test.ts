import { describe, expect, it } from "vitest";

import type { Product } from "../types/product";
import { parseReviewCsv, parseReviewJson } from "./review-import";

const catalog = [{ id: "jbl-partybox-110", slug: "jbl-partybox-110" }] as Product[];

describe("review import", () => {
  it("reads quoted CSV comments and keeps source and verification provenance", () => {
    const csv = [
      "product_id,rating,review_body,reviewer_name,review_date,review_origin,review_origin_url,verified_purchase,verification_note",
      'jbl-partybox-110,5,"Buen sonido, buen bajo",Cliente,2025-04-18,"MATE MÓVIL VARIEDADES",,true,Compra revisada internamente',
    ].join("\n");
    const result = parseReviewCsv(csv, catalog);
    expect(result.issues).toEqual([]);
    expect(result.records[0]).toMatchObject({
      productId: "jbl-partybox-110",
      rating: 5,
      source: { kind: "store", name: "MATE MÓVIL VARIEDADES" },
      verifiedPurchase: true,
    });
  });

  it("rejects unknown products and external reviews without a direct source link", () => {
    const csv = [
      "product_id,rating,review_body,reviewer_name,review_date,review_origin,review_origin_url",
      "missing,5,Texto,Comprador,2025-04-18,Mercado Livre,",
      "jbl-partybox-110,5,Texto,Comprador,2025-04-18,Mercado Livre,",
    ].join("\n");
    const result = parseReviewCsv(csv, catalog);
    expect(result.records).toHaveLength(0);
    expect(result.issues[0]?.message).toContain("Producto no reconocido");
    expect(result.issues[1]?.message).toContain("enlace de la fuente original");
  });

  it("accepts valid JSON records and leaves purchase verification off without evidence", () => {
    const json = JSON.stringify([
      {
        productId: "jbl-partybox-110",
        author: "Cliente",
        rating: 4,
        date: "2025-04-18",
        comment: "Funciona bien.",
        source: { kind: "store", name: "MATE MÓVIL VARIEDADES" },
        verifiedPurchase: true,
      },
    ]);
    const result = parseReviewJson(json, catalog);
    expect(result.issues).toEqual([]);
    expect(result.records[0]?.verifiedPurchase).toBeUndefined();
  });

  it("requires documented reuse permission for external marketplace reviews", () => {
    const csv = [
      "product_id,rating,review_body,reviewer_name,review_date,review_origin,review_origin_url,reuse_permission,permission_note",
      "jbl-partybox-110,5,Texto,Comprador,2025-04-18,Mercado Livre,https://example.com/item,granted,Licencia registrada",
    ].join("\n");
    const result = parseReviewCsv(csv, catalog);
    expect(result.issues).toEqual([]);
    expect(result.records).toHaveLength(1);
  });
});
