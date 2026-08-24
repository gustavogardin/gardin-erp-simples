import { createClient } from "@/lib/supabase/server";
import { createServiceOrder } from "../actions";

export default async function NovaOrdemPage({ searchParams }: { searchParams: { erro?: string } }) {
  const supabase = createClient();
  const { data: clients } = await supabase.from("clients").select("id, name").order("name");

  return (
    <div className="max-w-xl">
      <h1 className="text-2xl font-bold text-gardin-white mb-6">Nova Ordem de Serviço</h1>

      {searchParams.erro && (
        <div className="mb-4 text-sm text-red-400 bg-red-950/40 border border-red-900 rounded-lg px-3 py-2">
          {searchParams.erro}
        </div>
      )}

      {(clients ?? []).length === 0 && (
        <div className="mb-4 text-sm text-yellow-300 bg-yellow-950/30 border border-yellow-900 rounded-lg px-3 py-2">
          Nenhum cliente cadastrado ainda.{" "}
          <a href="/clientes/novo" className="underline">
            Cadastre um cliente primeiro
          </a>
          .
        </div>
      )}

      <form action={createServiceOrder} className="bg-gardin-panel border border-gardin-border rounded-xl p-6 space-y-4">
        <div>
          <label className="block text-xs text-gardin-muted mb-1">Cliente *</label>
          <select
            name="client_id"
            required
            className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
          >
            <option value="">Selecione um cliente</option>
            {(clients ?? []).map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs text-gardin-muted mb-1">Nome do trabalho *</label>
          <input
            name="project_name"
            required
            className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
          />
        </div>

        <div>
          <label className="block text-xs text-gardin-muted mb-1">Descrição</label>
          <textarea
            name="description"
            rows={3}
            className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gardin-muted mb-1">Prazo</label>
            <input
              type="date"
              name="deadline"
              className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
            />
          </div>
          <div>
            <label className="block text-xs text-gardin-muted mb-1">Prioridade</label>
            <select
              name="priority"
              defaultValue="normal"
              className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
            >
              <option value="normal">Normal</option>
              <option value="alta">Alta</option>
              <option value="urgente">Urgente</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-xs text-gardin-muted mb-1">Valor (R$)</label>
          <input
            type="number"
            step="0.01"
            name="total_value"
            className="w-full bg-black/40 border border-gardin-border rounded-lg px-3 py-2 text-sm text-gardin-white"
          />
        </div>

        <button
          type="submit"
          className="bg-gardin-gold hover:bg-gardin-goldLight text-black font-semibold text-sm px-5 py-2.5 rounded-lg transition"
        >
          Criar OS
        </button>
      </form>
    </div>
  );
}
