import React, { useState } from "react";
import { X } from "lucide-react";
import { galleryItems } from "../data/menuData";

export default function GallerySection() {
  const [active, setActive] = useState(null);

  return (
    <section id="gallery" className="py-20 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pinkbrand-deep">
            Gallery
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-cocoa">
            From Our Kitchen &amp; Tables
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {galleryItems.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => setActive(item)}
              className="group text-left rounded-3xl overflow-hidden bg-white border border-pinkbrand/40 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
              </div>
              <div className="p-4 flex items-center justify-between">
                <span className="font-serif font-bold text-cocoa">
                  {item.title}
                </span>
                <span className="text-xs text-pinkbrand-deep font-medium">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 bg-cocoa-dark/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-3xl w-full rounded-3xl overflow-hidden bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Close image preview"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-cream text-cocoa flex items-center justify-center shadow"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={active.src}
              alt={active.title}
              className="w-full max-h-[75vh] object-cover"
            />
            <div className="p-5 flex items-center justify-between">
              <h3 className="font-serif text-xl font-bold text-cocoa">
                {active.title}
              </h3>
              <span className="text-xs uppercase tracking-wider text-pinkbrand-deep font-semibold">
                {active.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}