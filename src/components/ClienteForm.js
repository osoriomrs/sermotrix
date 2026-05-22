"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

const empty = { nombre: "", email: "", telefono: "", tipo: "Particular" };

async function readPayload(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    throw new Error("El servidor no devolvio JSON. Revisa la terminal de Next.js.");
  }
}

export default function ClienteForm({ id }) {
  const router = useRouter();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/clientes/${id}`).then(readPayload).then(setForm);
  }, [id]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const response = await fetch(id ? `/api/clientes/${id}` : "/api/clientes", {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = await readPayload(response);
      if (!response.ok) throw new Error(payload.error);
      router.push("/clientes");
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
        <label>Nombre<input name="nombre" required minLength="3" value={form.nombre || ""} onChange={change} /></label>
        <label>Email<input name="email" required type="email" value={form.email || ""} onChange={change} /></label>
        <label>Telefono<input name="telefono" required pattern="[0-9+ ]{6,20}" value={form.telefono || ""} onChange={change} /></label>
        <label>Tipo<select name="tipo" required value={form.tipo || "Particular"} onChange={change}><option>Particular</option><option>Empresa</option></select></label>
      </div>
      <div className="toolbar"><button disabled={saving}>{saving ? "Guardando..." : "Guardar"}</button></div>
    </form>
  );
}
