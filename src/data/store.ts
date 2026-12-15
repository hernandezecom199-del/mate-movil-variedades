/**
 * Dados da loja. Edite aqui nome, textos institucionais e benefícios.
 * Os textos abaixo são provisórios e devem ser trocados pelos reais.
 */
export const store = {
  name: "Tienda online",
  tagline: "Variedades para o dia a dia",
  description:
    "Loja online de variedades: casa, eletrônicos, moda e lazer, com compra simples do início ao fim.",
  hero: {
    eyebrow: "Variedades em um só lugar",
    title: "Tudo o que você procura, com uma compra simples",
    text: "Escolha com calma, compare opções e finalize a compra em poucos passos.",
  },
  benefits: [
    { icon: "truck", title: "Entrega acompanhada", text: "Acompanhe o pedido do envio até a chegada." },
    { icon: "shield", title: "Garantia nos produtos", text: "Cada produto informa a sua garantia na página." },
    { icon: "refresh", title: "Troca sem complicação", text: "Orientação clara caso algo não saia como esperado." },
    { icon: "headset", title: "Atendimento próximo", text: "Tire dúvidas antes e depois da compra." },
  ],
  about: {
    title: "Uma loja pensada para comprar bem",
    paragraphs: [
      "Texto institucional de exemplo. Conte aqui a história da loja, o que ela vende e por que os clientes podem confiar nela.",
      "Reunimos produtos de várias categorias e apresentamos cada um com fotos, medidas e informações completas, para que a escolha seja segura.",
    ],
  },
} as const;

export type StoreBenefitIcon = (typeof store.benefits)[number]["icon"];
