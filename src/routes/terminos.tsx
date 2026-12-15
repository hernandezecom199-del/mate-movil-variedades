import { createFileRoute } from "@tanstack/react-router";
import { PolicyPage } from "@/components/policies/PolicyPage";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/terminos")({
  head: () => ({
    meta: pageMeta({
      title: "Términos y condiciones",
      description: "Condiciones de uso y compra en Tienda online.",
    }),
  }),
  component: TermsPage,
});
function TermsPage() {
  return (
    <PolicyPage
      title="Términos y condiciones"
      intro="Condiciones originales de la tienda, redactadas para su funcionamiento actual."
      sections={[
        {
          title: "Identificación del titular",
          text: "Tienda online es el nombre comercial indicado por el responsable. La razón social, CUIT, domicilio y contacto deben completarse antes de habilitar las ventas. No corresponden a los de la tienda de referencia.",
        },
        {
          title: "Uso del sitio y catálogo",
          text: "Los productos señalados como ejemplos son demostrativos. Sus precios, stock y especificaciones no constituyen una oferta de venta activa. El catálogo definitivo debe contener información real.",
        },
        {
          title: "Precios y moneda",
          text: "Todos los importes se muestran en pesos argentinos (ARS). Los descuentos se calculan a partir del precio original y promocional publicados. Las cuotas solo se muestran cuando están configuradas; impuestos, financiación y costos de envío deberán validarse antes de vender.",
        },
        {
          title: "Confirmación del pedido",
          text: "No se confirma una compra ni se registra un pago aprobado sin la confirmación real del proveedor. En esta etapa, los pagos están desactivados y no se efectúa ningún cobro.",
        },
        {
          title: "Entrega, cambios y garantía",
          text: "Las condiciones específicas se publicarán en las páginas correspondientes. No se ofrecen sucursales, retiros ni plazos de terceros como si fueran propios.",
        },
        {
          title: "Normativa aplicable",
          text: "La versión definitiva debe revisarse para las operaciones en Argentina, respetando los derechos de los consumidores y la protección de datos. No se copia una cláusula de jurisdicción o exclusión de responsabilidad de otra empresa.",
        },
      ]}
    />
  );
}
