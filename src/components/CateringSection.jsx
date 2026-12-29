import React from "react";
import { ArrowRight } from "lucide-react";

export default function CateringSection() {
  return (
    <section id="catering" className="py-20 lg:py-24 bg-pinkbrand-blush/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
        <div className="lg:col-span-6 space-y-5">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pinkbrand-deep">
            Catering
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-cocoa leading-tight">
            Make Your Next Occasion Delicious.
          </h2>
          <p className="text-cocoa/85 leading-relaxed">
            The Pink Cafe Kelmscott offers catering enquiries for events and
            gatherings. Contact the cafe for details so we can discuss what
            works best for your occasion.
          </p>
          <div className="pt-1">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-cocoa text-cream text-sm font-semibold hover:bg-pinkbrand-deep transition-colors"
            >
              Enquire About Catering
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="rounded-[2rem] overflow-hidden border border-pinkbrand/50 shadow-lg aspect-[4/3] bg-white">
            <img
              src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=1400&q=80"
              alt="Cafe catering spread and table presentation"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}