import React, { useState, useEffect } from "react";
import { Coffee, Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Catering", href: "#catering" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-cocoa-dark/95 backdrop-blur-lg shadow-lg border-b border-pinkbrand/30 text-cream"
          : "bg-cream/85 backdrop-blur-md border-b border-pinkbrand/35 text-cocoa"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        <a href="#home" className="flex items-center gap-3 shrink-0">
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
              scrolled
                ? "bg-pinkbrand text-cocoa-dark"
                : "bg-pinkbrand-soft border border-pinkbrand/60 text-pinkbrand-deep"
            }`}
          >
            <Coffee className="w-5 h-5" />
          </div>
          <div className="leading-none">
            <span className="block font-serif text-lg font-bold tracking-tight">
              The Pink Cafe
            </span>
            <span
              className={`block text-[10px] uppercase tracking-[0.26em] font-semibold mt-1 ${
                scrolled ? "text-pinkbrand" : "text-pinkbrand-deep"
              }`}
            >
              Kelmscott
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          {links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className={`text-xs uppercase tracking-[0.14em] font-semibold transition-colors ${
                scrolled
                  ? "text-cream/85 hover:text-pinkbrand"
                  : "text-cocoa/80 hover:text-pinkbrand-deep"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex shrink-0">
          <a
            href="#menu"
            className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.12em] font-bold transition-all ${
              scrolled
                ? "bg-pinkbrand text-cocoa-dark hover:bg-pinkbrand-blush"
                : "bg-cocoa text-cream hover:bg-pinkbrand-deep"
            }`}
          >
            Explore Our Menu
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className={`lg:hidden p-2.5 rounded-xl border transition-colors ${
            scrolled
              ? "bg-white/10 border-pinkbrand/30 text-cream"
              : "bg-white border-pinkbrand/40 text-cocoa"
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden bg-cream text-cocoa border-t border-pinkbrand/30"
          >
            <div className="px-4 py-5 space-y-1.5">
              {links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-pinkbrand-soft"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-3">
                <a
                  href="#menu"
                  onClick={() => setOpen(false)}
                  className="block w-full text-center px-5 py-3 rounded-full bg-cocoa text-cream text-sm font-semibold"
                >
                  Explore Our Menu
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}