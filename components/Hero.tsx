"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import AnimatedCounter from "./AnimatedCounter";

const stats = [
  { label: "Members", end: 500, suffix: "+" },
  { label: "Programs", end: 20, suffix: "+" },
  { label: "Rating", end: 5, suffix: "★" },
];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-ember/5 via-transparent to-iron z-0" />
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-ember/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-ember/5 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-24 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="inline-block text-ember text-sm tracking-[0.3em] uppercase mb-6 font-medium">
            Premium Urban Gym
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-heading text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none"
        >
          <span className="block">FORGE YOUR</span>
          <span className="block text-gradient">BEST SELF.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-6 text-lg sm:text-xl text-white/60 max-w-xl mx-auto"
        >
          Elite training. Real results. No excuses.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#cta"
            className="px-8 py-3.5 bg-ember hover:bg-ember-dark text-white font-semibold rounded-full transition-all hover:shadow-lg hover:shadow-ember/25 text-sm tracking-wider uppercase"
          >
            Start Training &rarr;
          </a>
          <a
            href="#programs"
            className="px-8 py-3.5 border border-white/20 hover:border-ember/50 text-white/80 hover:text-white rounded-full transition-all text-sm tracking-wider uppercase"
          >
            See Programs
          </a>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 1.0 }}
          className="mt-20 grid grid-cols-3 gap-8 max-w-lg mx-auto"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl sm:text-4xl font-heading text-ember">
                <AnimatedCounter end={stat.end} suffix={stat.suffix} />
              </div>
              <div className="text-xs sm:text-sm text-white/50 mt-1 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-iron to-transparent z-10" />
    </section>
  );
}
