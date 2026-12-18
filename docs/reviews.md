# Importación de opiniones

Las opiniones aceptadas se guardan en `src/data/imported-reviews.json` y se agrupan por el ID real del producto en el catálogo. Se republicaron 49 comentarios de los 12 productos no agotados desde el catálogo público de ar-blackfriday.shop, con autorización confirmada por el dueño el 18/12/2026. Se preservan texto, autor, nota y fecha originales, con enlace a la fuente. No se trasladan sellos de compra verificada ni los conteos globales anunciados por la referencia; la nota y cantidad mostradas se calculan únicamente sobre los comentarios importados.

## CSV compatible

El formato de [review-import.csv](./review-import.csv) acepta separador coma o punto y coma, celdas entre comillas y comentarios con saltos de línea. Los encabezados siguen el vocabulario de BK Reviews cuando coincide; además exige origen para mantener la atribución.

Columnas: `product_id` (o `product_handle` / URL interna `/producto/{slug}`), `rating`, `review_body`, `reviewer_name`, `review_date` (AAAA-MM-DD), `review_title`, `review_origin`, `review_origin_url`, `picture_urls` (hasta cinco enlaces HTTPS o rutas locales `/images/`, separados por `|`), `verified_purchase`, `verification_note`, `reuse_permission` y `permission_note`.

Ejecuta `npm run reviews:import -- ruta/al/archivo.csv`. El importador muestra errores con número de fila y no actualiza el catálogo si hay una fila inválida. Reimportar la misma opinión conserva su ID y evita duplicarla. Para importación JSON, crea una lista de objetos con `productId`, `author`, `rating`, `date`, `comment`, `source: { kind, name, url? }`, `title?`, `photos?`, `verifiedPurchase?`, `verificationNote?`, `reusePermission?` y `permissionNote?`; el mismo validador comprueba las entradas.

Las fuentes externas requieren enlace HTTPS original y `reuse_permission=granted` con una nota que documente la licencia o autorización real. El validador bloquea opiniones externas sin esos campos; no importes comentarios o fotos de terceros por el mero hecho de que sean públicos. Marca `verified_purchase` como verdadero únicamente después de comprobar la compra en el registro interno; `verification_note` debe indicar que la comprobación fue realizada, nunca incluir datos personales o el número de pedido. Las opiniones sin esa comprobación no reciben el sello.

BK Reviews documenta su CSV de panel para productos, nota, texto, autor, fecha, fotos, estado y fijación. Esta tienda usa TanStack y no figura entre las integraciones de tienda documentadas por BK Reviews, por eso su panel no se conecta aquí; este importador local conserva el origen y no publica automáticamente nada fuera del repositorio.
