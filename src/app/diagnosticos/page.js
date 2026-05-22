"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApi } from "@/components/useApi";
import SortHeader, { nextSort, sortRows } from "@/components/SortHeader";
import Badge, { toneFor } from "@/components/Badge";

export default function DiagnosticosPage() {
  const { data: diagnosticos, loading, error, message, request } = useApi("/api/diagnosticos");
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState("");
  const [prioridad, setPrioridad] = useState("");
  const [sort, setSort] = useState({ field: "prioridad", direction: "desc" });

  const filtrados = useMemo(() => diagnosticos.filter((d) => {
    const texto = `${d.asunto} ${d.descripcion} ${d.id_vehiculo_mysql}`.toLowerCase();
    return texto.includes(q.toLowerCase()) && (!estado || d.estado === estado) && (!prioridad || d.prioridad === prioridad);
  }), [diagnosticos, q, estado, prioridad]);
  const ordenados = useMemo(() => sortRows(filtrados, sort, {
    vehiculo: (d) => d.id_vehiculo_mysql,
    metadatos: (d) => JSON.stringify(d.metadatos_tecnicos || {})
  }), [filtrados, sort]);

  async function borrar(id) {
    if (confirm("Quieres borrar este diagnostico?")) {
      await request(`/api/diagnosticos/${id}`, { method: "DELETE" }, "Diagnostico eliminado.");
    }
  }

  return (
    <>
      <section className="hero">
        <h1>Diagnosticos</h1>
        <p>Coleccion MongoDB para sintomas, metadatos tecnicos y datos semiestructurados.</p>
      </section>
      <div className="toolbar">
        <input placeholder="Buscar asunto, descripcion o ID vehiculo" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={estado} onChange={(e) => setEstado(e.target.value)}><option value="">Todos los estados</option><option>Abierto</option><option>En proceso</option><option>Cerrado</option></select>
        <select value={prioridad} onChange={(e) => setPrioridad(e.target.value)}><option value="">Todas las prioridades</option><option>Baja</option><option>Media</option><option>Alta</option><option>Critica</option></select>
        <Link className="button" href="/diagnosticos/nuevo">Nuevo diagnostico</Link>
      </div>
      {message && <p className="notice">{message}</p>}
      {error && <p className="notice error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr>
            <th><SortHeader label="Asunto" field="asunto" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Vehiculo MySQL" field="vehiculo" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Prioridad" field="prioridad" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Estado" field="estado" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Metadatos" field="metadatos" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th>Acciones</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="6">Cargando...</td></tr> : ordenados.map((d) => (
              <tr key={d._id}>
                <td>{d.asunto}</td>
                <td><Link href={`/vehiculos/${d.id_vehiculo_mysql}`}>#{d.id_vehiculo_mysql}</Link></td>
                <td><Badge tone={toneFor(d.prioridad)}>{d.prioridad}</Badge></td>
                <td><Badge tone={toneFor(d.estado)}>{d.estado}</Badge></td>
                <td><code>{JSON.stringify(d.metadatos_tecnicos)}</code></td>
                <td className="links">
                  <Link href={`/diagnosticos/editar/${d._id}`}>Editar</Link>
                  <button className="danger" onClick={() => borrar(d._id)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
