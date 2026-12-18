import type { Product, ProductImage, Review, ReviewSource } from "../types/product";

export interface ImportedReview extends Review {
  productId: string;
  source: ReviewSource;
}

export interface ReviewImportIssue {
  row: number;
  message: string;
}

export interface ReviewImportResult {
  records: ImportedReview[];
  issues: ReviewImportIssue[];
}

const csvHeaders = [
  "product_id",
  "product_handle",
  "rating",
  "review_body",
  "reviewer_name",
  "review_date",
  "review_title",
  "review_origin",
  "review_origin_url",
  "picture_urls",
  "verified_purchase",
  "verification_note",
  "reuse_permission",
  "permission_note",
];

function parseCsvRows(text: string): string[][] {
  const delimiter = text.split(/\r?\n/, 1)[0]?.includes(";") ? ";" : ",";
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const char = text[index];
    if (char === '"') {
      if (quoted && text[index + 1] === '"') {
        cell += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (char === delimiter && !quoted) {
      row.push(cell.trim());
      cell = "";
    } else if ((char === "\n" || char === "\r") && !quoted) {
      if (char === "\r" && text[index + 1] === "\n") index += 1;
      row.push(cell.trim());
      if (row.some(Boolean)) rows.push(row);
      row = [];
      cell = "";
    } else {
      cell += char;
    }
  }
  if (quoted) throw new Error("El CSV tiene comillas sin cerrar.");
  row.push(cell.trim());
  if (row.some(Boolean)) rows.push(row);
  return rows;
}

function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function stableReviewId(productId: string, date: string, author: string, comment: string): string {
  const source = `${productId}|${date}|${author.trim().toLowerCase()}|${comment.trim()}`;
  let hash = 2166136261;
  for (let index = 0; index < source.length; index += 1) {
    hash = Math.imul(hash ^ source.charCodeAt(index), 16777619);
  }
  return `${productId}-${(hash >>> 0).toString(36)}`;
}

function parsePhotos(value: string): ProductImage[] | undefined {
  const urls = value
    .split("|")
    .map((url) => url.trim())
    .filter(Boolean);
  if (urls.length === 0) return undefined;
  if (urls.length > 5) throw new Error("Se permiten hasta 5 fotos por opinión.");
  return urls.map((src) => {
    const isLocal = src.startsWith("/images/");
    let isHttps = false;
    try {
      isHttps = new URL(src).protocol === "https:";
    } catch {
      isHttps = false;
    }
    if (!isLocal && !isHttps)
      throw new Error("Las fotos deben usar HTTPS o una ruta /images/ local.");
    return { src, alt: "Foto adjunta a una opinión de producto" };
  });
}

function resolveProduct(value: string, products: Product[]): Product | undefined {
  const clean = value.trim().replace(/^"|"$/g, "");
  if (!clean) return undefined;
  const direct = products.find((product) => product.id === clean || product.slug === clean);
  if (direct) return direct;
  try {
    const path = new URL(clean).pathname.replace(/\/$/, "");
    if (!path.includes("/producto/")) return undefined;
    const slug = path.split("/").at(-1);
    return products.find((product) => product.slug === slug);
  } catch {
    return undefined;
  }
}

function createRecord(
  values: Record<string, string>,
  rowNumber: number,
  products: Product[],
): { record?: ImportedReview; issue?: ReviewImportIssue } {
  try {
    const product = resolveProduct(
      values["product_id"] || values["product_handle"] || values["product_url"] || "",
      products,
    );
    if (!product)
      throw new Error("Producto no reconocido: usa su ID, slug o URL /producto/{slug}.");
    const rating = Number(values["rating"]);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      throw new Error("La nota debe ser un número entero entre 1 y 5.");
    }
    const comment = (values["review_body"] ?? "").trim();
    const author = (values["reviewer_name"] ?? "").trim();
    if (!comment || comment.length > 800)
      throw new Error("El comentario es obligatorio y admite hasta 800 caracteres.");
    if (!author || author.length > 50)
      throw new Error("El nombre del autor es obligatorio y admite hasta 50 caracteres.");
    const date = (values["review_date"] ?? "").trim();
    if (!isValidIsoDate(date) || date > new Date().toISOString().slice(0, 10)) {
      throw new Error("La fecha debe ser válida, usar AAAA-MM-DD y no estar en el futuro.");
    }
    const sourceName = (values["review_origin"] ?? "").trim();
    if (!sourceName) throw new Error("Indica el origen real de la opinión.");
    const sourceUrl = (values["review_origin_url"] ?? "").trim();
    if (sourceUrl) {
      try {
        if (new URL(sourceUrl).protocol !== "https:") throw new Error();
      } catch {
        throw new Error("El enlace de origen debe ser una URL HTTPS válida.");
      }
    }
    const claimedVerified = ["1", "true", "yes", "si", "sí"].includes(
      (values["verified_purchase"] ?? "").trim().toLowerCase(),
    );
    const verificationNote = (values["verification_note"] ?? "").trim();
    const photos = parsePhotos(values["picture_urls"] ?? "");
    const sourceKind: ReviewSource["kind"] = /mercado|amazon|walmart|shop|aliexpress|ebay/i.test(
      sourceName,
    )
      ? "marketplace"
      : /tienda|store|mate móvil/i.test(sourceName)
        ? "store"
        : "other";
    if (sourceKind === "marketplace" && !sourceUrl) {
      throw new Error("Las opiniones externas necesitan el enlace de la fuente original.");
    }
    const permissionGranted = ["granted", "yes", "true", "sí", "si"].includes(
      (values["reuse_permission"] ?? "").trim().toLowerCase(),
    );
    const permissionNote = (values["permission_note"] ?? "").trim();
    if (sourceKind === "marketplace" && (!permissionGranted || !permissionNote)) {
      throw new Error("Las opiniones externas requieren permiso de reutilización documentado.");
    }
    const review: ImportedReview = {
      productId: product.id,
      id: stableReviewId(product.id, date, author, comment),
      author,
      rating,
      date,
      ...(values["review_title"]?.trim() ? { title: values["review_title"].trim() } : {}),
      comment,
      source: {
        kind: sourceKind,
        name: sourceName,
        ...(sourceUrl ? { url: sourceUrl } : {}),
      },
      ...(claimedVerified && verificationNote ? { verifiedPurchase: true } : {}),
      ...(photos ? { photos } : {}),
    };
    return { record: review };
  } catch (error) {
    return {
      issue: {
        row: rowNumber,
        message: error instanceof Error ? error.message : "Fila inválida.",
      },
    };
  }
}

export function parseReviewCsv(text: string, products: Product[]): ReviewImportResult {
  let rows: string[][];
  try {
    rows = parseCsvRows(text.replace(/^\uFEFF/, ""));
  } catch (error) {
    return {
      records: [],
      issues: [{ row: 1, message: error instanceof Error ? error.message : "CSV inválido." }],
    };
  }
  if (rows.length < 2)
    return { records: [], issues: [{ row: 1, message: "CSV sin filas de opiniones." }] };

  const headers = (rows[0] ?? []).map((header) => header.trim().toLowerCase());
  const unknown = headers.filter(
    (header) => header && !csvHeaders.includes(header) && !["product_url"].includes(header),
  );
  if (unknown.length > 0) {
    return {
      records: [],
      issues: [{ row: 1, message: `Columnas no reconocidas: ${unknown.join(", ")}.` }],
    };
  }
  const records: ImportedReview[] = [];
  const issues: ReviewImportIssue[] = [];
  for (const [index, values] of rows.slice(1).entries()) {
    if (values.length !== headers.length) {
      issues.push({
        row: index + 2,
        message: "La fila tiene un número de celdas distinto al encabezado.",
      });
      continue;
    }
    const item = Object.fromEntries(
      headers.map((header, column) => [header, values[column] ?? ""]),
    );
    const result = createRecord(item, index + 2, products);
    if (result.record) records.push(result.record);
    if (result.issue) issues.push(result.issue);
  }
  return { records, issues };
}

export function parseReviewJson(text: string, products: Product[]): ReviewImportResult {
  try {
    const input: unknown = JSON.parse(text);
    if (!Array.isArray(input)) throw new Error("El JSON debe ser una lista de opiniones.");
    const records: ImportedReview[] = [];
    const issues: ReviewImportIssue[] = [];
    for (const [index, entry] of input.entries()) {
      if (!entry || typeof entry !== "object" || Array.isArray(entry)) {
        issues.push({ row: index + 1, message: "Cada elemento debe ser un objeto JSON." });
        continue;
      }
      const raw = entry as Record<string, unknown>;
      const source =
        raw["source"] && typeof raw["source"] === "object"
          ? (raw["source"] as Record<string, unknown>)
          : {};
      const values: Record<string, string> = {
        product_id: String(raw["productId"] ?? raw["product_id"] ?? ""),
        rating: String(raw["rating"] ?? ""),
        review_body: String(raw["comment"] ?? raw["review_body"] ?? ""),
        reviewer_name: String(raw["author"] ?? raw["reviewer_name"] ?? ""),
        review_date: String(raw["date"] ?? raw["review_date"] ?? ""),
        review_title: String(raw["title"] ?? raw["review_title"] ?? ""),
        review_origin: String(source["name"] ?? raw["review_origin"] ?? ""),
        review_origin_url: String(source["url"] ?? raw["review_origin_url"] ?? ""),
        verified_purchase: String(raw["verifiedPurchase"] ?? raw["verified_purchase"] ?? ""),
        verification_note: String(raw["verificationNote"] ?? raw["verification_note"] ?? ""),
        reuse_permission: String(raw["reusePermission"] ?? raw["reuse_permission"] ?? ""),
        permission_note: String(raw["permissionNote"] ?? raw["permission_note"] ?? ""),
      };
      if (Array.isArray(raw["photos"]) && raw["photos"].length > 0) {
        values["picture_urls"] = raw["photos"]
          .map((photo) =>
            photo && typeof photo === "object" ? (photo as { src?: unknown }).src : "",
          )
          .join("|");
      }
      const result = createRecord(values, index + 1, products);
      if (result.record) records.push(result.record);
      if (result.issue) issues.push(result.issue);
    }
    return { records, issues };
  } catch (error) {
    return {
      records: [],
      issues: [{ row: 1, message: error instanceof Error ? error.message : "JSON inválido." }],
    };
  }
}

export function validateImportedReviewRecords(
  records: ImportedReview[],
  products: Product[],
): ReviewImportResult {
  const allowed = new Set(products.map((product) => product.id));
  const seen = new Set<string>();
  const valid: ImportedReview[] = [];
  const issues: ReviewImportIssue[] = [];
  for (const [index, record] of records.entries()) {
    if (!allowed.has(record.productId)) {
      issues.push({ row: index + 1, message: `Produto desconhecido: ${record.productId}.` });
      continue;
    }
    if (!record.id || seen.has(record.id)) {
      issues.push({ row: index + 1, message: "El ID de opinión está vacío o repetido." });
      continue;
    }
    seen.add(record.id);
    valid.push(record);
  }
  return { records: valid, issues };
}
