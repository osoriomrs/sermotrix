import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <h1>Recurso no encontrado</h1>
      <p>El registro solicitado no existe o ha sido eliminado.</p>
      <Link className="button" href="/">Volver al dashboard</Link>
    </section>
  );
}
