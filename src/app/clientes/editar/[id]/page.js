import ClienteForm from "@/components/ClienteForm";

export default async function EditarClientePage({ params }) {
  const { id } = await params;
  return (
    <>
      <section className="hero"><h1>Editar cliente</h1><p>Modificacion de datos principales.</p></section>
      <ClienteForm id={id} />
    </>
  );
}
