import type { FaqItem, Product, ProductSource, Specification } from "@/types/product";
import { editorialReviewsByProduct } from "@/data/editorial-reviews";

type ProductDetails = {
  specifications?: Specification[];
  boxContents?: string[];
  informationSources?: ProductSource[];
};

const confirmedDetails: Record<string, ProductDetails> = {
  "taladro-dewalt-con-malet-n-166-piezas": {
    specifications: [
      { label: "Voltaje anunciado", value: "20 V" },
      { label: "Piezas anunciadas", value: "166" },
      { label: "Motor anunciado", value: "Brushless" },
    ],
    boxContents: [
      "Taladro DeWalt 20 V Brushless, según el título publicado.",
      "Maletín de herramientas con 166 piezas, según el título publicado.",
      "Modelo exacto del taladro y listado individual del set: confirmar antes de comprar.",
    ],
  },
  "taladro-makita-con-malet-n-166-piezas": {
    specifications: [
      { label: "Voltaje anunciado", value: "20 V" },
      { label: "Piezas anunciadas", value: "166" },
      { label: "Motor anunciado", value: "Brushless" },
    ],
    boxContents: [
      "Taladro identificado en el anuncio como Makita 20 V Brushless.",
      "Maletín con 166 piezas, según el título publicado.",
      "Modelo exacto y listado de piezas: confirmar con la tienda antes de comprar.",
    ],
  },
  "armario-flexhome": {
    specifications: [
      { label: "Niveles", value: "4" },
      { label: "Puertas", value: "Abatibles de vidrio, según el título" },
      { label: "Capacidad anunciada", value: "Hasta 200 kg por estante" },
    ],
    boxContents: [
      "1 armario FlexHome de acero de 4 niveles.",
      "La ficha no publica el listado de herrajes ni herramientas de armado; confirmar antes de comprar.",
    ],
  },
  "sofa-kivenjaja": {
    specifications: [
      { label: "Largo anunciado", value: "200 cm" },
      { label: "Configuración", value: "Sofá cama, formato doble" },
      { label: "Tapizado anunciado", value: "Chenille" },
      { label: "Incluye", value: "2 cojines" },
      { label: "Armado", value: "El anuncio indica que no requiere" },
    ],
    boxContents: [
      "1 sofá cama plegable de 200 cm.",
      "2 cojines, indicados en el título del producto.",
    ],
  },
  "mesa-dobravel-180": {
    specifications: [
      { label: "Unidades en la promoción", value: "2 mesas, según el título" },
      { label: "Largo", value: "180 cm" },
      { label: "Capacidad anunciada", value: "Hasta 120 kg" },
      { label: "Formato", value: "Plegable por la mitad, con asa" },
    ],
    boxContents: [
      "2 mesas plegables FoldEase de 180 cm, según la promoción publicada.",
      "La ficha no detalla accesorios adicionales.",
    ],
  },
  herolaser: {
    specifications: [
      { label: "Tipo de herramienta", value: "Pistola de soldadura automática" },
      { label: "Sistema de calentamiento", value: "Cerámico, según el título" },
      { label: "Punta", value: "De precisión" },
    ],
    boxContents: [
      "1 pistola de soldadura automática HEROLASER con calentamiento cerámico.",
      "Punta de precisión y accesorios, indicados en el título.",
      "Cantidad y tipo individual de los accesorios: confirmar antes de comprar.",
    ],
  },
  mertec: {
    specifications: [
      { label: "Piezas", value: "113" },
      { label: "Material anunciado", value: "Acero cromo vanadio" },
      { label: "Presentación", value: "Estuche" },
    ],
    boxContents: [
      "Juego Mertec de 113 herramientas manuales.",
      "Estuche de almacenamiento.",
      "La ficha no publica el inventario individual de las piezas.",
    ],
  },
  total166: {
    specifications: [
      { label: "Torque máximo", value: "66 Nm" },
      { label: "Piezas del set", value: "166" },
    ],
    boxContents: [
      "Set TOTAL THKTHP41667 de 166 piezas.",
      "Taladro percutor inalámbrico TIDLI206681 de 20 V.",
      "Batería de 2,0 Ah y cargador, según la ficha del fabricante.",
      "Herramientas manuales y accesorios del set; el detalle individual de las 166 piezas puede variar por versión.",
    ],
  },
  "dewalt-dcd": {
    boxContents: [
      "Taladro atornillador DeWalt DCD771C2.",
      "2 baterías de 20 V MAX.",
      "Cargador y bolso de transporte, indicados para el kit DCD771C2.",
    ],
    informationSources: [
      {
        name: "DeWalt · DCD771C2",
        url: "https://www.dewalt.com/en-us/product/dcd771c2/20v-max-compact-drilldriver-kit-2-batteries",
      },
    ],
  },
  "jbl-partybox-110": {
    specifications: [
      { label: "Carga completa", value: "Aproximadamente 3,5 h" },
      { label: "Batería", value: "Ion-litio, 36 Wh" },
      { label: "Respuesta de frecuencia", value: "45 Hz–20 kHz (-6 dB)" },
    ],
    boxContents: [
      "1 parlante JBL PartyBox 110.",
      "Cable de alimentación; el enchufe depende de la región.",
      "Guía de inicio rápido, hoja de seguridad y tarjeta de garantía del fabricante.",
    ],
    informationSources: [
      {
        name: "JBL · especificaciones y contenido de la caja",
        url: "https://www.jbl.com/JBLPARTYBOX110AM.html",
      },
    ],
  },
  koblenz: {
    boxContents: [
      "Hidrolavadora Koblenz HL-270 V.",
      "Pistola de agua, boquilla ajustable y boquilla rotativa.",
      "Botella generadora de espuma y conector rápido.",
      "La marca publica estos accesorios para la versión HL-270 V; confirmá el contenido de la unidad ofrecida antes de comprar.",
    ],
    informationSources: [
      {
        name: "Koblenz · HL-270 V",
        url: "https://koblenz.com/products/hl-270-v-1650-psi-electric-pressure-washer",
      },
    ],
  },
  "3258874": {
    boxContents: [
      "Taladro percutor Bosch GSB 13 RE.",
      "Maletín de transporte, indicado en el catálogo de este producto.",
      "No se anuncia un juego adicional de brocas; verificá los accesorios incluidos en la variante concreta.",
    ],
  },
  "2479885": {
    boxContents: [
      "Sierra circular Bosch PKS 40.",
      "Disco de sierra instalado según la ficha del modelo.",
      "Guía paralela.",
      "La manguera de aspiración y las prensas se venden como accesorios por separado según el manual Bosch.",
    ],
    informationSources: [
      {
        name: "Bosch DIY · PKS 40",
        url: "https://www.bosch-diy.com/es/es/p/pks-40-06033c5000920",
      },
    ],
  },
  "3293769": {
    specifications: [{ label: "Velocidad en vacío", value: "8.500 rpm" }],
    boxContents: [
      "Amoladora Bosch GWS 25-180.",
      "Empuñadura auxiliar, cubierta protectora, brida, tuerca de bloqueo y llave de brida.",
      "La presentación de la variante consultada es en caja de cartón, no maletín rígido.",
    ],
    informationSources: [
      {
        name: "Bosch Professional Argentina · GWS 25-180",
        url: "https://www.bosch-professional.com/ar/es/products/gws-25-180-06018F30H0",
      },
    ],
  },
  "2634112": {
    specifications: [
      { label: "Modelo", value: "SD-GS1041" },
      { label: "Torque máximo", value: "28 Nm" },
      { label: "Velocidad", value: "400–1.400 rpm, 2 niveles" },
      { label: "Mandril", value: "10 mm" },
      { label: "Funciones indicadas", value: "Luz LED y visor de carga" },
    ],
    boxContents: [
      "Taladro atornillador percutor Bauker SD-GS1041 de 12 V.",
      "1 batería de litio.",
      "29 accesorios.",
      "Cargador. La ficha de esta variante no publica el listado individual de accesorios.",
    ],
    informationSources: [
      {
        name: "Sodimac Argentina · Bauker SD-GS1041",
        url: "https://www.sodimac.com.ar/sodimac-ar/product/2634112/taladro-atornillador-de-impacto-inalambrico-2-velocidades-12-v-sd-gs1041/2634112/",
      },
    ],
  },
  "motosierra-nexpow-24v": {
    specifications: [
      { label: "Voltaje", value: "24 V" },
      { label: "Largo de espada", value: "16 cm" },
      { label: "Baterías", value: "2 × 24 V, 1.500 mAh cada una" },
      { label: "Velocidad de cadena", value: "5 m/s" },
      { label: "Peso publicado", value: "0,7 kg" },
    ],
    boxContents: [
      "Motosierra portátil NEXPOW de 24 V y espada de 16 cm.",
      "2 baterías recargables de 24 V y 1.500 mAh.",
      "2 cadenas y estuche de transporte.",
      "La ficha consultada del modelo también muestra cargador; verificá que corresponda a la versión ofrecida.",
    ],
    informationSources: [
      {
        name: "NEXPOW · motosierra 6 pulgadas 24 V",
        url: "https://nexpow.com/products/nexpow-6-mini-chainsaw-24v-battery-powered-cordless-handheld-wood-cutter-with-2-batteries-2-chains-orange",
      },
    ],
  },
  "3356817": {
    boxContents: [
      "Taladro percutor Bosch GSB 185-LI de 18 V.",
      "Amoladora Bosch GWS 180-LI de 18 V.",
      "2 baterías y cargador GAL 18V-40, indicados en la ficha del combo.",
      "Maletín/bolso y accesorios no especificados: confirmar la presentación de esta variante.",
    ],
  },
  "3398250": {
    boxContents: [
      "Amoladora angular Bosch GWS 770 de 770 W para disco de 115 mm.",
      "El título indica accesorios, pero no publica su listado; confirmar la composición exacta del paquete.",
    ],
  },
  "total-500": {
    specifications: [
      { label: "Potencia", value: "500 W" },
      { label: "Mandril", value: '3/8"' },
      { label: "Control", value: "Velocidad variable y reversa" },
    ],
    boxContents: [
      "1 taladro eléctrico TOTAL de 500 W.",
      "El título no detalla brocas ni otros accesorios incluidos.",
    ],
  },
  maxtool: {
    specifications: [
      { label: "Voltaje", value: "20 V" },
      { label: "Mandril", value: '3/8"' },
      { label: "Batería anunciada", value: "1,3 Ah" },
    ],
    boxContents: [
      "1 taladro inalámbrico Maxtool de 20 V.",
      "1 batería de 1,3 Ah y cargador, indicados en el título.",
      "Estuche de transporte, indicado en el título.",
    ],
  },
  "2063727": {
    specifications: [
      { label: "Tipo", value: "Lámpara de mesa" },
      { label: "Color", value: "Blanco" },
      { label: "Cantidad de luces", value: "1" },
      { label: "Portalámparas", value: "E27" },
    ],
    boxContents: [
      "1 lámpara de mesa Quad blanca.",
      "La bombilla se confirma según la variante; el título no indica que esté incluida.",
    ],
  },
  "3287319": {
    specifications: [
      { label: "Tecnología", value: "LED" },
      { label: "Potencia", value: "9 W" },
      { label: "Portalámparas", value: "E27" },
      { label: "Temperatura de color", value: "Luz cálida" },
    ],
    boxContents: ["1 bombilla LED OSRAM/LEDVANCE de 9 W, casquillo E27 y luz cálida."],
  },
  "9121234": {
    specifications: [
      { label: "Tipo", value: "Lámpara colgante de techo" },
      { label: "Cantidad de luces", value: "2" },
      { label: "Detalle de diseño", value: "Madera" },
      { label: "Tecnología", value: "LED, según el título del producto" },
    ],
    boxContents: [
      "1 lámpara colgante Marina de 2 luces.",
      "La ficha no confirma bombillas, accesorios eléctricos ni elementos de montaje incluidos.",
    ],
  },
  "2063778": {
    specifications: [
      { label: "Tipo", value: "Lámpara de mesa" },
      { label: "Color", value: "Negro" },
      { label: "Cantidad de luces", value: "1" },
      { label: "Portalámparas", value: "E27" },
    ],
    boxContents: [
      "1 lámpara de mesa Firenze negra.",
      "El título no confirma que incluya bombilla.",
    ],
  },
  "9130810": {
    specifications: [
      { label: "Tipo", value: "Lámpara de pie" },
      { label: "Tecnología", value: "LED" },
      { label: "Terminación", value: "Satinada" },
    ],
    boxContents: [
      "1 lámpara de pie LED Burkina satinada.",
      "Accesorios y elementos de montaje: confirmar en la variante ofrecida.",
    ],
  },
  "2057336": {
    boxContents: [
      "1 futón Pillow de 3 cuerpos, color almendra.",
      "La ficha consultada no enumera almohadones o accesorios adicionales.",
    ],
  },
  "8993696": {
    boxContents: [
      "1 futón Tunes de 3 cuerpos y 2 plazas, color beige.",
      "La ficha consultada no enumera almohadones o accesorios adicionales.",
    ],
  },
  "9172432": {
    boxContents: [
      "1 mesa de comedor Roberta.",
      "4 sillas Roberta tapizadas en microfibra beige.",
      "Requiere armado, según la ficha consultada.",
    ],
  },
  "9142797": {
    boxContents: [
      "1 mesa de comedor Suva.",
      "4 sillas Suva con estructura de acero y tapizado gris.",
    ],
  },
  "1293540": {
    boxContents: [
      "1 bomba presurizadora Rowa SFL 14.",
      "La ficha consultada no detalla conexiones ni accesorios de instalación incluidos.",
    ],
  },
  "2645335": {
    boxContents: [
      "1 inodoro largo Ferrum Bari.",
      "1 depósito de apoyar de doble descarga.",
      "1 asiento plástico y accesorios indicados para el kit.",
    ],
  },
  "2501066": {
    boxContents: [
      "1 mampara corrediza Sensi D’Acqua para ancho ajustable de 135–150 cm.",
      "La ficha no detalla perfiles, tornillería ni selladores; confirmar el contenido de instalación de la variante.",
    ],
  },
  "2435136": {
    boxContents: [
      "1 sillón individual reclinable Portofino color beige.",
      "La ficha consultada no enumera accesorios adicionales.",
    ],
  },
};

const shippingDetails = [
  "Cobertura, transportista, costo y plazo para este producto todavía no están confirmados.",
  "La tienda informará el costo total antes del pago; no se publica una fecha estimada sin datos logísticos confirmados.",
  "El seguimiento estará disponible cuando el sistema de pedidos y entregas esté conectado.",
];

const warrantyDetails = [
  "El plazo, la cobertura y el responsable de garantía de esta variante aún deben confirmarse.",
  "No se asigna automáticamente la garantía de otro vendedor o de otro país.",
  "La documentación y el procedimiento aplicables se mostrarán en la política de garantías cuando estén confirmados.",
];

function dedupeByLabel(items: Specification[]): Specification[] {
  return [...new Map(items.map((item) => [item.label.toLocaleLowerCase(), item])).values()];
}

function productTypeGuidance(product: Product) {
  if (product.categoryId === "herramientas" || product.categoryId === "jardin") {
    return {
      summary:
        "Revisá la alimentación, las medidas de trabajo y la compatibilidad de los consumibles antes de elegir el producto para tu tarea.",
      points: [
        "Compará el voltaje o la potencia con el tipo de trabajo previsto.",
        "Confirmá medidas y compatibilidad de brocas, discos, cadenas o accesorios.",
        "Revisá la lista de contenido de la caja antes de finalizar la compra.",
      ],
      uses: [
        "Elegí los accesorios adecuados para el material y la tarea.",
        "Consultá el manual del modelo y usá el equipo de protección indicado por el fabricante.",
      ],
    };
  }
  if (product.categoryId === "iluminacion") {
    return {
      summary:
        "La ficha organiza tipo de luminaria, formato y características de luz para ayudarte a comparar el uso y la instalación previstos.",
      points: [
        "Verificá el tipo de montaje y el espacio disponible antes de instalar.",
        "En productos con portalámparas, comprobá que la lámpara sea compatible.",
        "La inclusión de bombillas y elementos de montaje se indica solo cuando está confirmada.",
      ],
      uses: [
        "Compará las dimensiones y el tipo de iluminación con el ambiente donde la vas a colocar.",
        "Para instalación eléctrica, seguí las indicaciones del fabricante y recurrí a un instalador calificado.",
      ],
    };
  }
  if (product.categoryId === "bano") {
    return {
      summary:
        "Antes de elegir, compará medidas, conexiones y compatibilidad con la instalación existente.",
      points: [
        "Contrastá las dimensiones publicadas con el espacio disponible.",
        "Verificá conexiones y requisitos de montaje antes de iniciar la instalación.",
        "Los accesorios no enumerados en el contenido del paquete deben confirmarse antes de comprar.",
      ],
      uses: [
        "Confirmá medidas y puntos de conexión con la instalación del ambiente.",
        "Para montaje o conexión, consultá las instrucciones del fabricante y un profesional cuando corresponda.",
      ],
    };
  }
  if (product.categoryId === "casa") {
    return {
      summary:
        "Una ficha pensada para comparar dimensiones, materiales y armado, y comprobar que el producto encaje en tu espacio.",
      points: [
        "Medí el espacio disponible y los accesos por los que deberá pasar el producto.",
        "Revisá materiales, dimensiones y capacidad únicamente según los datos publicados.",
        "El armado y los elementos incluidos se especifican cuando la ficha los confirma.",
      ],
      uses: [
        "Compará el formato y las medidas con el espacio donde vas a usarlo.",
        "Revisá los requisitos de armado y cuidado antes de instalar o poner en uso el producto.",
      ],
    };
  }
  return {
    summary:
      "Consultá las características y condiciones disponibles para comparar este producto antes de comprar.",
    points: [
      "Revisá las especificaciones publicadas para elegir la variante adecuada.",
      "Confirmá el contenido exacto del paquete cuando incluya accesorios.",
      "Las condiciones de entrega y garantía se muestran de forma transparente en esta ficha.",
    ],
    uses: ["Consultá las indicaciones del fabricante antes del primer uso."],
  };
}

function buildFaq(product: Product, boxContents: string[], specs: Specification[]): FaqItem[] {
  const specSummary = specs
    .slice(0, 5)
    .map(({ label, value }) => `${label}: ${value}`)
    .join(" · ");
  return [
    {
      question: "¿Qué incluye el paquete?",
      answer: boxContents.join(" "),
    },
    {
      question: "¿Qué debo revisar antes de elegirlo?",
      answer:
        specSummary ||
        `Revisá las medidas, compatibilidad y características de ${product.name} en la ficha.`,
    },
    {
      question: "¿Cuánto cuesta y cuánto tarda el envío?",
      answer:
        "La cobertura, el costo y el plazo de entrega para este producto todavía están pendientes de confirmación. La tienda informará el costo total antes del pago.",
    },
    {
      question: "¿Qué garantía tiene?",
      answer:
        "El plazo y las condiciones de garantía de esta variante aún no están confirmados. No se atribuye automáticamente una cobertura de otro vendedor o país.",
    },
  ];
}

export function enrichProductContent(product: Product): Product {
  const details = confirmedDetails[product.id] ?? {};
  const specifications = dedupeByLabel([
    ...product.specifications,
    ...(details.specifications ?? []),
  ]);
  const boxContents = product.boxContents.length
    ? product.boxContents
    : (details.boxContents ?? [
        `1 unidad: ${product.name}.`,
        "La ficha disponible no confirma accesorios adicionales para esta variante.",
      ]);
  const guidance = productTypeGuidance(product);
  const benefits = product.benefits.length ? product.benefits : guidance.points;
  const usage = product.usage.length ? product.usage : guidance.uses;
  const existingSources = product.informationSources ?? [];
  const informationSources = [...existingSources, ...(details.informationSources ?? [])].filter(
    (source, index, sources) => sources.findIndex((item) => item.url === source.url) === index,
  );
  const catalogDisclosure =
    "Producto del catálogo de referencia. Precio y disponibilidad pendientes de confirmación por la tienda.";
  const originalDescription = product.description.filter(
    (paragraph) => paragraph.trim() && paragraph.trim() !== catalogDisclosure,
  );
  const highlightedSpecs = specifications
    .filter((item) => item.label.toLocaleLowerCase() !== "marca")
    .slice(0, 2)
    .map(({ label, value }) => `${label}: ${value}`)
    .join(" · ");
  const generatedSummary = `${guidance.summary}${highlightedSpecs ? ` Datos destacados: ${highlightedSpecs}.` : ""}`;
  const originalIntro = originalDescription[0];
  const description = [
    !originalIntro || originalIntro === product.name || originalIntro === product.shortDescription
      ? `${product.name}. ${generatedSummary}`
      : originalIntro,
    `Datos técnicos publicados: ${
      specifications
        .slice(0, 5)
        .map(({ label, value }) => `${label}: ${value}`)
        .join(" · ") || "consultá las características disponibles en esta ficha"
    }. El contenido informado para la caja se detalla en la pestaña correspondiente.`,
    ...(originalDescription.length > 1 ? originalDescription.slice(1) : []),
  ];

  const shortDescription =
    product.shortDescription !== product.name
      ? product.shortDescription
      : originalIntro && originalIntro !== product.name
        ? originalIntro
        : generatedSummary;

  return {
    ...product,
    shortDescription,
    description,
    specifications,
    boxContents,
    benefits,
    usage,
    shipping: shippingDetails,
    warranty: warrantyDetails,
    faq: product.faq.length ? product.faq : buildFaq(product, boxContents, specifications),
    editorialReviews: editorialReviewsByProduct[product.id] ?? [],
    ...(informationSources.length > 0 ? { informationSources } : {}),
  };
}
