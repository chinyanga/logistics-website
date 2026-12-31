"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { img, photos } from "../lib/data";

const titles = ["Moving your business forward.", "On the road for you.", "Across borders and oceans.", "Stored safely, sent quickly."];

export default function Carousel() {
  const [active, setActive] = useState(0);
  const go = (n: number) => setActive((a) => (a + n + titles.length) % titles.length);
  useEffect(() => {
    const t = setTimeout(() => setActive((a) => (a + 1) % titles.length), 6000);
    return () => clearTimeout(t);
  }, [active]);
  const btn = "grid size-10 place-items-center rounded-full transition hover:bg-cyan-500";
  return (
    <section className="relative grid h-[min(36rem,80svh)] min-h-[26rem] overflow-hidden bg-cyan-950 text-white">
      {titles.map((title, i) => {
        const on = i === active;
        return (
          <div key={title} inert={!on} className={`flex items-center px-5 transition-opacity duration-1000 [grid-area:1/1] sm:px-[8vw] ${on ? "" : "opacity-0"}`}>
            <div className={`absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] motion-reduce:transition-none ${on ? "scale-110" : ""}`} style={{ backgroundImage: `linear-gradient(90deg,#083344f2,#08334466),url("${img(photos[i])}")` }} />
            <div className={`relative max-w-2xl transition duration-1000 ${on ? "delay-300" : "translate-y-10 opacity-0"}`}>
              <h1>{title}</h1>
              <p className="mt-4 text-lg">Reliable freight, warehousing and delivery.</p>
              <Link href="/contact" className="mt-8 inline-block rounded-full bg-white px-7 py-3 font-medium text-cyan-900 transition hover:-translate-y-1 hover:bg-cyan-100">Get a quote</Link>
            </div>
          </div>
        );
      })}
      <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cyan-950/70 p-1">
        <button className={btn} aria-label="Previous slide" onClick={() => go(-1)}><ChevronLeft /></button>
        {titles.map((t, i) => <button key={t} aria-label={`Slide ${i + 1}`} onClick={() => setActive(i)} className={`h-1.5 rounded-full transition-all ${i === active ? "w-9 bg-cyan-400" : "w-2 bg-white/50"}`} />)}
        <button className={btn} aria-label="Next slide" onClick={() => go(1)}><ChevronRight /></button>
      </div>
    </section>
  );
}
