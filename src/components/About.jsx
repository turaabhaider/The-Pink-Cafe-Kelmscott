import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6"
        >
          <div className="rounded-[2rem] overflow-hidden border border-pinkbrand/40 shadow-md aspect-[4/3]">
            <img
              src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1400&q=80"
              alt="Welcoming interior at The Pink Cafe Kelmscott"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 18 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-6 space-y-5"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-pinkbrand-deep">
            About the Cafe
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold text-cocoa leading-tight">
            A Little Place for Something Delicious.
          </h2>
          <p className="text-cocoa/85 leading-relaxed">
            The Pink Cafe Kelmscott is a welcoming local spot for brunch
            favourites, burgers, salads, and other satisfying meals prepared to
            order.
          </p>
          <p className="text-cocoa/85 leading-relaxed">
            Whether you are stopping in for a relaxed morning plate or
            organising food for a gathering, our focus is on fresh dishes and
            friendly service.
          </p>
        </motion.div>
      </div>
    </section>
  );
}