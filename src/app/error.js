"use client";

export default function Error({ error, reset }) {
  return (
    <section className="hero">
      <h1>Algo no ha ido bien</h1>
      <p>{error?.message || "La aplicacion no pudo completar la operacion."}</p>
      <button onClick={reset}>Reintentar</button>
    </section>
  );
}
