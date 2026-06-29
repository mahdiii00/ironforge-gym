"use client";

import SectionWrapper from "./SectionWrapper";

const testimonials = [
  {
    quote:
      "IronForge changed my life. In six months I lost 15kg and gained confidence I never knew I had. The trainers actually care.",
    name: "Yasmine B.",
    role: "Member since 2024",
  },
  {
    quote:
      "Best gym in Algiers. The HIIT classes are brutal but worth it. Sara pushes you to limits you didn't know you had.",
    name: "Rayan K.",
    role: "Member since 2023",
  },
  {
    quote:
      "Started boxing here with no experience. Coach Omar is a legend. Now I'm prepping for my first amateur fight.",
    name: "Mehdi A.",
    role: "Member since 2025",
  },
];

export default function Testimonials() {
  return (
    <SectionWrapper className="relative py-28">
      <div className="section-divider-reverse absolute inset-0 bg-steel/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-ember text-sm tracking-[0.3em] uppercase font-medium">
            Testimonials
          </span>
          <h2 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl">
            MEMBER <span className="text-gradient">RESULTS</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto">
            Real stories from real IronForge members.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="glow-border rounded-2xl p-8 bg-steel/50 hover:bg-steel/80 transition-all duration-500"
            >
              <div className="text-5xl font-heading leading-none text-ember/30 mb-4 select-none">
                &ldquo;
              </div>
              <p className="text-white/70 text-sm leading-relaxed mb-6">
                {t.quote}
              </p>
              <div className="border-t border-white/10 pt-4">
                <div className="font-bold text-sm">{t.name}</div>
                <div className="text-white/40 text-xs mt-0.5">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
