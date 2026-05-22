import { Suspense } from "react";
import DiagnosticoForm from "@/components/DiagnosticoForm";

export default function NuevoDiagnosticoPage() {
  return (
    <>
      <section className="hero"><h1>Nuevo diagnostico</h1><p>Registro flexible en MongoDB con metadatos tecnicos en JSON.</p></section>
      <Suspense fallback={<p>Cargando formulario...</p>}><DiagnosticoForm /></Suspense>
    </>
  );
}
