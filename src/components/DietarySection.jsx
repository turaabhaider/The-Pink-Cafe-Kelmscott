import React from "react";
import { Leaf, AlertTriangle } from "lucide-react";

export default function DietarySection() {
  return (
    <section className="py-16 lg:py-20 bg-cream">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-white border border-pinkbrand/45 p-7 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pinkbrand-soft text-pinkbrand-deep flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-cocoa">
              Dietary Requirements
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-2xl bg-pinkbrand-soft/80 border border-pinkbrand/30 text-sm">
              <strong className="text-cocoa">VG:</strong>{" "}
              <span className="text-cocoa/85">Vegan.</span>
            </div>
            <div className="p-4 rounded-2xl bg-pinkbrand-soft/80 border border-pinkbrand/30 text-sm">
              <strong className="text-cocoa">VGO:</strong>{" "}
              <span className="text-cocoa/85">Vegan option upon request.</span>
            </div>
          </div>

          <div className="flex items-start gap-3 p-4 rounded-2xl bg-cream border border-pinkbrand/40 text-xs sm:text-sm text-cocoa/85 leading-relaxed">
            <AlertTriangle className="w-4 h-4 text-pinkbrand-deep shrink-0 mt-0.5" />
            <p>
              While we take steps to minimise the risk of cross-contamination, we
              cannot guarantee that any of our products are safe for people with
              peanut, tree nut, soy, milk, egg or wheat allergies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}