const COLOR_MAP: Record<string, string> = {
  aberto: "bg-yellow-500/20 text-yellow-300 border-yellow-500/40",
  em_andamento: "bg-blue-500/20 text-blue-300 border-blue-500/40",
  concluido: "bg-green-500/20 text-green-300 border-green-500/40",
  nao_pago: "bg-red-500/20 text-red-300 border-red-500/40",
  parcial: "bg-orange-500/20 text-orange-300 border-orange-500/40",
  pago: "bg-green-500/20 text-green-300 border-green-500/40",
  normal: "bg-gray-500/20 text-gray-300 border-gray-500/40",
  alta: "bg-orange-500/20 text-orange-300 border-orange-500/40",
  urgente: "bg-red-500/20 text-red-300 border-red-500/40",
};

const LABEL_MAP: Record<string, string> = {
  aberto: "Aberto",
  em_andamento: "Em andamento",
  concluido: "Concluído",
  nao_pago: "Não pago",
  parcial: "Pago parcial",
  pago: "Pago",
  normal: "Normal",
  alta: "Alta",
  urgente: "Urgente",
};

export default function StatusBadge({ status }: { status: string }) {
  const color = COLOR_MAP[status] ?? "bg-gray-500/20 text-gray-300 border-gray-500/40";
  const label = LABEL_MAP[status] ?? status;
  return (
    <span className={`inline-flex items-center text-xs font-medium px-2.5 py-1 rounded-full border ${color}`}>
      {label}
    </span>
  );
}
