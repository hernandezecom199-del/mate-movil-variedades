import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/ayuda")({
  head: () => ({
    meta: pageMeta({
      title: "Centro de ayuda",
      description: "Consultá sobre productos, carrito, envío y pago.",
    }),
  }),
  component: HelpPage,
});
const items = [
  {
    question: "¿Cómo elijo las opciones del producto?",
    answer:
      "En la página del producto, elegí el color o tamaño entre las opciones disponibles. Las opciones tachadas no pueden agregarse al carrito.",
  },
  {
    question: "¿El carrito queda guardado?",
    answer:
      "Sí, queda guardado en este navegador, incluso al actualizar la página. Si borrás los datos del navegador, se elimina el carrito.",
  },
  {
    question: "¿Ya puedo comprar en la tienda?",
    answer:
      "La tienda está en preparación. Los productos, precios y stock son de demostración. Los pagos no están activos y no se realiza ningún cobro.",
  },
  {
    question: "¿Cuándo llega mi pedido?",
    answer:
      "La cobertura, los plazos y los costos de entrega se publicarán antes de habilitar las ventas. No mostramos estimaciones sin datos reales.",
  },
  {
    question: "¿Cómo funcionan los cambios y la garantía?",
    answer:
      "Las condiciones comerciales están pendientes de confirmación por el titular. Podés consultar las páginas de cambios y garantías para conocer el estado actual.",
  },
];
function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">¿Cómo podemos ayudarte?</h1>
      <p className="mt-3 text-sm text-muted-foreground">
        Respuestas a las preguntas más frecuentes.
      </p>
      <Accordion type="single" collapsible className="mt-8">
        {items.map((item) => (
          <AccordionItem value={item.question} key={item.question}>
            <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
            <AccordionContent className="leading-relaxed text-muted-foreground">
              {item.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <nav className="mt-6 flex flex-col gap-3 text-sm font-medium">
        <Link to="/devoluciones">Cambios y devoluciones</Link>
        <Link to="/garantias">Garantías</Link>
        <Link to="/envios">Envíos</Link>
      </nav>
      <div className="mt-8 rounded-xl border p-5">
        <h2 className="font-semibold">Contactá a la tienda</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Los canales de atención se informarán antes de habilitar las ventas.
        </p>
      </div>
    </div>
  );
}
