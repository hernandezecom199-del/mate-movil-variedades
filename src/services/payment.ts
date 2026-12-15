import type { CartLine, CartTotals } from "@/types/cart";

/**
 * PONTO DE INTEGRAÇÃO DE PAGAMENTO
 *
 * Nenhum provedor está conectado. `startPayment` é o único lugar que o checkout
 * chama para cobrar; ao integrar um provedor com Pix e cartão, implemente-o aqui:
 *   1. criar a cobrança no servidor (nunca no navegador) com os itens do pedido;
 *   2. devolver { status: "redirect", url } para a página de pagamento do provedor.
 *
 * Um pedido só pode ser marcado como pago quando o provedor confirmar, pelo aviso
 * que ele envia ao servidor. A loja nunca mostra "pagamento aprovado" por conta própria.
 */

export type PaymentMethod = "pix" | "card";

export const paymentMethods: { id: PaymentMethod; label: string; description: string }[] = [
  { id: "pix", label: "Pix", description: "Pagamento à vista com QR Code ou código copia e cola." },
  { id: "card", label: "Cartão de crédito", description: "Parcelamento conforme as condições de cada produto." },
];

export interface CheckoutCustomer {
  fullName: string;
  email: string;
  phone: string;
  cpf: string;
}

export interface CheckoutAddress {
  postalCode: string;
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
  state: string;
}

export interface PaymentRequest {
  customer: CheckoutCustomer;
  address: CheckoutAddress;
  method: PaymentMethod;
  lines: Pick<CartLine, "key" | "quantity" | "selection" | "unitPriceCents">[];
  totals: CartTotals;
}

export type PaymentStartResult =
  | { status: "redirect"; url: string }
  | { status: "unavailable"; message: string };

export const isPaymentConfigured = false;

export async function startPayment(_request: PaymentRequest): Promise<PaymentStartResult> {
  return {
    status: "unavailable",
    message:
      "O pagamento online ainda não está ativado nesta loja. Nenhuma cobrança foi feita e o pedido não foi registrado.",
  };
}
