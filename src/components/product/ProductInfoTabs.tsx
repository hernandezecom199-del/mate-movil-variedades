import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProductImageView } from "@/components/product/ProductImageView";
import { Link } from "@tanstack/react-router";
import { Box, CircleHelp, ShieldCheck, Truck } from "lucide-react";
import type { Product } from "@/types/product";

const triggerClass =
  "shrink-0 rounded-none border-b-2 border-transparent px-4 py-3 text-sm font-medium text-muted-foreground shadow-none data-[state=active]:border-foreground data-[state=active]:bg-transparent data-[state=active]:text-foreground data-[state=active]:shadow-none";

function InfoPanel({
  icon: Icon,
  eyebrow,
  title,
  intro,
  items,
  link,
}: {
  icon: typeof Box;
  eyebrow: string;
  title: string;
  intro: string;
  items: string[];
  link?: { to: "/envios" | "/garantias"; label: string };
}) {
  return (
    <article className="overflow-hidden rounded-2xl border bg-card shadow-sm">
      <div className="flex items-start gap-4 border-b bg-surface/60 p-5 sm:p-6">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-background text-primary shadow-sm">
          <Icon className="size-5" aria-hidden />
        </span>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            {eyebrow}
          </p>
          <h2 className="mt-1 text-lg font-bold sm:text-xl">{title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{intro}</p>
        </div>
      </div>
      <ul className="grid gap-3 p-5 sm:grid-cols-2 sm:p-6">
        {items.map((item, index) => (
          <li
            key={item}
            className="flex gap-3 rounded-xl border bg-background p-4 text-sm leading-relaxed"
          >
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-bold text-primary">
              {index + 1}
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {link && (
        <div className="border-t px-5 py-4 text-sm sm:px-6">
          <Link
            to={link.to}
            className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
          >
            <CircleHelp className="size-4" aria-hidden />
            {link.label}
          </Link>
        </div>
      )}
    </article>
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

      <div className="pt-6 text-[15px] leading-relaxed">
        <TabsContent value="descricao" className="mt-0 space-y-4">
          <div className="mb-6 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Conocé los detalles
            </p>
            <h2 className="mt-2 text-2xl font-bold">Una ficha clara para elegir con confianza</h2>
          </div>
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
          <div className="mb-5 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Ficha técnica
            </p>
            <h2 className="mt-2 text-2xl font-bold">Datos del modelo</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Consultá las características publicadas y comparalas con el uso que necesitás.
            </p>
          </div>
          {product.specifications.length > 0 ? (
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
          ) : (
            <p className="rounded-xl border p-5 text-sm text-muted-foreground">
              La tienda todavía debe confirmar la ficha técnica de esta variante.
            </p>
          )}
        </TabsContent>
        <TabsContent value="embalagem" className="mt-0">
          <InfoPanel
            icon={Box}
            eyebrow="Lo que recibís"
            title="Contenido del paquete"
            intro="El listado distingue los elementos anunciados de los accesorios que todavía necesitan confirmación."
            items={product.boxContents}
          />
        </TabsContent>
        <TabsContent value="entrega" className="mt-0">
          <InfoPanel
            icon={Truck}
            eyebrow="Antes de confirmar"
            title="Entrega y costos, con claridad"
            intro="No publicamos una fecha estimada ni un costo de envío inventados. Esta es la información actual de la tienda."
            items={product.shipping}
            link={{ to: "/envios", label: "Ver política de envíos" }}
          />
        </TabsContent>
        <TabsContent value="garantia" className="mt-0">
          <InfoPanel
            icon={ShieldCheck}
            eyebrow="Cobertura del producto"
            title="Garantía aplicable a esta variante"
            intro="La ficha mostrará el plazo y el alcance cuando la tienda confirme las condiciones de este modelo."
            items={product.warranty}
            link={{ to: "/garantias", label: "Ver política de garantías" }}
          />
        </TabsContent>
      </div>
    </Tabs>
  );
}
