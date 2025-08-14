
import React from "react";
export default function Hero() {
  return (
    <section id="home" className="pt-28 md:pt-32">
      <div className="container grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h1 className="text-3xl md:text-5xl font-extrabold leading-tight">
            Wealth architecture with governance‑grade discipline
          </h1>
          <p className="mt-4 text-neutral-600 md:text-lg">
            We help entrepreneurs, affluent families and senior professionals build goal‑mapped,
            allocation‑led portfolios with documented reviews and clear reporting.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="badge">IPS before products</span>
            <span className="badge">Asset‑allocation led</span>
            <span className="badge">Quarterly reviews</span>
          </div>
          <div className="mt-8 flex gap-3">
            <a href="#contact" className="btn btn-primary">Start a conversation</a>
            <a href="#why-fund" className="btn border">Why the right fund matters</a>
          </div>
          <div className="mt-6 text-xs text-neutral-500">
            Based in Ludhiana; serving clients pan‑India.
          </div>
        </div>
        <div className="rounded-2xl overflow-hidden shadow-soft border">
          <img src="https://images.unsplash.com/photo-1553729784-e91953dec042?q=80&w=1400&auto=format&fit=crop" alt="Disciplined wealth management" />
        </div>
      </div>
    </section>
  );
}
