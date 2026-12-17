import { ArrowRight, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [pending, setPending] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setResult(null);
    try {
      const { subscribeToNewsletter } = await import("@/services/newsletter");
      const response = await subscribeToNewsletter(email);
      setSuccess(response.ok);
      setResult(response.ok ? "¡Ya estás en la lista! Suscripción registrada." : response.message);
      if (response.ok) setEmail("");
    } catch {
      setSuccess(false);
      setResult("No pudimos registrar la suscripción. Intentá de nuevo.");
    } finally {
      setPending(false);
    }
  }
  return (
    <section className="border-t bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="flex items-center gap-4">
          <Mail className="size-9 shrink-0" strokeWidth={1.3} />
          <div>
            <h2 className="text-xl font-bold">Novedades que valen la pena</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Sumate para recibir novedades y ofertas de la tienda.
            </p>
          </div>
        </div>
        <div>
          <form onSubmit={submit} className="flex gap-2">
            <input
              type="email"
              required
              aria-label="Email para novedades"
              placeholder="Tu email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 min-w-0 flex-1 rounded-lg border bg-background px-4 text-sm"
            />
            <button
              type="submit"
              disabled={pending}
              className="flex h-12 shrink-0 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50 sm:px-6"
            >
              {pending ? "Enviando…" : "Suscribirme"}
              <ArrowRight className="hidden size-4 sm:block" />
            </button>
          </form>
          <p className="mt-2 text-[11px] text-muted-foreground">
            Al suscribirte, aceptás la{" "}
            <Link to="/privacidad" className="underline">
              política de privacidad
            </Link>
            .
          </p>
          {result && (
            <p
              role="status"
              className={`mt-2 text-sm ${success ? "text-buy" : "text-destructive"}`}
            >
              {result}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
