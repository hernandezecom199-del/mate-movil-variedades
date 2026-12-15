import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/envios")({
  head: () => ({
    meta: pageMeta({
      title: "Envíos",
      description: "Información sobre cobertura, costos y seguimiento de entregas.",
    }),
  }),
  component: ShippingPage,
});
function ShippingPage() {
  return (
    <PolicyPage
      title="Envíos y entregas"
      intro="Toda la información necesaria para recibir tu pedido."
      sections={[
        {
          title: "Cobertura y costos",
          text: "La cobertura dentro de Argentina, los transportistas y las tarifas están pendientes de confirmación. El costo total deberá informarse antes de pagar.",
        },
        {
          title: "Plazos de entrega",
          text: "No mostramos fechas estimadas sin una integración o información real de logística. Los plazos se publicarán cuando la tienda esté lista para vender.",
        },
        {
          title: "Seguimiento y recepción",
          text: "El seguimiento de pedidos estará disponible después de conectar las ventas y el servicio de entrega. Si existiera un problema, se utilizará el canal de atención real que publique la tienda.",
        },
      ]}
    />
  );
}
