import { describe, expect, it } from "vitest";
import { products } from "@/data/products";
import {
  cartItemKey,
  computeTotals,
  defaultSelection,
  describeSelection,
  GIFT_WRAP_OPTION_ID,
  GIFT_WRAP_SELECTION_KEY,
  validateSelection,
} from "@/utils/cart";
import {
  currentPriceCents,
  discountPercent,
  hasPromotion,
  installmentValueCents,
  formatPrice,
} from "@/utils/price";
import { averageRating } from "@/utils/reviews";
import { checkoutSchema, isValidDni, isValidArgentinePostalCode } from "@/services/checkout";
import { isPaymentConfigured, startPayment } from "@/services/payment";
import { searchProducts } from "@/services/catalog";

const table = {
  id: "table-test",
  stock: 25,
  variantGroups: [
    {
      id: "cor",
      name: "Color",
      options: [
        { id: "branca", label: "Blanca", available: true },
        { id: "preta", label: "Negra", available: true },
        { id: "cinza", label: "Gris", available: false },
      ],
    },
  ],
};
describe("Regras de preços", () => {
  it("calcula o desconto pelos preços cadastrados", () => {
    expect(discountPercent(39990, 24990)).toBe(38);
  });
  it("não inventa desconto quando não há promoção", () => {
    expect(hasPromotion({ originalPriceCents: 12990 })).toBe(false);
    expect(discountPercent(12990, 12990)).toBe(0);
  });
  it("ignora preço promocional maior ou igual ao preço original", () => {
    expect(currentPriceCents({ originalPriceCents: 10000, promoPriceCents: 12000 })).toBe(10000);
    expect(hasPromotion({ originalPriceCents: 10000, promoPriceCents: 10000 })).toBe(false);
  });
  it("calcula parcelas sem perder centavos", () => {
    expect(installmentValueCents(24990, 10)).toBe(2499);
    expect(installmentValueCents(10000, 3)).toBe(3334);
  });
});
describe("Regras do carrinho e variantes", () => {
  it("aceita uma variante válida disponível", () => {
    expect(validateSelection(table, { cor: "branca" }, 1)).toEqual({ ok: true });
  });
  it("não permite uma variante inexistente", () => {
    expect(validateSelection(table, { cor: "inexistente" }, 1).ok).toBe(false);
  });
  it("não permite uma variante indisponível", () => {
    expect(validateSelection(table, { cor: "cinza" }, 1).ok).toBe(false);
  });
  it("exige que todas as variantes sejam escolhidas", () => {
    expect(validateSelection(table, {}, 1).ok).toBe(false);
  });
  it("não aceita grupo de variante inválido", () => {
    expect(validateSelection(table, { cor: "branca", falso: "sim" }, 1).ok).toBe(false);
  });
  it("não deixa ultrapassar o estoque", () => {
    expect(validateSelection(table, { cor: "branca" }, 26).ok).toBe(false);
  });
  it("não vende um produto sem estoque", () => {
    expect(validateSelection({ variantGroups: [], stock: 0 }, {}, 1).ok).toBe(false);
  });
  it("aceita apenas quantidade inteira positiva", () => {
    for (const q of [0, -1, 1.5])
      expect(validateSelection(table, { cor: "branca" }, q).ok).toBe(false);
  });
  it("escolhe automaticamente a primeira opção disponível", () => {
    expect(defaultSelection(table)).toEqual({ cor: "branca" });
  });
  it("distingue as variantes do mesmo produto", () => {
    expect(cartItemKey(table.id, { cor: "branca" })).not.toBe(
      cartItemKey(table.id, { cor: "preta" }),
    );
  });
  it("guarda a opção de embalagem para presente sem alterar o preço", () => {
    const giftSelection = { cor: "branca", [GIFT_WRAP_SELECTION_KEY]: GIFT_WRAP_OPTION_ID };
    expect(validateSelection(table, giftSelection, 1)).toEqual({ ok: true });
    expect(describeSelection(table, giftSelection)).toBe("Color: Blanca · Embalaje para regalo");
    expect(cartItemKey(table.id, giftSelection)).not.toBe(cartItemKey(table.id, { cor: "branca" }));
    expect(
      computeTotals([{ unitOriginalCents: 10000, unitPriceCents: 10000, quantity: 1 }]).totalCents,
    ).toBe(10000);
  });
  it("atualiza subtotal e descontos de acordo com as quantidades", () => {
    expect(
      computeTotals([
        { unitOriginalCents: 39990, unitPriceCents: 24990, quantity: 2 },
        { unitOriginalCents: 12990, unitPriceCents: 12990, quantity: 1 },
      ]),
    ).toEqual({
      itemCount: 3,
      originalSubtotalCents: 92970,
      discountCents: 30000,
      totalCents: 62970,
    });
  });
});
describe("Conteúdo verdadeiro", () => {
  it("não apresenta média sem avaliações", () => {
    expect(averageRating([])).toBeNull();
  });
  it("identifica todos os produtos iniciais como exemplos e não inventa avaliações", () => {
    expect(products.every((p) => p.isExample && p.reviews.length === 0)).toBe(true);
  });
  it("no permite agregar productos de ejemplo al carrito", () => {
    const example = products.find((product) => product.isExample);
    expect(example).toBeDefined();
    if (example) expect(validateSelection(example, {}, 1)).toMatchObject({ ok: false });
  });
  it("busca desconsiderando acentos", () => {
    expect(searchProducts("lampara").map((p) => p.id)).toContain("2063727");
  });
});
describe("Checkout e pagamento", () => {
  it("aceita um DNI de 7 ou 8 dígitos e rejeita um número inválido", () => {
    expect(isValidDni("30.123.456")).toBe(true);
    expect(isValidDni("1234567")).toBe(true);
    expect(isValidDni("11111111")).toBe(false);
    expect(isValidDni("123")).toBe(false);
  });
  it("aceita código postal argentino e CPA, não um CEP brasileiro", () => {
    expect(isValidArgentinePostalCode("1000")).toBe(true);
    expect(isValidArgentinePostalCode("C1000AAA")).toBe(true);
    expect(isValidArgentinePostalCode("01001-000")).toBe(false);
  });
  it("mostra os preços em pesos argentinos, nunca em reais", () => {
    expect(formatPrice(24990)).toMatch(/\$\s*249,90/);
    expect(formatPrice(24990)).not.toContain("R$");
  });

  it("exige endereço e dados válidos antes da revisão", () => {
    expect(checkoutSchema.safeParse({}).success).toBe(false);
  });
  it("não simula pagamento nem aprovação sem provedor", async () => {
    expect(isPaymentConfigured).toBe(false);
    const result = await startPayment({
      customer: {
        fullName: "Teste",
        email: "teste@example.com",
        phone: "11999999999",
        dni: "30123456",
      },
      address: {
        postalCode: "1000",
        street: "Rua",
        number: "1",
        complement: "",
        district: "Centro",
        city: "Buenos Aires",
        state: "Ciudad Autónoma de Buenos Aires",
      },
      method: "transfer",
      lines: [],
      totals: computeTotals([]),
    });
    expect(result.status).toBe("unavailable");
  });
});
