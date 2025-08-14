
import React from "react";
export default function Gallery() {
  const images = [
    "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1551292831-023188e78222?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1532619187608-e5375cab36aa?q=80&w=1200&auto=format&fit=crop",
  ];
  return (
    <section id="gallery" className="py-16 md:py-24">
      <div className="container">
        <h2 className="text-2xl md:text-4xl font-extrabold">Photos</h2>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
          {images.map((src) => (
            <div key={src} className="rounded-2xl overflow-hidden border aspect-[4/3]">
              <img src={src} alt="Gallery" className="w-full h-full object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
