import React from "react";
import { motion } from "framer-motion";
import { UtensilsCrossed, Sparkles, Gift, ArrowRight } from "lucide-react";

const highlights = [
  { icon: UtensilsCrossed, label: "All Day Brunch" },
  { icon: Sparkles, label: "Cafe Favourites" },
  { icon: Gift, label: "Catering" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[86vh] w-full flex items-center overflow-hidden bg-cocoa-dark"
    >
      {/* Full-bleed editorial brunch photography */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1.01 }}
        transition={{ duration: 1.3, ease: "easeOut" }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?auto=format&fit=crop&w=2200&q=85"
          alt="Brunch plates, coffee, and cafe table spread at The Pink Cafe Kelmscott"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-cocoa-dark/92 via-cocoa-dark/72 to-pinkbrand-deep/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa-dark/80 via-transparent to-cocoa-dark/35" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8 space-y-6"
          >
            <p className="font-script text-4xl sm:text-5xl text-pinkbrand">
              The Pink Cafe Kelmscott
            </p>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold text-cream leading-[1.04] tracking-tight">
              Good Food. Beautiful Moments. All Day Brunch.
            </h1>

            <p className="text-base sm:text-lg text-cream/90 leading-relaxed max-w-2xl">
              Welcome to The Pink Cafe Kelmscott — a place to enjoy delicious
              brunch favourites, satisfying meals, and a welcoming cafe
              experience.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-pinkbrand text-cocoa-dark text-sm font-bold hover:bg-pinkbrand-blush transition-colors shadow-xl"
              >
                Explore Our Menu
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-cream/15 backdrop-blur-md text-cream border border-cream/35 text-sm font-semibold hover:bg-cream/25 transition-colors"
              >
                Contact the Cafe
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.12 }}
            className="lg:col-span-4"
          >
            <div className="rounded-3xl bg-cream/95 backdrop-blur-md border border-pinkbrand/50 p-6 text-cocoa shadow-2xl space-y-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-pinkbrand-deep font-bold">
                Kelmscott, WA
              </p>
              <div className="space-y-2.5">
                {highlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-pinkbrand-soft border border-pinkbrand/30 text-sm font-semibold text-cocoa"
                    >
                      <Icon className="w-4 h-4 text-pinkbrand-deep shrink-0" />
                      <span>{item.label}</span>
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-cocoa-muted pt-1 border-t border-pinkbrand/25">
                Kitchen closes at 2PM.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}