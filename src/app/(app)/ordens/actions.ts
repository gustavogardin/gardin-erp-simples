"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

export async function createServiceOrder(formData: FormData) {
  const supabase = createClient();

  const payload = {
    client_id: String(formData.get("client_id") || ""),
    project_name: String(formData.get("project_name") || ""),
    description: String(formData.get("description") || "") || null,
    deadline: String(formData.get("deadline") || "") || null,
    priority: String(formData.get("priority") || "normal"),
    total_value: Number(formData.get("total_value") || 0),
  };

  if (!payload.client_id || !payload.project_name) {
    redirect(`/ordens/nova?erro=${encodeURIComponent("Cliente e nome do trabalho são obrigatórios.")}`);
  }

  const { data: order, error } = await supabase
    .from("service_orders")
    .insert(payload)
    .select("id")
    .single();

  if (error) {
    redirect(`/ordens/nova?erro=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/ordens");
  revalidatePath("/dashboard");
  redirect(`/ordens/${order!.id}`);
}

export async function updateStatus(formData: FormData) {
  const supabase = createClient();
  const orderId = String(formData.get("order_id"));
  const status = String(formData.get("status"));

  await supabase.from("service_orders").update({ status, updated_at: new Date().toISOString() }).eq("id", orderId);

  revalidatePath("/ordens");
  revalidatePath("/dashboard");
  redirect(`/ordens/${orderId}`);
}

export async function updatePayment(formData: FormData) {
  const supabase = createClient();
  const orderId = String(formData.get("order_id"));
  const totalValue = Number(formData.get("total_value") || 0);
  const paidValue = Number(formData.get("paid_value") || 0);

  let paymentStatus: "nao_pago" | "parcial" | "pago" = "nao_pago";
  if (paidValue >= totalValue && totalValue > 0) paymentStatus = "pago";
  else if (paidValue > 0) paymentStatus = "parcial";

  await supabase
    .from("service_orders")
    .update({
      total_value: totalValue,
      paid_value: paidValue,
      payment_status: paymentStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("id", orderId);

  revalidatePath(`/ordens/${orderId}`);
  revalidatePath("/dashboard");
  redirect(`/ordens/${orderId}`);
}
