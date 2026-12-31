"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Truck, X } from "lucide-react";
import { company, links } from "../lib/data";

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-cyan-100 bg-white/90 px-5 py-3 text-slate-900 backdrop-blur sm:px-[6vw]">
      <Link href="/" className="flex items-center gap-3 font-bold">
        <span className="grid size-10 place-items-center rounded-2xl bg-gradient-to-br from-cyan-700 to-cyan-400 text-white"><Truck size={22} /></span>{company.name}
      </Link>
      <button className="lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-1 bg-white p-4 shadow-lg lg:static lg:flex lg:flex-row lg:p-0 lg:shadow-none`}>
        {links.map(([label, href]) => {
          const on = href === "/" ? path === "/" : path.startsWith(href);
          return <Link key={href} href={href} onClick={() => setOpen(false)} className={`rounded-full px-4 py-2 text-sm font-medium transition ${on ? "bg-cyan-600 text-white" : "hover:-translate-y-0.5 hover:bg-cyan-50 hover:text-cyan-700"}`}>{label}</Link>;
        })}
      </nav>
      <Link href="/contact" className="hidden rounded-full bg-cyan-700 px-5 py-2.5 text-sm font-medium text-white transition hover:scale-105 hover:bg-cyan-600 lg:block">Get a quote</Link>
    </header>
  );
}
