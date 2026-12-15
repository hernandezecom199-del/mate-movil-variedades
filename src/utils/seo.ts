import { store } from "@/data/store";

/** Monta as meta tags de uma página (título, descrição, Open Graph e Twitter). */
export function pageMeta(input: {
  title: string;
  description: string;
  type?: "website" | "product";
}) {
  const title = `${input.title} | ${store.name}`;
  return [
    { title },
    { name: "description", content: input.description },
    { property: "og:title", content: title },
    { property: "og:description", content: input.description },
    { property: "og:type", content: input.type ?? "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
