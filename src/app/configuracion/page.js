"use client";

import { useMemo, useState } from "react";
import { useApi } from "@/components/useApi";
import SortHeader, { nextSort, sortRows } from "@/components/SortHeader";
import Badge from "@/components/Badge";

const empty = { nombre: "", referencia: "", stock: 0, precio: 0 };

export default function ConfiguracionPage() {
  const { data: piezas, loading, error, message, request } = useApi("/api/piezas");
  const [form, setForm] = useState(empty);
  const [editing, setEditing] = useState(null);
  const [sort, setSort] = useState({ field: "nombre", direction: "asc" });
  const ordenadas = useMemo(() => sortRows(piezas, sort), [piezas, sort]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    const saved = await request(editing ? `/api/piezas/${editing}` : "/api/piezas", {
      method: editing ? "PUT" : "POST",
      body: JSON.stringify(form)
    }, editing ? "Pieza actualizada." : "Pieza creada.");
    if (saved) {
      setForm(empty);
      setEditing(null);
    }
  }

  function editar(pieza) {
    setEditing(pieza.id);
    setForm({ nombre: pieza.nombre, referencia: pieza.referencia, stock: pieza.stock, precio: pieza.precio });
  }

  async function borrar(id) {
    if (confirm("Quieres borrar esta pieza?")) {
      await request(`/api/piezas/${id}`, { method: "DELETE" }, "Pieza eliminada.");
    }
  }

  return (
    <>
      <section className="hero">
        <h1>Configuracion</h1>
        <p>Gestion de piezas del inventario relacional usadas por reparaciones.</p>
      </section>
      {message && <p className="notice">{message}</p>}
      {error && <p className="notice error">{error}</p>}
      <form className="panel" onSubmit={submit}>
        <h2>{editing ? "Editar pieza" : "Nueva pieza"}</h2>
        <div className="form-grid">
          <label>Nombre<input name="nombre" required value={form.nombre} onChange={change} /></label>
          <label>Referencia<input name="referencia" required pattern="[A-Z0-9-]{3,40}" value={form.referencia} onChange={change} /></label>
          <label>Stock<input name="stock" required type="number" min="0" value={form.stock} onChange={change} /></label>
          <label>Precio<input name="precio" required type="number" min="0" step="0.01" value={form.precio} onChange={change} /></label>
        </div>
        <div className="toolbar">
          <button>{editing ? "Actualizar" : "Crear"}</button>
          {editing && <button type="button" className="secondary" onClick={() => { setEditing(null); setForm(empty); }}>Cancelar</button>}
        </div>
      </form>
      <section className="panel" style={{ marginTop: 16 }}>
        <h2>Piezas</h2>
        <table>
          <thead><tr>
            <th><SortHeader label="Nombre" field="nombre" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Referencia" field="referencia" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Stock" field="stock" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th><SortHeader label="Precio" field="precio" sort={sort} onSort={(field) => setSort(nextSort(sort, field))} /></th>
            <th>Acciones</th>
          </tr></thead>
          <tbody>
            {loading ? <tr><td colSpan="5">Cargando...</td></tr> : ordenadas.map((pieza) => (
              <tr key={pieza.id}>
                <td>{pieza.nombre}</td><td>{pieza.referencia}</td><td><Badge tone={Number(pieza.stock) === 0 ? "danger" : "success"}>{pieza.stock}</Badge></td><td><span className="money">{Number(pieza.precio).toFixed(2)} EUR</span></td>
                <td className="links"><button onClick={() => editar(pieza)}>Editar</button><button className="danger" onClick={() => borrar(pieza.id)}>Borrar</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
