"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const empty = {
  id_vehiculo_mysql: "",
  asunto: "",
  descripcion: "",
  prioridad: "Media",
  estado: "Abierto",
  metadatos_tecnicos: "{\n  \"version_ecu\": \"\",\n  \"codigo_error\": \"\"\n}"
};

async function readPayload(response) {
  const text = await response.text();
  try {
    return text ? JSON.parse(text) : null;
  } catch {
    throw new Error("El servidor no devolvio JSON. Revisa la terminal de Next.js.");
  }
}

export default function DiagnosticoForm({ id }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState({ ...empty, id_vehiculo_mysql: searchParams.get("id_vehiculo") || "" });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!id) return;
    fetch(`/api/diagnosticos/${id}`).then(readPayload).then((data) => {
      setForm({ ...data, metadatos_tecnicos: JSON.stringify(data.metadatos_tecnicos || {}, null, 2) });
    });
  }, [id]);

  function change(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      JSON.parse(form.metadatos_tecnicos || "{}");
      const response = await fetch(id ? `/api/diagnosticos/${id}` : "/api/diagnosticos", {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const payload = await readPayload(response);
      if (!response.ok) throw new Error(payload.error);
      router.push("/diagnosticos");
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
        <label>ID vehiculo MySQL<input name="id_vehiculo_mysql" required type="number" min="1" value={form.id_vehiculo_mysql || ""} onChange={change} /></label>
        <label>Asunto<input name="asunto" required minLength="4" value={form.asunto || ""} onChange={change} /></label>
        <label>Prioridad<select name="prioridad" required value={form.prioridad || "Media"} onChange={change}><option>Baja</option><option>Media</option><option>Alta</option><option>Critica</option></select></label>
        <label>Estado<select name="estado" required value={form.estado || "Abierto"} onChange={change}><option>Abierto</option><option>En proceso</option><option>Cerrado</option></select></label>
        <label className="wide">Descripcion<textarea name="descripcion" required minLength="10" value={form.descripcion || ""} onChange={change} /></label>
        <label className="wide">Metadatos tecnicos JSON<textarea name="metadatos_tecnicos" required value={form.metadatos_tecnicos || "{}"} onChange={change} /></label>
      </div>
      <div className="toolbar"><button disabled={saving}>{saving ? "Guardando..." : "Guardar"}</button></div>
    </form>
  );
}
