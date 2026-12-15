import { z } from "zod";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

/** Valida os dígitos verificadores de um CPF. */
export function isValidCpf(value: string): boolean {
  const cpf = onlyDigits(value);
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  const digit = (length: number) => {
    let sum = 0;
    for (let i = 0; i < length; i += 1) sum += Number(cpf[i]) * (length + 1 - i);
    const rest = (sum * 10) % 11;
    return rest === 10 ? 0 : rest;
  };
  return digit(9) === Number(cpf[9]) && digit(10) === Number(cpf[10]);
}

export const brazilianStates = [
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO", "MA", "MT", "MS", "MG", "PA",
  "PB", "PR", "PE", "PI", "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
] as const;

export const checkoutSchema = z.object({
  fullName: z.string().trim().min(5, "Informe nome e sobrenome.").max(120),
  email: z.string().trim().email("Informe um e-mail válido.").max(254),
  phone: z
    .string()
    .trim()
    .refine((v) => [10, 11].includes(onlyDigits(v).length), "Informe um telefone com DDD."),
  cpf: z.string().trim().refine(isValidCpf, "Informe um CPF válido."),
  postalCode: z
    .string()
    .trim()
    .refine((v) => onlyDigits(v).length === 8, "Informe um CEP com 8 dígitos."),
  street: z.string().trim().min(2, "Informe a rua.").max(160),
  number: z.string().trim().min(1, "Informe o número.").max(12),
  complement: z.string().trim().max(80),
  district: z.string().trim().min(2, "Informe o bairro.").max(80),
  city: z.string().trim().min(2, "Informe a cidade.").max(80),
  state: z.enum(brazilianStates, { message: "Selecione o estado." }),
  method: z.enum(["pix", "card"], { message: "Escolha a forma de pagamento." }),
});

export type CheckoutForm = z.infer<typeof checkoutSchema>;
export type CheckoutField = keyof CheckoutForm;
