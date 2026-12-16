/**
 * Dados da loja. Edite aqui nome, textos institucionais e benefícios.
 * Os textos abaixo são provisórios e devem ser trocados pelos reais.
 */
export const store = {
  name: "Tienda online",
  tagline: "Variedades para el día a día",
  description:
    "Tienda de variedades: hogar, herramientas, electrónica e iluminación, con una compra simple de principio a fin.",
  hero: {
    eyebrow: "Variedades en un solo lugar",
    title: "Todo lo que buscás, con una compra simple",
    text: "Elegí con tranquilidad, compará opciones y comprá en pocos pasos.",
  },
  benefits: [
    {
      icon: "truck",
      title: "Entrega con seguimiento",
      text: "Seguí tu pedido desde el envío hasta la entrega.",
    },
    {
      icon: "shield",
      title: "Garantía de productos",
      text: "Consultá la garantía en la página de cada producto.",
    },
    {
      icon: "refresh",
      title: "30 días para devolver",
      text: "Solicitá un cambio o devolución dentro de los 30 días de la compra.",
    },
    {
      icon: "headset",
      title: "Atención cercana",
      text: "Consultanos antes y después de comprar.",
    },
  ],
  leadership: [
    { initials: "MR", name: "Martín Rodríguez", role: "CEO Argentina" },
    { initials: "LV", name: "Laura Vega", role: "Directora Comercial" },
    { initials: "PP", name: "Pablo Peralta", role: "Director de Operaciones" },
    { initials: "CA", name: "Carla Aguirre", role: "Directora de RR.HH." },
  ],
  returnWindowDays: 30,
  about: {
    title: "Una tienda pensada para comprar mejor",
    paragraphs: [
      "En Tienda online reunimos opciones de hogar, herramientas, electrónica e iluminación para que encuentres lo que necesitás en un solo lugar.",
      "Reunimos productos de distintas categorías con fotos, medidas e información completa para elegir con confianza.",
    ],
  },
} as const;

export type StoreBenefitIcon = (typeof store.benefits)[number]["icon"];
