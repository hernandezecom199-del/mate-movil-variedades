import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/devoluciones")({
  head: () => ({
    meta: pageMeta({
      title: "Cambios y devoluciones",
      description: "Condiciones y procedimiento de cambios y devoluciones.",
    }),
  }),
  component: ReturnsPage,
});
function ReturnsPage() {
  return (
    <PolicyPage
      title="Cambios y devoluciones"
      intro="Información sobre solicitudes de cambio, devolución y reintegro."
      sections={[
        {
          title: "Plazo para solicitar una devolución",
          text: "Podés solicitar un cambio o devolución dentro de los 30 días corridos desde la compra. Este plazo comercial no limita los derechos que correspondan según la normativa aplicable.",
        },
        {
          title: "Cómo iniciar una solicitud",
          text: "Antes de habilitar las ventas, se publicará un canal real de atención. Conservá el comprobante y el número de pedido para identificar tu compra. Todavía no se reciben solicitudes porque no hay ventas activas.",
        },
        {
          title: "Estado y presentación del producto",
          text: "Las condiciones de devolución, embalaje y documentación se informarán para cada categoría. No se aplican automáticamente las exclusiones de otra tienda.",
        },
        {
          title: "Retiro, envío y reintegro",
          text: "El responsable confirmará la modalidad, los costos de retiro y los plazos de reintegro antes de abrir las ventas. No prometemos retiros gratuitos, sucursales ni acreditaciones en 24 horas sin respaldo real.",
        },
      ]}
    />
  );
}
