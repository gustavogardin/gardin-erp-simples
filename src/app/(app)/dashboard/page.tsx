import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";

function Kpi({ label, value, accent }: { label: string; value: string | number; accent?: boolean }) {
  return (
    <div className="bg-gardin-panel border border-gardin-border rounded-xl p-4">
      <p className="text-xs text-gardin-muted mb-1">{label}</p>
      <p className={`text-2xl font-bold ${accent ? "text-gardin-gold" : "text-gardin-white"}`}>{value}</p>
    </div>
  );
}

export default async function DashboardPage() {
  const supabase = createClient();

  const { data: orders } = await supabase
    .from("service_orders")
    .select("id, os_number, project_name, status, priority, payment_status, created_at, clients(name)")
    .order("created_at", { ascending: false })
    .limit(8);

  const { count: abertos } = await supabase
    .from("service_orders")
    .select("id", { count: "exact", head: true })
    .eq("status", "aberto");

  const { count: emAndamento } = await supabase
    .from("service_orders")
    .select("id", { count: "exact", head: true })
    .eq("status", "em_andamento");

  const { count: concluidos } = await supabase
    .from("service_orders")
    .select("id", { count: "exact", head: true })
    .eq("status", "concluido");

  const { data: financeiro } = await supabase.from("service_orders").select("total_value, paid_value, payment_status");

  const totalReceber = (financeiro ?? [])
    .filter((f) => f.payment_status !== "pago")
    .reduce((sum, f) => sum + (Number(f.total_value) - Number(f.paid_value)), 0);

  const totalRecebido = (financeiro ?? []).reduce((sum, f) => sum + Number(f.paid_value), 0);

  const currency = (n: number) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gardin-white">Dashboard</h1>
          <p className="text-sm text-gardin-muted">Visão geral</p>
        </div>
        <Link
          href="/ordens/nova"
          className="bg-gardin-gold hover:bg-gardin-goldLight text-black font-semibold text-sm px-4 py-2 rounded-lg transition"
        >
          + Nova OS
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
        <Kpi label="Abertos" value={abertos ?? 0} accent />
        <Kpi label="Em andamento" value={emAndamento ?? 0} />
        <Kpi label="Concluídos" value={concluidos ?? 0} />
        <Kpi label="A receber" value={currency(totalReceber)} accent />
        <Kpi label="Recebido" value={currency(totalRecebido)} />
      </div>

      <div className="bg-gardin-panel border border-gardin-border rounded-xl">
        <div className="px-5 py-4 border-b border-gardin-border">
          <h2 className="font-semibold text-gardin-white">OS recentes</h2>
        </div>
        <div className="divide-y divide-gardin-border">
          {(orders ?? []).length === 0 && (
            <p className="text-sm text-gardin-muted px-5 py-6">Nenhuma OS cadastrada ainda.</p>
          )}
          {(orders ?? []).map((o: any) => (
            <Link
              key={o.id}
              href={`/ordens/${o.id}`}
              className="flex items-center justify-between px-5 py-3 hover:bg-black/30 transition"
            >
              <div>
                <p className="text-sm font-medium text-gardin-white">
                  OS #{String(o.os_number).padStart(6, "0")} — {o.project_name}
                </p>
                <p className="text-xs text-gardin-muted">{o.clients?.name}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={o.payment_status} />
                <StatusBadge status={o.status} />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
