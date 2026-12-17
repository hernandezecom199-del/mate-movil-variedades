import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductImageView } from "@/components/product/ProductImageView";
import type { Product } from "@/types/product";

const triggerClass =
  "shrink-0 rounded-none border-b-2 border-transparent px-4 py-3 text-sm font-medium text-muted-foreground shadow-none data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none";

function TextList({ items, empty }: { items: string[]; empty: string }) {
  if (items.length === 0) return <p className="text-muted-foreground">{empty}</p>;
  return (
    <ul className="list-disc space-y-2 pl-5">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

/** Abas de informações do produto: descrição, especificações, embalagem, entrega e garantia. */
export function ProductInfoTabs({ product }: { product: Product }) {
  const descriptionImages = Array.from(
    new Map(
      [...product.images, ...product.extraImages]
        .filter((image) => image.src)
        .map((image) => [image.src, image] as const),
    ).values(),
  );

  return (
    <Tabs defaultValue="descricao" className="w-full">
      <TabsList className="h-auto w-full justify-start overflow-x-auto rounded-none border-b bg-transparent p-0">
        <TabsTrigger value="descricao" className={triggerClass}>
          Descripción
        </TabsTrigger>
        <TabsTrigger value="especificacoes" className={triggerClass}>
          Especificaciones técnicas
        </TabsTrigger>
        <TabsTrigger value="embalagem" className={triggerClass}>
          Contenido del paquete
        </TabsTrigger>
        <TabsTrigger value="entrega" className={triggerClass}>
          Entrega
        </TabsTrigger>
        <TabsTrigger value="garantia" className={triggerClass}>
          Garantía
        </TabsTrigger>
      </TabsList>

      <div className="max-w-3xl pt-6 text-[15px] leading-relaxed">
        <TabsContent value="descricao" className="mt-0 space-y-4">
          {product.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {descriptionImages.length > 0 && (
            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {descriptionImages.map((image) => (
                <figure
                  key={image.src}
                  className="aspect-[4/3] overflow-hidden rounded-xl border bg-surface"
                >
                  <ProductImageView image={image} className="object-contain" />
                </figure>
              ))}
            </div>
          )}
        </TabsContent>
        <TabsContent value="especificacoes" className="mt-0">
          {product.specifications.length === 0 ? (
            <p className="text-muted-foreground">Especificaciones pendientes.</p>
          ) : (
            <>
              <dl className="overflow-hidden rounded-xl border">
                {product.specifications.map((spec) => (
                  <div
                    key={spec.label}
                    className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-4 py-3 odd:bg-surface"
                  >
                    <dt className="text-muted-foreground">{spec.label}</dt>
                    <dd className="font-medium">{spec.value}</dd>
                  </div>
                ))}
              </dl>
              {product.informationSources?.map((source) => (
                <p key={source.url} className="mt-3 text-xs text-muted-foreground">
                  Datos técnicos consultados en{" "}
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2"
                  >
                    {source.name}
                  </a>
                </p>
              ))}
            </>
          )}
        </TabsContent>
        <TabsContent value="embalagem" className="mt-0">
          <TextList items={product.boxContents} empty="Contenido del paquete pendiente." />
        </TabsContent>
        <TabsContent value="entrega" className="mt-0">
          <TextList items={product.shipping} empty="Información de envío pendiente." />
        </TabsContent>
        <TabsContent value="garantia" className="mt-0">
          <TextList items={product.warranty} empty="Información de garantía pendiente." />
        </TabsContent>
      </div>
    </Tabs>
  );
}
