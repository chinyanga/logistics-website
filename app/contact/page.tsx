"use client";
import type { FormEvent } from "react";
import { Banner, Cards, Section } from "../../components/ui";
import { company, img, photos } from "../../lib/data";

export default function Contact() {
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const text = `Name: ${f.get("name")}\nFrom: ${f.get("from")}\nTo: ${f.get("to")}\n${f.get("message")}`;
    window.open(`https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  }
  const field = "rounded-xl border border-cyan-200 bg-cyan-50 p-3 text-slate-900 focus:outline-2 focus:outline-cyan-600";
  return (<>
    <Banner title="Get a quote" text="Tell us about your shipment." image={img(photos[2])} />
    <Section title="Reach us" tone="light"><Cards items={[{ icon: "📞", title: "Call", text: company.phone, href: `tel:${company.phone.replace(/ /g, "")}` }, { icon: "✉️", title: "Email", text: company.email, href: `mailto:${company.email}` }, { icon: "📍", title: "Visit", text: company.address }]} /></Section>
    <Section title="Request a quote" tone="grad">
      <form onSubmit={send} className="mx-auto grid max-w-xl gap-4 rounded-3xl bg-white p-6">
        {[["name", "Your name"], ["from", "Collect from"], ["to", "Deliver to"]].map(([n, l]) => <input key={n} name={n} placeholder={l} aria-label={l} required className={field} />)}
        <textarea name="message" rows={4} placeholder="Cargo details" aria-label="Cargo details" required className={field} />
        <button className="rounded-full bg-cyan-700 py-3 font-medium text-white transition hover:-translate-y-1 hover:bg-cyan-600">Send on WhatsApp</button>
      </form>
    </Section>
  </>);
}
