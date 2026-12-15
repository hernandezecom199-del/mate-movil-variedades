import { z } from "zod";

import { supabase } from "@/integrations/supabase/client";

const emailSchema = z.string().trim().toLowerCase().email().max(254);

export type NewsletterResult = { ok: true } | { ok: false; message: string };

/** Guarda o e-mail na lista de inscritos da loja. */
export async function subscribeToNewsletter(rawEmail: string): Promise<NewsletterResult> {
  const parsed = emailSchema.safeParse(rawEmail);
  if (!parsed.success) return { ok: false, message: "Informe um e-mail válido." };

  const { error } = await supabase.from("newsletter_subscribers").insert({ email: parsed.data });
  // 23505 = e-mail já inscrito: para o visitante, o resultado é o mesmo.
  if (error && error.code !== "23505") {
    return { ok: false, message: "Não foi possível concluir a inscrição. Tente novamente." };
  }
  return { ok: true };
}
