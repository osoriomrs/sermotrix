"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApi } from "@/components/useApi";
import SortHeader, { nextSort, sortRows } from "@/components/SortHeader";
import Badge, { toneFor } from "@/components/Badge";

export default function VehiculosPage() {
  const { data: vehiculos, loading, error, message, request } = useApi("/api/vehiculos");
  const [q, setQ] = useState("");
  const [estado, setEstado] = useState("");
  const [marca, setMarca] = useState("");
  const [sort, setSort] = useState({ field: "vehiculo", direction: "asc" });

  const filtrados = useMemo(() => vehiculos.filter((vehiculo) => {
    const texto = `${vehiculo.marca} ${vehiculo.modelo} ${vehiculo.matricula} ${vehiculo.cliente?.nombre}`.toLowerCase();
    return texto.includes(q.toLowerCase()) && (!estado || vehiculo.estado === estado) && (!marca || vehiculo.marca === marca);
  }), [vehiculos, q, estado, marca]);
  const ordenados = useMemo(() => sortRows(filtrados, sort, {
    vehiculo: (vehiculo) => `${vehiculo.marca} ${vehiculo.modelo}`,
    cliente: (vehiculo) => vehiculo.cliente?.nombre || "",
    reparaciones: (vehiculo) => vehiculo.reparaciones?.length || 0
  }), [filtrados, sort]);

  const marcas = [...new Set(vehiculos.map((v) => v.marca))].sort();

  async function borrar(id) {
    if (confirm("Quieres borrar este vehiculo?")) {
      await request(`/api/vehiculos/${id}`, { method: "DELETE" }, "Vehiculo eliminado.");
    }
  }

  return (
    <>
      <section className="hero">
        <h1>Vehiculos</h1>
        <p>Listado maestro con buscador y tres filtros combinados: texto, estado y marca.</p>
      </section>
      <div className="toolbar">
        <input placeholder="Buscar matricula, modelo o cliente" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option value="">Todos los estados</option>
          <option>Recepcionado</option><option>Diagnosticando</option><option>En reparacion</option><option>Listo</option><option>Entregado</option>
        </select>
        <select value={marca} onChange={(e) => setMarca(e.target.value)}>
          <option value="">Todas las marcas</option>
          {marcas.map((item) => <option key={item}>{item}</option>)}
        </select>
        <Link className="button" href="/vehiculos/nuevo">Nuevo vehiculo</Link>
      </div>
      {message && <p className="notice">{message}</p>}
      {error && <p className="notice error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr>
            <th><SortHeader label="Vehiculo" field="vehiculo" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Matricula" field="matricula" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Cliente" field="cliente" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Estado" field="estado" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Reparaciones" field="reparaciones" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th>Acciones</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="6">Cargando...</td></tr> : ordenados.map((vehiculo) => (
              <tr key={vehiculo.id}>
                <td><Link href={`/vehiculos/${vehiculo.id}`}>{vehiculo.marca} {vehiculo.modelo}</Link></td>
                <td>{vehiculo.matricula}</td>
                <td>{vehiculo.cliente && <Link href={`/clientes/${vehiculo.cliente.id}`}>{vehiculo.cliente.nombre}</Link>}</td>
                <td><Badge tone={toneFor(vehiculo.estado)}>{vehiculo.estado}</Badge></td>
                <td><span className="badge info">{vehiculo.reparaciones?.length || 0}</span></td>
                <td className="links">
                  <Link href={`/vehiculos/${vehiculo.id}`}>Ver</Link>
                  <Link href={`/vehiculos/editar/${vehiculo.id}`}>Editar</Link>
                  <button className="danger" onClick={() => borrar(vehiculo.id)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
