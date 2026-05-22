import VehiculoForm from "@/components/VehiculoForm";

export default async function EditarVehiculoPage({ params }) {
  const { id } = await params;
  return (
    <>
      <section className="hero"><h1>Editar vehiculo</h1><p>Actualizacion de ficha tecnica y estado.</p></section>
      <VehiculoForm id={id} />
    </>
  );
}
