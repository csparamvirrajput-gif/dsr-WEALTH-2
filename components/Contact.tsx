
'use client';
import React, { useState } from "react";
export default function Contact() {
  const [status, setStatus] = useState<"idle"|"submitting"|"done">("idle");
  function onSubmit(e: React.FormEvent) { e.preventDefault(); setStatus("submitting"); setTimeout(()=>setStatus("done"), 700); }
  return (
    <section id="contact" className="py-16 md:py-24">
      <div className="container grid md:grid-cols-2 gap-10">
        <div>
          <h2 className="text-2xl md:text-4xl font-extrabold">Contact us</h2>
          <div className="mt-6 space-y-3 text-sm">
            <div>📞 +91‑your number</div>
            <div>✉️ your@email</div>
            <div>📍 Ludhiana, Punjab • Serving pan‑India</div>
          </div>
          <div className="mt-6 text-xs text-neutral-500">Office visits by appointment only.</div>
        </div>
        <div className="card p-6">
          {status !== "done" ? (
            <form onSubmit={onSubmit} className="grid gap-4">
              <div className="grid md:grid-cols-2 gap-4">
                <label className="text-sm">Name<input required className="w-full mt-1 rounded-xl border px-3 py-2"/></label>
                <label className="text-sm">Phone<input className="w-full mt-1 rounded-xl border px-3 py-2"/></label>
              </div>
              <label className="text-sm">Email<input type="email" className="w-full mt-1 rounded-xl border px-3 py-2"/></label>
              <label className="text-sm">Your message<textarea rows={4} className="w-full mt-1 rounded-xl border px-3 py-2"/></label>
              <div className="text-xs text-neutral-500">By submitting you consent to be contacted for this enquiry. We do not spam.</div>
              <div><button className="btn btn-primary" disabled={status==='submitting'}>{status==='submitting'?'Submitting…':'Send enquiry'}</button></div>
            </form>
          ) : (
            <div className="p-6 bg-neutral-50 rounded-2xl text-sm">
              <div className="font-semibold">Thanks! Your request has been noted.</div>
              <div className="text-neutral-600 mt-1">We'll reach out shortly.</div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
