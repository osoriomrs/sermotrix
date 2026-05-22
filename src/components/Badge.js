export default function Badge({ children, tone = "neutral" }) {
  return <span className={`badge ${tone}`}>{children}</span>;
}

export function toneFor(value = "") {
  const text = String(value).toLowerCase();
  if (text.includes("listo") || text.includes("entregado") || text.includes("cerrado") || text.includes("finalizada")) return "success";
  if (text.includes("reparacion") || text.includes("alta") || text.includes("critica") || text === "0") return "danger";
  if (text.includes("diagnosticando") || text.includes("proceso") || text.includes("curso") || text.includes("media")) return "warning";
  if (text.includes("recepcionado") || text.includes("baja") || text.includes("pendiente")) return "info";
  return "neutral";
}
