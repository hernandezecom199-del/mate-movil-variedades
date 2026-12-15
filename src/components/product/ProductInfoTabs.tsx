import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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
  return (
    <Tabs defaultValue="descricao" className="w-full">
      <TabsList className="h-auto w-full justify-start overflow-x-auto rounded-none border-b bg-transparent p-0">
        <TabsTrigger value="descricao" className={triggerClass}>Descrição</TabsTrigger>
        <TabsTrigger value="especificacoes" className={triggerClass}>Especificações técnicas</TabsTrigger>
        <TabsTrigger value="embalagem" className={triggerClass}>Conteúdo da embalagem</TabsTrigger>
        <TabsTrigger value="entrega" className={triggerClass}>Entrega</TabsTrigger>
        <TabsTrigger value="garantia" className={triggerClass}>Garantia</TabsTrigger>
      </TabsList>

      <div className="max-w-3xl pt-6 text-[15px] leading-relaxed">
        <TabsContent value="descricao" className="mt-0 space-y-4">
          {product.description.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </TabsContent>
        <TabsContent value="especificacoes" className="mt-0">
          {product.specifications.length === 0 ? (
            <p className="text-muted-foreground">Especificações ainda não informadas.</p>
          ) : (
            <dl className="overflow-hidden rounded-xl border">
              {product.specifications.map((spec) => (
                <div key={spec.label} className="grid grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-4 px-4 py-3 odd:bg-surface">
                  <dt className="text-muted-foreground">{spec.label}</dt>
                  <dd className="font-medium">{spec.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </TabsContent>
        <TabsContent value="embalagem" className="mt-0">
          <TextList items={product.boxContents} empty="Conteúdo da embalagem ainda não informado." />
        </TabsContent>
        <TabsContent value="entrega" className="mt-0">
          <TextList items={product.shipping} empty="Informações de entrega ainda não informadas." />
        </TabsContent>
        <TabsContent value="garantia" className="mt-0">
          <TextList items={product.warranty} empty="Informações de garantia ainda não informadas." />
        </TabsContent>
      </div>
    </Tabs>
  );
}
