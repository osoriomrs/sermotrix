"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useApi } from "@/components/useApi";
import Badge, { toneFor } from "@/components/Badge";

export default function ClienteDetallePage() {
  const { id } = useParams();
  const { data: cliente, loading, error } = useApi(`/api/clientes/${id}`);

  if (loading) return <section className="hero"><h1>Cargando cliente...</h1></section>;
  if (error) return <p className="notice error">{error}</p>;

  return (
    <>
      <section className="hero">
        <h1>{cliente.nombre}</h1>
        <p>{cliente.email} · {cliente.telefono} · {cliente.tipo}</p>
        <div className="toolbar">
          <Link className="button" href={`/vehiculos/nuevo?id_cliente=${cliente.id}`}>Crear vehiculo</Link>
          <Link className="button secondary" href={`/clientes/editar/${cliente.id}`}>Editar cliente</Link>
          <Link className="button secondary" href="/clientes">Volver</Link>
        </div>
      </section>
      <section className="panel">
        <h2>Vehiculos asociados</h2>
        <table>
          <thead><tr><th>Vehiculo</th><th>Matricula</th><th>Estado</th></tr></thead>
          <tbody>
            {(cliente.vehiculos || []).map((vehiculo) => (
              <tr key={vehiculo.id}>
                <td><Link href={`/vehiculos/${vehiculo.id}`}>{vehiculo.marca} {vehiculo.modelo}</Link></td>
                <td>{vehiculo.matricula}</td>
                <td><Badge tone={toneFor(vehiculo.estado)}>{vehiculo.estado}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
