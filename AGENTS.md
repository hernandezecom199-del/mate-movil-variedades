<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Store architecture
- Keep the TanStack file router and shared Header/Footer/providers in __root; this preserves SSR and real page navigation.
- Read the editable example catalog through src/services/catalog.ts; domain types live in src/types and price/variant rules in src/utils so a real provider can replace sample data without rewriting screens.
- Store prices as integer minor units and format through src/utils/price.ts; never trust prices saved in the browser.
- Cart storage contains only product IDs, selected option IDs and quantities; revalidate against the current catalog to reject stale variants and stock.
- Keep the cart and favorites providers shared across routes and hydrate storage only in effects to prevent SSR mismatches.
- Payment initiation is isolated in src/services/payment.ts; disabled providers must return unavailable and never create a paid order.
- Keep customer/DNI/address data in checkout component memory until a real provider is connected; never persist sensitive checkout data locally.
- Newsletter subscriptions use the generated Cloud client with insert-only visitor access; visitors must never read the subscriber list.
- Use a single root auth subscription and the generated social-auth helper; providers are configured in Lovable Cloud, not manually mocked.
- Semantic color tokens live in src/styles.css; uploaded media uses CDN pointers, except the real favicon in public.
- Mobile product pages have a fixed purchase control and footer clearance; dialogs must fit the viewport and preserve keyboard focus.
- Policy pages describe actual app behavior and leave unconfirmed commercial promises pending; do not inherit another merchant's identity, contacts or logistics.

- Keep reference catalog photos in CDN asset pointers and retain example labels until the owner confirms commercial data; never infer stock counts or import third-party reviews.
- The mobile header centers the uploaded brand mark without a visible store name; keep brand color accents in semantic tokens so the neutral storefront stays consistent.
