import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import StatusBadge from "@/components/StatusBadge";

const COLUMNS = [
  { status: "aberto", label: "Aberto" },
  { status: "em_andamento", label: "Em andamento" },
  { status: "concluido", label: "Concluído" },
];

export default async function OrdensPage() {
  const supabase = createClient();

  const { data: orders } = await supabase
    .from("service_orders")
    .select("id, os_number, project_name, status, priority, payment_status, deadline, clients(name)")
    .order("priority", { ascending: false })
    .order("deadline", { ascending: true });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gardin-white">Ordens de Serviço</h1>
          <p className="text-sm text-gardin-muted">Organizadas por status</p>
        </div>
        <Link
          href="/ordens/nova"
          className="bg-gardin-gold hover:bg-gardin-goldLight text-black font-semibold text-sm px-4 py-2 rounded-lg transition"
        >
          + Nova OS
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {COLUMNS.map((col) => {
          const items = (orders ?? []).filter((o: any) => o.status === col.status);
          return (
            <div key={col.status} className="bg-gardin-panel border border-gardin-border rounded-xl">
              <div className="px-4 py-3 border-b border-gardin-border flex items-center justify-between">
                <h2 className="font-semibold text-gardin-white text-sm">{col.label}</h2>
                <span className="text-xs text-gardin-muted">{items.length}</span>
              </div>
              <div className="p-3 space-y-2 min-h-[100px]">
                {items.length === 0 && <p className="text-xs text-gardin-muted px-1">Nenhuma OS aqui.</p>}
                {items.map((o: any) => (
                  <Link
                    key={o.id}
                    href={`/ordens/${o.id}`}
                    className="block bg-black/30 border border-gardin-border rounded-lg p-3 hover:border-gardin-gold transition"
                  >
                    <p className="text-xs text-gardin-gold mb-1">#{String(o.os_number).padStart(6, "0")}</p>
                    <p className="text-sm text-gardin-white font-medium mb-1">{o.project_name}</p>
                    <p className="text-xs text-gardin-muted mb-2">{o.clients?.name}</p>
                    <div className="flex items-center gap-1 flex-wrap">
                      <StatusBadge status={o.priority} />
                      <StatusBadge status={o.payment_status} />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
