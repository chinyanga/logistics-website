"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setShow(e.isIntersecting), { threshold: 0.1 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`h-full transition duration-700 motion-reduce:opacity-100 motion-reduce:transition-none ${show ? "" : "translate-y-12 opacity-0"}`}>{children}</div>;
}

const tones = { white: "bg-white text-slate-900", light: "bg-cyan-50 text-slate-900", dark: "bg-cyan-950 text-white", grad: "bg-gradient-to-br from-cyan-950 to-cyan-600 text-white" };
export function Section({ title, tone = "white", children }: { title: string; tone?: keyof typeof tones; children: ReactNode }) {
  return <section className={`px-5 py-16 sm:px-[8vw] ${tones[tone]}`}><h2>{title}</h2>{children}</section>;
}

export function Banner({ title, text, image }: { title: string; text: string; image: string }) {
  return (
    <header className="bg-cover bg-center px-5 py-24 text-center text-white" style={{ backgroundImage: `linear-gradient(#083344e6,#155e75b3),url("${image}")` }}>
      <Reveal><h1>{title}</h1><p className="mx-auto mt-4 max-w-xl text-lg">{text}</p></Reveal>
    </header>
  );
}

export function Cards({ items }: { items: { title: string; text: string; icon?: string; href?: string; image?: string }[] }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(230px,1fr))]">
      {items.map((c, i) => {
        const body = (<>
          {c.image && <div className="h-44 bg-cover bg-center transition duration-700 group-hover:scale-110" style={{ backgroundImage: `url("${c.image}")` }} />}
          <div className="relative bg-white p-6">
            {c.icon && <span className="inline-block text-4xl transition group-hover:-rotate-12 group-hover:scale-125">{c.icon}</span>}
            <h3 className="mt-3">{c.title}</h3><p className="mt-2 text-slate-600">{c.text}</p>
          </div>
        </>);
        const cls = "group block h-full overflow-hidden rounded-3xl border border-cyan-200 bg-white text-slate-900 transition duration-500 hover:-translate-y-2 hover:border-cyan-500 hover:shadow-2xl hover:shadow-cyan-500/30";
        return <Reveal key={c.title} delay={i * 100}>{c.href ? <Link href={c.href} className={cls}>{body}</Link> : <div className={cls}>{body}</div>}</Reveal>;
      })}
    </div>
  );
}
