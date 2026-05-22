import { Suspense } from "react";
import VehiculoForm from "@/components/VehiculoForm";

export default function NuevoVehiculoPage() {
  return (
    <>
      <section className="hero"><h1>Nuevo vehiculo</h1><p>Recepcion de vehiculo vinculada a un cliente.</p></section>
      <Suspense fallback={<p>Cargando formulario...</p>}><VehiculoForm /></Suspense>
    </>
  );
}
