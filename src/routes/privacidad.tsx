import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/utils/seo";
export const Route = createFileRoute("/privacidad")({
  head: () => ({
    meta: pageMeta({
      title: "Privacidad",
      description: "Información sobre el uso y la protección de datos en Tienda online.",
    }),
  }),
  component: PrivacyPage,
});
function PrivacyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-bold">Privacidad y datos personales</h1>
      <p className="mt-4 rounded-lg border border-dashed p-4 text-sm text-muted-foreground">
        Información provisional sobre el funcionamiento actual. El titular debe completar sus datos
        y el canal para ejercer derechos antes de abrir las ventas.
      </p>
      <div className="mt-8 space-y-7 text-sm leading-relaxed text-muted-foreground">
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Carrito y favoritos</h2>
          <p>
            El navegador guarda los identificadores de los productos, sus opciones y cantidades. No
            se guardan datos de tarjeta, DNI ni dirección en el carrito. Si borrás los datos del
            navegador, se eliminan estas preferencias.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Cuenta y acceso</h2>
          <p>
            Podés iniciar sesión con Google o Lovable. El proveedor elegido autentica tu cuenta y
            comparte los datos de perfil necesarios con la tienda. Lovable Cloud gestiona la cuenta
            y la sesión; el navegador conserva la sesión para mantenerte conectado.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Novedades por email</h2>
          <p>
            Si te suscribís, tu email se registra en Lovable Cloud, en una lista sin acceso público.
            El envío de comunicaciones todavía no está activo.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Datos de compra</h2>
          <p>
            El formulario permite revisar nombre, email, teléfono, DNI y dirección de entrega.
            Mientras los pagos estén desactivados, esos datos no se envían para crear pedidos. No
            solicitamos ni almacenamos números de tarjeta.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Estadísticas del sitio</h2>
          <p>
            En el sitio publicado, contamos las visitas, las páginas consultadas, el origen de las
            visitas, país, navegador, sistema operativo y tipo de dispositivo, tiempo de visita,
            velocidad de carga, errores y clics en botones y enlaces. Las estadísticas de Lovable no
            usan cookies, no guardan datos en tu dispositivo, no conservan direcciones IP y no
            identifican a los visitantes.
          </p>
          <p className="mt-3">
            Registramos clics y otras acciones de los visitantes, salvo que el navegador envíe una
            señal de Control Global de Privacidad. Las estadísticas básicas de visitas se cuentan
            para todos: páginas visitadas, tiempo en página, velocidad y errores, sin cookies ni
            identificación personal. Los datos detallados se conservan 90 días y los resúmenes
            diarios durante un año.
          </p>
          <p className="mt-3">
            Lovable recopila estos datos para nosotros. Su{" "}
            <a
              href="https://lovable.dev/privacy"
              target="_blank"
              rel="noreferrer"
              className="underline"
            >
              política de privacidad
            </a>{" "}
            explica cómo los trata.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">
            Cookie necesaria del alojamiento
          </h2>
          <p>
            Nuestro proveedor de alojamiento establece una cookie estrictamente necesaria para que
            todas las páginas que cargás correspondan a la misma versión del sitio. No contiene
            información sobre vos y vence dentro de 7 días.
          </p>
        </section>
        <section>
          <h2 className="mb-2 text-lg font-semibold text-foreground">Responsable y derechos</h2>
          <p>
            Los datos del responsable, su domicilio y el canal para solicitar acceso, rectificación
            o eliminación se publicarán antes de comenzar las ventas. No usamos los datos
            empresariales ni los contactos de otra tienda.
          </p>
        </section>
      </div>
    </article>
  );
}
