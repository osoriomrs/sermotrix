"use client";

import Link from "next/link";
import { useApi } from "@/components/useApi";

export default function DashboardPage() {
  const { data: stats, loading, error } = useApi("/api/stats");

  return (
    <>
      <section className="hero">
        <h1>Panel de taller</h1>
        <p>Resumen operativo de clientes, vehiculos, reparaciones, stock y diagnosticos tecnicos.</p>
      </section>
      {error && <p className="notice error">{error}</p>}
      <section className="grid">
        {[
          ["Clientes", stats.clientes ?? 0],
          ["Vehiculos", stats.vehiculos ?? 0],
          ["Reparaciones en curso", stats.reparaciones ?? 0],
          ["Piezas sin stock", stats.piezasBajoStock ?? 0],
          ["Diagnosticos abiertos", stats.diagnosticosAbiertos ?? 0]
        ].map(([label, value]) => (
          <article className="stat" key={label}>
            <strong>{loading ? "..." : value}</strong>
            <span>{label}</span>
          </article>
        ))}
      </section>
      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Accesos rapidos</h2>
        <div className="toolbar">
          <Link className="button" href="/vehiculos/nuevo">Recepcionar vehiculo</Link>
          <Link className="button secondary" href="/diagnosticos/nuevo">Nuevo diagnostico</Link>
          <Link className="button secondary" href="/configuracion">Gestionar piezas</Link>
        </div>
      </section>
    </>
  );
}
