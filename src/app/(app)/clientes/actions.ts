"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createClientRecord(formData: FormData) {
  const supabase = createClient();

  const payload = {
    name: String(formData.get("name") || ""),
    phone: String(formData.get("phone") || "") || null,
    whatsapp: String(formData.get("whatsapp") || "") || null,
    email: String(formData.get("email") || "") || null,
    address: String(formData.get("address") || "") || null,
    notes: String(formData.get("notes") || "") || null,
  };

  if (!payload.name) {
    redirect(`/clientes/novo?erro=${encodeURIComponent("Nome é obrigatório.")}`);
  }

  const { error } = await supabase.from("clients").insert(payload);

  if (error) {
    redirect(`/clientes/novo?erro=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/clientes");
  redirect("/clientes");
}
