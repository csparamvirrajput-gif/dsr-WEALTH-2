
import React from "react";
export default function FAQs() {
  const faqs = [
    { q: "Are you an Investment Adviser (IA)?", a: "We operate primarily as a Mutual Fund Distributor (MFD). If/when SEBI IA registration is obtained, IA services will be offered under that license." },
    { q: "What minimums do you work with?", a: "Typical starting points are ₹15,000/month SIP or ₹1,00,000 lumpsum per family. Flexible based on goals and the review process." },
    { q: "How often do you review portfolios?", a: "Usually every quarter; formal rebalancing checks semi‑annually or annually depending on the IPS." },
    { q: "Do you help with PMS/AIF?", a: "We facilitate access where suitable, with documented suitability and ongoing oversight." },
  ];
  return (
    <section id="faqs" className="py-16 md:py-24 bg-neutral-50">
      <div className="container max-w-4xl">
        <h2 className="text-2xl md:text-4xl font-extrabold">FAQs</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((f) => (
            <div key={f.q} className="card p-6">
              <div className="font-semibold">{f.q}</div>
              <div className="text-sm text-neutral-700 mt-2">{f.a}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
