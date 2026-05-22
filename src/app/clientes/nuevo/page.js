import ClienteForm from "@/components/ClienteForm";

export default function NuevoClientePage() {
  return (
    <>
      <section className="hero"><h1>Nuevo cliente</h1><p>Alta de cliente con validacion HTML5 y servidor.</p></section>
      <ClienteForm />
    </>
  );
}
