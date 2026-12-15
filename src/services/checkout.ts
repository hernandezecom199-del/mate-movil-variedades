import { z } from "zod";
const onlyDigits = (value: string) => value.replace(/\D/g, "");
/** Argentina accepts the four-digit postal code and the eight-character CPA. */
export function isValidArgentinePostalCode(value: string): boolean {
  return /^(\d{4}|[A-Z]\d{4}[A-Z]{3})$/.test(value.trim().toUpperCase());
}
export function isValidDni(value: string): boolean {
  return /^\d{7,8}$/.test(onlyDigits(value)) && !/^(\d)\1+$/.test(onlyDigits(value));
}
export const argentineProvinces = [
  "Ciudad Autónoma de Buenos Aires",
  "Buenos Aires",
  "Catamarca",
  "Chaco",
  "Chubut",
  "Córdoba",
  "Corrientes",
  "Entre Ríos",
  "Formosa",
  "Jujuy",
  "La Pampa",
  "La Rioja",
  "Mendoza",
  "Misiones",
  "Neuquén",
  "Río Negro",
  "Salta",
  "San Juan",
  "San Luis",
  "Santa Cruz",
  "Santa Fe",
  "Santiago del Estero",
  "Tierra del Fuego",
  "Tucumán",
] as const;
export const checkoutSchema = z.object({
  fullName: z.string().trim().min(5, "Ingresá nombre y apellido.").max(120),
  email: z.string().trim().email("Ingresá un email válido.").max(254),
  phone: z
    .string()
    .trim()
    .refine(
      (v) => onlyDigits(v).length >= 10 && onlyDigits(v).length <= 13,
      "Ingresá un teléfono con código de área.",
    ),
  dni: z.string().trim().refine(isValidDni, "Ingresá un DNI válido de 7 u 8 dígitos."),
  postalCode: z
    .string()
    .trim()
    .refine(isValidArgentinePostalCode, "Ingresá un código postal de 4 dígitos o un CPA válido."),
  street: z.string().trim().min(2, "Ingresá la calle.").max(160),
  number: z.string().trim().min(1, "Ingresá el número.").max(12),
  complement: z.string().trim().max(80),
  district: z.string().trim().min(2, "Ingresá el barrio.").max(80),
  city: z.string().trim().min(2, "Ingresá la localidad.").max(80),
  state: z.enum(argentineProvinces, { message: "Elegí la provincia." }),
  method: z.enum(["transfer", "card"], { message: "Elegí el medio de pago." }),
});
export type CheckoutForm = z.infer<typeof checkoutSchema>;
export type CheckoutField = keyof CheckoutForm;
