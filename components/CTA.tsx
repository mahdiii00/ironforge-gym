"use client";

import SectionWrapper from "./SectionWrapper";

export default function CTA() {
  return (
    <SectionWrapper id="cta" className="relative py-28">
      <div className="absolute inset-0 bg-gradient-to-r from-ember/10 via-ember/5 to-ember/10" />
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-ember/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <h2 className="font-heading text-5xl sm:text-6xl md:text-7xl leading-tight mb-8">
          READY TO <span className="text-gradient">START?</span>
        </h2>
        <p className="text-white/60 text-lg mb-10 max-w-md mx-auto">
          Your first session is on us. Come feel the IronForge difference.
        </p>
        <a
          href="#"
          className="inline-flex items-center gap-3 px-10 py-4 bg-ember hover:bg-ember-dark text-white font-bold rounded-full transition-all text-base tracking-wider uppercase shadow-xl shadow-ember/20 hover:shadow-2xl hover:shadow-ember/30"
        >
          Join IronForge Today &rarr;
        </a>
      </div>
    </SectionWrapper>
  );
}
