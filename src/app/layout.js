import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Sermotrix",
  description: "Gestion full-stack de taller mecanico con MySQL y MongoDB"
};

const nav = [
  ["Dashboard", "/"],
  ["Clientes", "/clientes"],
  ["Vehiculos", "/vehiculos"],
  ["Diagnosticos", "/diagnosticos"],
  ["Configuracion", "/configuracion"]
];

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="stylesheet" href="/visual.css" />
      </head>
      <body>
        <aside className="sidebar">
          <Link className="brand" href="/">Sermotrix</Link>
          <nav>
            {nav.map(([label, href]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
          </nav>
        </aside>
        <main className="main">{children}</main>
      </body>
    </html>
  );
}
