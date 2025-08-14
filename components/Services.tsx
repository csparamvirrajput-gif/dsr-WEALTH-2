
import React from "react";

export default function Services() {
  const cards = [
    { title: "Portfolio Architecture", desc: "IPS, target asset-mix, rebalancing bands and manager map for your family portfolio.", points: ["IPS drafting","Allocation policy","Exit & watch‑list rules"] },
    { title: "Execution & Monitoring", desc: "Direct execution with regulated intermediaries; custody clarity and consolidated reporting.", points: ["Whole‑portfolio view","Overlap & risk flags","Quarterly review pack"] },
    { title: "PMS/AIF Facilitation (Suitability-led)", desc: "Curated access only where suitable, with documented suitability and ongoing oversight.", points: ["Manager due‑diligence","Tax/exit‑load maps","Consolidated reporting"] },
  ];
  return (
    <section id="services" className="py-16 md:py-24 bg-neutral-50">
      <div className="container">
        <h2 className="text-2xl md:text-4xl font-extrabold">Offerings</h2>
        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {cards.map((c) => (
            <div key={c.title} className="card p-6">
              <div className="font-semibold">{c.title}</div>
              <p className="text-sm text-neutral-600 mt-2">{c.desc}</p>
              <ul className="mt-4 text-sm space-y-2">{c.points.map((p) => (<li key={p} className="flex items-start gap-2">✓ {p}</li>))}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
