import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

import { products } from "../src/data/products.ts";
import {
  parseReviewCsv,
  parseReviewJson,
  validateImportedReviewRecords,
  type ImportedReview,
} from "../src/utils/review-import.ts";

const inputPath = process.argv[2];
if (!inputPath) {
  console.error("Uso: npm run reviews:import -- archivo.csv|archivo.json");
  process.exit(1);
}

const input = await readFile(resolve(inputPath), "utf8");
const result = inputPath.toLowerCase().endsWith(".json")
  ? parseReviewJson(input, products)
  : parseReviewCsv(input, products);

if (result.issues.length > 0) {
  console.error("No se importó ningún registro. Corrige estas filas:");
  for (const issue of result.issues) console.error(`Fila ${issue.row}: ${issue.message}`);
  process.exit(1);
}

const outputPath = resolve("src/data/imported-reviews.json");
const existing = JSON.parse(await readFile(outputPath, "utf8")) as ImportedReview[];
const merged = new Map(existing.map((review) => [review.id, review]));
for (const review of result.records) merged.set(review.id, review);
const validated = validateImportedReviewRecords([...merged.values()], products);
if (validated.issues.length > 0) {
  for (const issue of validated.issues) console.error(`Fila ${issue.row}: ${issue.message}`);
  process.exit(1);
}

await writeFile(outputPath, `${JSON.stringify(validated.records, null, 2)}\n`, "utf8");
console.log(
  `${result.records.length} opiniones procesadas; ${validated.records.length} en el catálogo.`,
);
