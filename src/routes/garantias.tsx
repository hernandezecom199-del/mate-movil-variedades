import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/garantias")({
  head: () => ({
    meta: pageMeta({
      title: "Garantías",
      description: "Cobertura y procedimiento de garantía de productos.",
    }),
  }),
  component: WarrantyPage,
});
function WarrantyPage() {
  return (
    <PolicyPage
      title="Garantías"
      intro="Consultá la cobertura y el procedimiento de garantía de cada producto."
      sections={[
        {
          title: "Plazos y cobertura",
          text: "La duración, el fabricante y la cobertura se publicarán en cada ficha de producto con información real. No asignamos automáticamente los plazos de la tienda de referencia a nuestros productos.",
        },
        {
          title: "Documentación",
          text: "Conservá el comprobante de compra y la información del producto. Estos datos permiten identificar el artículo y evaluar la solicitud.",
        },
        {
          title: "Evaluación y solución",
          text: "El canal de atención y los tiempos de evaluación están pendientes de configuración. La solución se determinará según la garantía aplicable y el caso, sin prometer una reparación, reemplazo o reintegro antes de evaluarlo.",
        },
      ]}
    />
  );
}
