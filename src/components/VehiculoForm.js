"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const empty = { id_cliente: "", marca: "", modelo: "", matricula: "", anio: new Date().getFullYear(), estado: "Recepcionado" };

async function readPayload(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    throw new Error("El servidor no devolvio JSON. Revisa la terminal de Next.js.");
  }
}

export default function VehiculoForm({ id }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [clientes, setClientes] = useState([]);
  const [form, setForm] = useState({ ...empty, id_cliente: searchParams.get("id_cliente") || "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/clientes").then(readPayload).then(setClientes);
    if (id) fetch(`/api/vehiculos/${id}`).then(readPayload).then((data) => setForm({ ...data, id_cliente: data.id_cliente || data.cliente?.id || "" }));
  }, [id]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch(id ? `/api/vehiculos/${id}` : "/api/vehiculos", {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = await readPayload(response);
      if (!response.ok) throw new Error(payload.error);
      router.push("/vehiculos");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form className="panel" onSubmit={submit}>
      {error && <p className="notice error">{error}</p>}
      <div className="form-grid">
        <label>Cliente<select name="id_cliente" required value={form.id_cliente || ""} onChange={change}><option value="">Selecciona cliente</option>{clientes.map((c) => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select></label>
        <label>Marca<input name="marca" required minLength="2" value={form.marca || ""} onChange={change} /></label>
        <label>Modelo<input name="modelo" required minLength="2" value={form.modelo || ""} onChange={change} /></label>
        <label>Matricula<input name="matricula" required pattern="[A-Z0-9 -]{4,12}" value={form.matricula || ""} onChange={change} /></label>
        <label>Ano<input name="anio" required type="number" min="1980" max="2035" value={form.anio || ""} onChange={change} /></label>
        <label>Estado<select name="estado" required value={form.estado || "Recepcionado"} onChange={change}><option>Recepcionado</option><option>Diagnosticando</option><option>En reparacion</option><option>Listo</option><option>Entregado</option></select></label>
      </div>
      <div className="toolbar"><button disabled={saving}>{saving ? "Guardando..." : "Guardar"}</button></div>
    </form>
  );
}
