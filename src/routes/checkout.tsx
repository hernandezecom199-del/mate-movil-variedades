import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { OrderSummary } from "@/components/cart/OrderSummary";
import { useCart } from "@/hooks/use-cart";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      ...pageMeta({
        title: "Finalizar compra",
        description: "Revisá tus productos y prepará tu compra.",
      }),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CheckoutPage,
});
function CheckoutPage() {
  const { lines, ready, openCart } = useCart();
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <Link
        to="/catalogo"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-muted-foreground"
      >
        <ArrowLeft className="size-4" />
        Seguir comprando
      </Link>
      <h1 className="text-3xl font-bold">Finalizar compra</h1>
      {!ready ? (
        <p className="py-12">Cargando carrito…</p>
      ) : !lines.length ? (
        <div className="py-16 text-center">
          <ShoppingBag className="mx-auto size-12 text-muted-foreground" strokeWidth={1} />
          <h2 className="mt-5 text-xl font-semibold">Tu carrito está vacío</h2>
          <Link
            to="/catalogo"
            className="mt-5 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
          >
            Explorar productos
          </Link>
        </div>
      ) : (
        <>
          <p className="mt-4 rounded-lg border border-dashed bg-surface p-4 text-sm text-muted-foreground">
            Loja em preparação. Produtos e preços são exemplos. O pagamento não está ativado;
            nenhuma cobrança será feita.
          </p>
          <div className="mt-8 grid items-start gap-7 lg:grid-cols-[minmax(0,1fr)_380px]">
            <CheckoutForm />
            <div className="lg:sticky lg:top-44">
              <OrderSummary />
              <button
                onClick={openCart}
                className="mt-4 w-full text-sm font-medium underline underline-offset-4"
              >
                Editar carrito
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
