import "./globals.css";
import type { ReactNode } from "react";
import Link from "next/link";
import Header from "../components/Header";
import { company, links } from "../lib/data";
export const metadata = { title: company.name, description: "Freight, warehousing and delivery services" };
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
      <Header />
      <main>{children}</main>
      <footer className="bg-cyan-950 px-5 py-12 text-center text-cyan-100">
        <p className="text-2xl font-bold">{company.name}</p>
        <nav className="my-5 flex flex-wrap justify-center gap-5">{links.map(([l, h]) => <Link key={h} href={h} className="hover:text-white hover:underline">{l}</Link>)}</nav>
        <p>{company.address} · {company.phone}</p>
      </footer>
      <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" className="fixed bottom-5 right-5 z-40 rounded-full bg-[#25d366] px-5 py-3 font-bold text-green-950 shadow-xl transition hover:scale-110">💬 WhatsApp</a>
    </body></html>
  );
}
