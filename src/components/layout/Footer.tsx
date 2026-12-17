import logo from "@/assets/store-logo-hq.png.asset.json";
import { Link } from "@tanstack/react-router";
import { LockKeyhole, CreditCard } from "lucide-react";
import { store } from "@/data/store";
import { getAllCategories } from "@/services/catalog";

export function Footer() {
  return (
    <footer className="border-t bg-surface pb-24 lg:pb-0">
      <div className="mx-auto grid max-w-7xl gap-9 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Link
            to="/"
            aria-label="Tienda online — inicio"
            className="inline-flex items-center font-display text-2xl font-extrabold tracking-tight"
          >
            <img
              src={logo.url}
              alt=""
              width={72}
              height={54}
              className="h-[54px] w-[72px] object-contain lg:mr-3"
            />
            <span className="hidden lg:inline">
              {store.name}
              <span className="text-buy">.</span>
            </span>
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Variedades para tu día a día.
            <br />
            Una experiencia simple, de principio a fin.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Institucional</h3>
          <nav
            aria-label="Institucional"
            className="flex flex-col gap-3 text-sm text-muted-foreground"
          >
            <Link to="/nosotros" className="hover:text-foreground">
              Sobre la tienda
            </Link>
            <Link to="/privacidad" className="hover:text-foreground">
              Privacidad
            </Link>
            <Link to="/terminos" className="hover:text-foreground">
              Términos y condiciones
            </Link>
            <Link to="/devoluciones" className="hover:text-foreground">
              Cambios y devoluciones
            </Link>
            <Link to="/garantias" className="hover:text-foreground">
              Garantías
            </Link>
            <Link to="/envios" className="hover:text-foreground">
              Envíos
            </Link>
            <Link to="/ayuda" className="hover:text-foreground">
              Centro de ayuda
            </Link>
          </nav>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Encontrá tu producto</h3>
          <nav
            aria-label="Categorias no rodapé"
            className="flex flex-col gap-3 text-sm text-muted-foreground"
          >
            {getAllCategories().map((category) => (
              <Link
                key={category.id}
                to="/categoria/$slug"
                params={{ slug: category.slug }}
                className="hover:text-foreground"
              >
                {category.name}
              </Link>
            ))}
          </nav>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold">Tu compra</h3>
          <nav aria-label="Tu compra" className="flex flex-col gap-3 text-sm text-muted-foreground">
            <Link to="/cuenta" className="hover:text-foreground">
              Mi cuenta
            </Link>
            <Link to="/favoritos" className="hover:text-foreground">
              Mis favoritos
            </Link>
            <Link to="/checkout" className="hover:text-foreground">
              Finalizar compra
            </Link>
          </nav>
          <p className="mt-5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <LockKeyhole className="size-3.5" /> Tus datos se tratan con cuidado
          </p>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-3 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {store.name} · Tienda en preparación. Productos de demostración.</p>
          <p className="flex items-center gap-2">
            <CreditCard className="size-4" /> Precios en pesos argentinos (ARS)
          </p>
        </div>
      </div>
    </footer>
  );
}
