# Dados da loja

Tudo o que a loja mostra vem destes três arquivos:

- `store.ts`: nome da loja, textos do banner, benefícios e texto institucional.
- `categories.ts`: categorias do menu.
- `products.ts`: catálogo de produtos.

## Cadastrar ou editar um produto

Copie um item de `products.ts` e ajuste os campos (descritos em `src/types/product.ts`).

- **Preços** são inteiros em centavos: ARS 249,90 = `24990`.
- **Desconto** nunca é digitado: a loja calcula a partir de `originalPriceCents` e `promoPriceCents`.
  Sem `promoPriceCents`, o produto aparece sem promoção.
- **Parcelamento** só aparece quando `installments` está preenchido.
- **Estoque**: `stock: 0` deixa o produto indisponível; `stock: null` não limita a quantidade.
- **Variantes**: cada opção com `available: false` não pode ser escolhida nem comprada.
- **Avaliações**: cadastre só avaliações reais em `reviews`. Com a lista vazia, a loja não mostra estrelas.
- **Relacionados**: liste os `id` de outros produtos em `relatedIds`.
- **Exemplo**: `isExample: true` mostra o selo "Exemplo". Use `false` nos produtos reais.

## Trocar as fotos

Cada foto é `{ src, alt }`. Sem `src`, a loja mostra um espaço reservado.

1. Envie a foto para Lovable Assets e salve o ponteiro `.asset.json` em `src/assets/`.
2. Importe o ponteiro e use sua propriedade `.url` em `{ src, alt }`.

O catálogo atual contém 33 produtos encontrados na referência ar-blackfriday.shop. Os preços são os publicados lá, em ARS; continuam demonstrativos até confirmação do dono. Fotos indisponíveis na origem ficam como espaços reservados. Não foram copiadas avaliações nem quantidades de estoque.
