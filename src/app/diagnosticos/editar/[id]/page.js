import { Suspense } from "react";
import DiagnosticoForm from "@/components/DiagnosticoForm";

export default async function EditarDiagnosticoPage({ params }) {
  const { id } = await params;
  return (
    <>
      <section className="hero"><h1>Editar diagnostico</h1><p>Actualizacion de documento MongoDB.</p></section>
      <Suspense fallback={<p>Cargando formulario...</p>}><DiagnosticoForm id={id} /></Suspense>
    </>
  );
}
