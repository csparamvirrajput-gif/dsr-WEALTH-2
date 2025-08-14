
import React from "react";
export default function Promoter() {
  return (
    <section id="promoter" className="py-16 md:py-24">
      <div className="container grid md:grid-cols-3 gap-10 items-start">
        <div className="rounded-2xl overflow-hidden border bg-neutral-50">
          <img src="/promoter.jpg" alt="Promoter" className="w-full h-full object-cover" />
        </div>
        <div className="md:col-span-2">
          <h2 className="text-2xl md:text-4xl font-extrabold">Promoter</h2>
          <div className="mt-2 font-semibold">Paramvir Rajput — CWM® (Chartered Wealth Manager®), Company Secretary (CS)</div>
          <p className="mt-3 text-neutral-700">10+ years across wealth management, corporate governance, investor relations and compliance, including senior experience with Trident Limited and the Vardhman Group.</p>
        </div>
      </div>
    </section>
  );
}
