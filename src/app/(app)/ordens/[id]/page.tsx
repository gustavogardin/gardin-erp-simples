import { createClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/StatusBadge";
import { updateStatus, updatePayment } from "../actions";
import { notFound } from "next/navigation";

const STATUS_FLOW = ["aberto", "em_andamento", "concluido"];
const STATUS_LABEL: Record<string, string> = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  concluido: "Concluído",
};

export default async function OrdemDetailPage({ params }: { params: { id: string } }) {
  const supabase = createClient();

  const { data: order } = await supabase
    .from("service_orders")
    .select("*, clients(name, phone, whatsapp, email, address)")
    .eq("id", params.id)
    .single();

  if (!order) return notFound();

  const currency = (n: number) =>
    Number(n ?? 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

  const currentIndex = STATUS_FLOW.indexOf(order.status);
  const nextStatus = STATUS_FLOW[currentIndex + 1];
  const saldo = Number(order.total_value) - Number(order.paid_value);

  return (
    <div className="max-w-2xl">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gardin-white">
            OS #{String(order.os_number).padStart(6, "0")} — {order.project_name}
          </h1>
          <p className="text-sm text-gardin-muted">{order.clients?.name}</p>
        </div>
        <div className="flex gap-2">
          <StatusBadge status={order.priority} />
          <StatusBadge status={order.status} />
        </div>
      </div>

      {/* Avançar status */}
      {nextStatus && (
        <form action={updateStatus} className="mb-6">
          <input type="hidden" name="order_id" value={order.id} />
          <input type="hidden" name="status" value={nextStatus} />
          <button
            type="submit"
            className="bg-gardin-gold hover:bg-gardin-goldLight text-black font-semibold text-sm px-4 py-2 rounded-lg transition"
          >
            Avançar para: {STATUS_LABEL[nextStatus]} →
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-gardin-panel border border-gardin-border rounded-xl p-5">
          <h2 className="font-semibold text-gardin-white mb-3">Cliente</h2>
          <dl className="text-sm space-y-1">
            <Row label="Nome" value={order.clients?.name} />
            <Row label="Telefone" value={order.clients?.phone} />
            <Row label="WhatsApp" value={order.clients?.whatsapp} />
          </dl>
        </div>

        <div className="bg-gardin-panel border border-gardin-border rounded-xl p-5">
          <h2 className="font-semibold text-gardin-white mb-3">Trabalho</h2>
          <dl className="text-sm space-y-1">
            <Row label="Descrição" value={order.description} />
            <Row
              label="Prazo"
              value={order.deadline ? new Date(order.deadline).toLocaleDateString("pt-BR") : "-"}
            />
          </dl>
        </div>
      </div>

      {/* Financeiro: pago ou não pago */}
      <div className="bg-gardin-panel border border-gardin-border rounded-xl p-5">
        <h2 className="font-semibold text-gardin-white mb-3">Financeiro</h2>

        <div className="flex items-center gap-3 mb-4">
          <StatusBadge status={order.payment_status} />
          <p className="text-sm text-gardin-muted">
            Saldo: <span className="text-gardin-white font-medium">{currency(saldo)}</span>
          </p>
        </div>

        <form action={updatePayment} className="grid grid-cols-2 gap-4">
          <input type="hidden" name="order_id" value={order.id} />
          <div>
            <label className="block text-xs text-gardin-muted mb-1">Valor total (R$)</label>
            <input
              type="number"
              step="0.01"
              name="total_value"
              defaultValue={order.total_value}
              className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
            />
          </div>
          <div>
            <label className="block text-xs text-gardin-muted mb-1">Valor pago (R$)</label>
            <input
              type="number"
              step="0.01"
              name="paid_value"
              defaultValue={order.paid_value}
              className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
            />
          </div>
          <button
            type="submit"
            className="col-span-2 bg-black/40 border border-gardin-border rounded-lg py-2 text-sm text-gardin-white hover:border-gardin-gold transition"
          >
            Atualizar pagamento
          </button>
        </form>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: any }) {
  return (
    <div>
      <dt className="text-gardin-muted text-xs">{label}</dt>
      <dd className="text-gardin-white">{value ?? "-"}</dd>
    </div>
  );
}
