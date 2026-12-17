import logo from "@/assets/store-logo-hq.png.asset.json";
import { Link, useNavigate } from "@tanstack/react-router";
import { ChevronDown, Heart, Menu, Search, ShoppingCart, Truck, UserRound } from "lucide-react";
import { useState, type FormEvent } from "react";

import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { store } from "@/data/store";
import { useCart } from "@/hooks/use-cart";
import { useFavorites } from "@/hooks/use-favorites";
import { getAllCategories } from "@/services/catalog";

/** Cabeçalho compartilhado: marca, pesquisa, categorias, conta, favoritos e carrinho. */
export function Header() {
  const navigate = useNavigate();
  const { totals, openCart, ready } = useCart();
  const { ids } = useFavorites();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const categories = getAllCategories();

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void navigate({ to: "/buscar", search: { q: query.trim() } });
  };

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only z-[100] rounded-md bg-primary p-3 text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Ir al contenido
      </a>
      <div className="bg-primary text-primary-foreground">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-[11px] sm:px-6 sm:text-xs">
          <p className="flex items-center gap-2">
            <Truck className="size-3.5" aria-hidden /> Variedades para cada momento de tu día
          </p>
          <Link to="/ayuda" className="hidden hover:underline sm:block">
            Centro de ayuda
          </Link>
        </div>
      </div>
      <header className="sticky top-0 z-30 border-b border-t-[3px] border-t-brand-yellow bg-background/95 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-2 px-4 py-2 sm:px-6 lg:flex lg:gap-10 lg:py-5">
          <button
            type="button"
            aria-label="Abrir menú"
            onClick={() => setMenuOpen(true)}
            className="flex size-10 items-center justify-center justify-self-start lg:hidden"
          >
            <Menu className="size-6" />
          </button>
          <Link
            to="/"
            aria-label="Tienda online — inicio"
            className="flex min-w-0 shrink-0 items-center justify-self-center font-display text-base font-extrabold tracking-tight sm:text-2xl lg:text-[28px]"
          >
            <img
              src={logo.url}
              alt=""
              width={72}
              height={54}
              className="h-[54px] w-[72px] object-contain lg:mr-3 lg:h-12 lg:w-16"
            />
            <span className="hidden lg:inline">
              {store.name}
              <span className="text-buy">.</span>
            </span>
          </Link>
          <form
            onSubmit={submitSearch}
            role="search"
            className="order-last col-span-3 flex h-11 w-full min-w-0 items-center rounded-lg border bg-surface lg:order-none lg:flex-1"
          >
            <input
              aria-label="Buscar productos"
              placeholder="¿Qué estás buscando?"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="min-w-0 flex-1 bg-transparent px-4 text-sm outline-hidden"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="flex h-full w-12 shrink-0 items-center justify-center rounded-r-lg text-muted-foreground transition-colors hover:text-foreground"
            >
              <Search className="size-5" />
            </button>
          </form>
          <div className="flex shrink-0 items-center justify-self-end gap-1 sm:gap-4">
            <Link to="/cuenta" className="hidden items-center gap-2 text-sm lg:flex">
              <UserRound className="size-5" strokeWidth={1.6} />
              <span>Mi cuenta</span>
            </Link>
            <Link
              to="/favoritos"
              aria-label={`Favoritos (${ids.length})`}
              className="relative flex size-10 items-center justify-center"
            >
              <Heart className="size-5" strokeWidth={1.6} />
              {ids.length > 0 && (
                <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                  {ids.length}
                </span>
              )}
            </Link>
            <button
              type="button"
              onClick={openCart}
              aria-label={`Abrir carrito (${totals.itemCount})`}
              data-testid={ready ? "cart-ready" : "cart-loading"}
              className="relative flex size-10 items-center justify-center"
            >
              <ShoppingCart className="size-5" strokeWidth={1.6} />
              <span className="absolute right-0 top-0 flex size-4 items-center justify-center rounded-full bg-buy text-[10px] font-semibold text-buy-foreground">
                {totals.itemCount}
              </span>
            </button>
          </div>
        </div>
        <nav aria-label="Categorias" className="hidden border-t lg:block">
          <div className="mx-auto flex h-12 max-w-7xl items-center gap-9 px-6 text-[13px] font-medium">
            <Link to="/catalogo" className="mr-1 flex items-center gap-2">
              <Menu className="size-4" /> Todas las categorías <ChevronDown className="size-3.5" />
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                to="/categoria/$slug"
                params={{ slug: category.slug }}
                className="transition-colors hover:text-buy"
              >
                {category.name}
              </Link>
            ))}
            <Link to="/ofertas" className="ml-auto font-semibold text-sale">
              Ofertas
            </Link>
          </div>
        </nav>
      </header>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetContent side="left" className="w-[min(85vw,360px)]">
          <SheetTitle>{store.name}</SheetTitle>
          <SheetDescription>Encontrá tu próximo producto</SheetDescription>
          <nav aria-label="Menú móvil" className="mt-6 flex flex-col gap-1">
            <Link
              to="/catalogo"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 font-medium"
            >
              Todos los productos
            </Link>
            {categories.map((category) => (
              <Link
                key={category.id}
                to="/categoria/$slug"
                params={{ slug: category.slug }}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-3 text-sm hover:bg-accent"
              >
                {category.name}
              </Link>
            ))}
            <Link
              to="/ofertas"
              onClick={() => setMenuOpen(false)}
              className="rounded-lg px-3 py-3 font-semibold text-sale"
            >
              Ofertas
            </Link>
            <hr className="my-3" />
            <Link
              to="/cuenta"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 px-3 py-3 text-sm"
            >
              <UserRound className="size-4" />
              Mi cuenta
            </Link>
            <Link to="/ayuda" onClick={() => setMenuOpen(false)} className="px-3 py-3 text-sm">
              Centro de ayuda
            </Link>
          </nav>
        </SheetContent>
      </Sheet>
    </>
  );
}
