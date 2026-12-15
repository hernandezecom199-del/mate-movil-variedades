import { createFileRoute, Link } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Heart, LogOut, UserRound } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/cuenta")({
  head: () => ({
    meta: [
      ...pageMeta({ title: "Mi cuenta", description: "Accedé a tu cuenta en Tienda online." }),
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AccountPage,
});
function GoogleMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}
function AccountPage() {
  const { user, ready } = useAuth();
  const queryClient = useQueryClient();
  const navigate = Route.useNavigate();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function signIn(provider: "google" | "lovable") {
    setBusy(true);
    setError(null);
    try {
      const result = await lovable.auth.signInWithOAuth(provider, {
        redirect_uri: `${window.location.origin}/cuenta`,
      });
      if (result.error) setError("No pudimos iniciar sesión. Intentá de nuevo.");
    } catch {
      setError("No pudimos iniciar sesión. Intentá de nuevo.");
    } finally {
      setBusy(false);
    }
  }
  async function signOut() {
    setBusy(true);
    await queryClient.cancelQueries();
    queryClient.clear();
    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) {
      setError("No pudimos cerrar sesión. Intentá de nuevo.");
      setBusy(false);
      return;
    }
    await navigate({ to: "/cuenta", replace: true });
    setBusy(false);
  }
  return (
    <div className="mx-auto max-w-lg px-4 py-14 sm:px-6">
      <div className="rounded-2xl border p-6 sm:p-8">
        <UserRound className="mb-5 size-9" strokeWidth={1.3} />
        <h1 className="text-2xl font-bold">Mi cuenta</h1>
        {!ready ? (
          <p className="mt-4 text-sm text-muted-foreground">Cargando cuenta…</p>
        ) : user ? (
          <>
            <p className="mt-3 break-all text-sm text-muted-foreground">
              Ingresaste como <strong className="text-foreground">{user.email}</strong>.
            </p>
            <Link
              to="/favoritos"
              className="mt-7 flex items-center gap-2 rounded-lg border p-4 text-sm font-medium"
            >
              <Heart className="size-4" />
              Mis favoritos
            </Link>
            <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
              El historial de pedidos estará disponible al activar los pagos. No se registró ninguna
              compra en esta tienda.
            </p>
            <Button variant="outline" className="mt-6 w-full" disabled={busy} onClick={signOut}>
              <LogOut />
              Cerrar sesión
            </Button>
          </>
        ) : (
          <>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Ingresá con tu cuenta a Tienda online. También podés explorar los productos sin
              iniciar sesión.
            </p>
            <div className="mt-7 space-y-3">
              <Button
                variant="outline"
                className="google-sign-in h-12 w-full gap-2.5 px-3"
                disabled={busy}
                onClick={() => {
                  void signIn("google");
                }}
              >
                <GoogleMark />
                Continuar con Google
              </Button>
              <Button
                variant="outline"
                className="h-12 w-full"
                disabled={busy}
                onClick={() => {
                  void signIn("lovable");
                }}
              >
                <LovableMark className="size-[18px]" />
                Continuar con Lovable
              </Button>
            </div>
            <p className="mt-5 text-xs text-muted-foreground">
              Consultá cómo tratamos tus datos en la{" "}
              <Link to="/privacidad" className="underline">
                página de privacidad
              </Link>
              .
            </p>
          </>
        )}
        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}
