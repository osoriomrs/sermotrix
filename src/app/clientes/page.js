"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useApi } from "@/components/useApi";
import SortHeader, { nextSort, sortRows } from "@/components/SortHeader";
import Badge, { toneFor } from "@/components/Badge";

export default function ClientesPage() {
  const { data: clientes, loading, error, message, request } = useApi("/api/clientes");
  const [q, setQ] = useState("");
  const [tipo, setTipo] = useState("");
  const [sort, setSort] = useState({ field: "nombre", direction: "asc" });

  const filtrados = useMemo(() => clientes.filter((cliente) => {
    const texto = `${cliente.nombre} ${cliente.email} ${cliente.telefono}`.toLowerCase();
    return texto.includes(q.toLowerCase()) && (!tipo || cliente.tipo === tipo);
  }), [clientes, q, tipo]);
  const ordenados = useMemo(() => sortRows(filtrados, sort, {
    vehiculos: (cliente) => cliente.vehiculos?.length || 0
  }), [filtrados, sort]);

  async function borrar(id) {
    if (confirm("Quieres borrar este cliente? Tambien se bloqueara si tiene vehiculos relacionados.")) {
      await request(`/api/clientes/${id}`, { method: "DELETE" }, "Cliente eliminado.");
    }
  }

  return (
    <>
      <section className="hero">
        <h1>Clientes</h1>
        <p>Listado maestro con busqueda y filtro por tipo de cliente.</p>
      </section>
      <div className="toolbar">
        <input placeholder="Buscar nombre, email o telefono" value={q} onChange={(e) => setQ(e.target.value)} />
        <select value={tipo} onChange={(e) => setTipo(e.target.value)}>
          <option value="">Todos los tipos</option>
          <option>Particular</option>
          <option>Empresa</option>
        </select>
        <Link className="button" href="/clientes/nuevo">Nuevo cliente</Link>
      </div>
      {message && <p className="notice">{message}</p>}
      {error && <p className="notice error">{error}</p>}
      <div className="table-wrap">
        <table>
          <thead><tr>
            <th><SortHeader label="Nombre" field="nombre" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Email" field="email" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Telefono" field="telefono" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Tipo" field="tipo" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Vehiculos" field="vehiculos" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th>Acciones</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="6">Cargando...</td></tr> : ordenados.map((cliente) => (
              <tr key={cliente.id}>
                <td><Link href={`/clientes/${cliente.id}`}>{cliente.nombre}</Link></td>
                <td>{cliente.email}</td>
                <td>{cliente.telefono}</td>
                <td><Badge tone={toneFor(cliente.tipo)}>{cliente.tipo}</Badge></td>
                <td><span className="badge info">{cliente.vehiculos?.length || 0}</span></td>
                <td className="links">
                  <Link href={`/clientes/${cliente.id}`}>Ver</Link>
                  <Link href={`/clientes/editar/${cliente.id}`}>Editar</Link>
                  <button className="danger" onClick={() => borrar(cliente.id)}>Borrar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
