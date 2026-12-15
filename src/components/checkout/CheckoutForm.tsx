import { ArrowLeft, ArrowRight, CreditCard, LockKeyhole, QrCode } from "lucide-react";
import { useState, type FormEvent } from "react";
import { useCart } from "@/hooks/use-cart";
import {
  argentineProvinces,
  checkoutSchema,
  type CheckoutField,
  type CheckoutForm as FormValues,
} from "@/services/checkout";
import { isPaymentConfigured, paymentMethods, startPayment } from "@/services/payment";

const initial = {
  fullName: "",
  email: "",
  phone: "",
  dni: "",
  postalCode: "",
  street: "",
  number: "",
  complement: "",
  district: "",
  city: "",
  state: "",
  method: "transfer",
};
export function CheckoutForm() {
  const { lines, totals } = useCart();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState<Partial<Record<CheckoutField, string>>>({});
  const [review, setReview] = useState<FormValues | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  function field(
    name: CheckoutField,
    label: string,
    options: {
      type?: string;
      autoComplete?: string;
      inputMode?: "numeric" | "tel";
      optional?: boolean;
    } = {},
  ) {
    return (
      <label className="block text-sm font-medium" htmlFor={`checkout-${name}`}>
        {label}
        {options.optional && (
          <span className="ml-1 text-xs font-normal text-muted-foreground">(opcional)</span>
        )}
        <input
          id={`checkout-${name}`}
          type={options.type ?? "text"}
          autoComplete={options.autoComplete}
          inputMode={options.inputMode}
          required={!options.optional}
          aria-label={label}
          value={values[name]}
          onChange={(e) => setValues((current) => ({ ...current, [name]: e.target.value }))}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `error-${name}` : undefined}
          className="mt-2 h-11 w-full min-w-0 rounded-lg border bg-background px-3 font-normal"
        />
        {errors[name] && (
          <span id={`error-${name}`} className="mt-1 block text-xs text-destructive">
            {errors[name]}
          </span>
        )}
      </label>
    );
  }
  function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = checkoutSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<CheckoutField, string>> = {};
      for (const issue of parsed.error.issues) {
        const name = issue.path[0];
        if (typeof name === "string" && name in initial)
          next[name as CheckoutField] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setReview(parsed.data);
    setMessage(null);
  }
  async function pay() {
    if (!review) return;
    setPending(true);
    try {
      const result = await startPayment({
        customer: {
          fullName: review.fullName,
          email: review.email,
          phone: review.phone,
          dni: review.dni,
        },
        address: {
          postalCode: review.postalCode,
          street: review.street,
          number: review.number,
          complement: review.complement,
          district: review.district,
          city: review.city,
          state: review.state,
        },
        method: review.method,
        lines: lines.map(({ key, quantity, selection, unitPriceCents }) => ({
          key,
          quantity,
          selection,
          unitPriceCents,
        })),
        totals,
      });
      if (result.status === "redirect") window.location.assign(result.url);
      else setMessage(result.message);
    } catch {
      setMessage("No pudimos iniciar el pago. No se realizó ningún cobro.");
    } finally {
      setPending(false);
    }
  }
  if (review)
    return (
      <div className="rounded-xl border p-5 sm:p-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Paso 2 · revisión
        </p>
        <h2 className="mt-2 text-xl font-bold">Revisá los datos antes de pagar</h2>
        <div className="mt-6 space-y-5 text-sm">
          <section>
            <h3 className="mb-2 font-semibold">Datos del comprador</h3>
            <p>{review.fullName}</p>
            <p className="break-all text-muted-foreground">
              {review.email} · {review.phone}
            </p>
          </section>
          <section>
            <h3 className="mb-2 font-semibold">Dirección de entrega</h3>
            <p>
              {review.street}, {review.number}
              {review.complement ? ` · ${review.complement}` : ""}
            </p>
            <p className="text-muted-foreground">
              {review.district} · {review.city} / {review.state} · Código postal {review.postalCode}
            </p>
          </section>
          <section>
            <h3 className="mb-2 font-semibold">Medio de pago elegido</h3>
            <p>{review.method === "transfer" ? "Transferencia bancaria" : "Tarjeta de crédito"}</p>
          </section>
        </div>
        <p className="mt-6 rounded-lg bg-surface p-4 text-sm text-muted-foreground">
          {isPaymentConfigured
            ? "Te redirigiremos al proveedor para pagar de forma segura."
            : "Los pagos todavía no están activos. No se confirmará ningún pedido ni se realizará un cobro."}
        </p>
        <button
          onClick={pay}
          disabled={pending}
          className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-buy text-sm font-semibold text-buy-foreground disabled:opacity-50"
        >
          {pending ? "Verificando…" : "Continuar al pago"}
          <ArrowRight className="size-4" />
        </button>
        {message && (
          <p
            role="status"
            className="mt-4 rounded-lg border border-dashed p-4 text-sm text-muted-foreground"
          >
            {message}
          </p>
        )}
        <button
          onClick={() => {
            setReview(null);
            setMessage(null);
          }}
          className="mt-4 flex items-center gap-1 text-sm font-medium"
        >
          <ArrowLeft className="size-4" />
          Editar datos
        </button>
      </div>
    );
  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <section className="rounded-xl border p-5 sm:p-6">
        <h2 className="mb-5 flex items-center gap-3 text-lg font-bold">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            1
          </span>
          Datos del comprador
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            {field("fullName", "Nombre y apellido", { autoComplete: "name" })}
          </div>
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("phone", "Teléfono con código de área", { type: "tel", autoComplete: "tel" })}
          {field("dni", "DNI", { inputMode: "numeric" })}
        </div>
      </section>
      <section className="rounded-xl border p-5 sm:p-6">
        <h2 className="mb-5 flex items-center gap-3 text-lg font-bold">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            2
          </span>
          Dirección de entrega
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {field("postalCode", "Código postal", {
            autoComplete: "postal-code",
            inputMode: "numeric",
          })}
          <div className="sm:col-span-2">
            {field("street", "Calle / Avenida", { autoComplete: "address-line1" })}
          </div>
          {field("number", "Número")}
          {field("complement", "Complemento", { optional: true, autoComplete: "address-line2" })}
          {field("district", "Barrio")}
          {field("city", "Localidad", { autoComplete: "address-level2" })}
          <label htmlFor="checkout-state" className="text-sm font-medium">
            Provincia
            <select
              id="checkout-state"
              value={values.state}
              onChange={(e) => setValues((current) => ({ ...current, state: e.target.value }))}
              aria-label="Provincia"
              className="mt-2 h-11 w-full rounded-lg border bg-background px-3 font-normal"
            >
              <option value="">Elegí</option>
              {argentineProvinces.map((state) => (
                <option key={state} value={state}>
                  {state}
                </option>
              ))}
            </select>
            {errors.state && (
              <span className="mt-1 block text-xs text-destructive">{errors.state}</span>
            )}
          </label>
        </div>
      </section>
      <fieldset className="rounded-xl border p-5 sm:p-6">
        <legend className="sr-only">Medio de pago</legend>
        <h2 className="mb-5 flex items-center gap-3 text-lg font-bold">
          <span className="flex size-7 items-center justify-center rounded-full bg-primary text-xs text-primary-foreground">
            3
          </span>
          Medio de pago
        </h2>
        <div className="space-y-3">
          {paymentMethods.map((method) => (
            <label
              key={method.id}
              className="flex cursor-pointer items-start gap-3 rounded-lg border p-4 has-checked:border-foreground"
            >
              <input
                type="radio"
                name="payment-method"
                value={method.id}
                checked={values.method === method.id}
                onChange={() => setValues((current) => ({ ...current, method: method.id }))}
                className="mt-1"
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 text-sm font-semibold">
                  {method.id === "transfer" ? (
                    <QrCode className="size-4" />
                  ) : (
                    <CreditCard className="size-4" />
                  )}
                  {method.label}
                </span>
                <span className="mt-1 block text-xs text-muted-foreground">
                  {method.description}
                </span>
              </span>
            </label>
          ))}
        </div>
        <p className="mt-4 text-xs text-muted-foreground">
          Disponibilidad y condiciones sujetas a la integración con el proveedor. No ingreses datos
          reales en esta demostración.
        </p>
      </fieldset>
      <button
        type="submit"
        className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary text-sm font-semibold text-primary-foreground"
      >
        Revisar pedido
        <ArrowRight className="size-4" />
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        <LockKeyhole className="size-3.5" />
        Los datos no se envían mientras los pagos estén desactivados.
      </p>
    </form>
  );
}
