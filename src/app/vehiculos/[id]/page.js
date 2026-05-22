"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApi } from "@/components/useApi";
import Badge, { toneFor } from "@/components/Badge";

export default function VehiculoDetallePage() {
  const { id } = useParams();
  const { data: vehiculo, loading, error } = useApi(`/api/vehiculos/${id}`);
  const { data: diagnosticos } = useApi(`/api/diagnosticos?id_vehiculo_mysql=${id}`);

  if (loading) return <section className="hero"><h1>Cargando vehiculo...</h1></section>;
  if (error) return <p className="notice error">{error}</p>;

  return (
    <>
      <section className="hero">
        <h1>{vehiculo.marca} {vehiculo.modelo}</h1>
        <p>{vehiculo.matricula} · {vehiculo.anio} · {vehiculo.estado}</p>
        <div className="links">
          {vehiculo.cliente && <Link href={`/clientes/${vehiculo.cliente.id}`}>Ver cliente: {vehiculo.cliente.nombre}</Link>}
          <Link href={`/diagnosticos/nuevo?id_vehiculo=${vehiculo.id}`}>Nuevo diagnostico</Link>
          <Link href={`/vehiculos/editar/${vehiculo.id}`}>Editar vehiculo</Link>
        </div>
      </section>
      <section className="panel">
        <h2>Reparaciones</h2>
        <table>
          <thead><tr><th>Descripcion</th><th>Pieza</th><th>Horas</th><th>Estado</th></tr></thead>
          <tbody>
            {(vehiculo.reparaciones || []).map((r) => <tr key={r.id}><td>{r.descripcion}</td><td>{r.pieza?.nombre || <span className="muted-cell">Sin pieza</span>}</td><td><span className="badge info">{r.horas} h</span></td><td><Badge tone={toneFor(r.estado)}>{r.estado}</Badge></td></tr>)}
          </tbody>
        </table>
      </section>
      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Diagnosticos MongoDB</h2>
        <table>
          <thead><tr><th>Asunto</th><th>Prioridad</th><th>Estado</th></tr></thead>
          <tbody>
            {(diagnosticos || []).map((d) => <tr key={d._id}><td><Link href={`/diagnosticos/editar/${d._id}`}>{d.asunto}</Link></td><td><Badge tone={toneFor(d.prioridad)}>{d.prioridad}</Badge></td><td><Badge tone={toneFor(d.estado)}>{d.estado}</Badge></td></tr>)}
          </tbody>
        </table>
      </section>
    </>
  );
}
