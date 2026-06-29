"use client";

import SectionWrapper from "./SectionWrapper";

const programs = [
  {
    icon: "💪",
    name: "Strength Training",
    description:
      "Build raw power with compound lifts, progressive overload, and expert coaching.",
  },
  {
    icon: "🔥",
    name: "HIIT & Cardio",
    description:
      "Incinerate calories and boost endurance with high-intensity interval sessions.",
  },
  {
    icon: "🧘",
    name: "Mobility & Recovery",
    description:
      "Move better, recover faster, and prevent injury with dedicated recovery work.",
  },
  {
    icon: "🥊",
    name: "Boxing & Combat",
    description:
      "Channel your intensity with boxing drills, pad work, and combat conditioning.",
  },
];

export default function Programs() {
  return (
    <SectionWrapper id="programs" className="relative py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-iron via-steel/30 to-iron" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-ember text-sm tracking-[0.3em] uppercase font-medium">
            What We Offer
          </span>
          <h2 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl">
            TRAINING <span className="text-gradient">PROGRAMS</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto">
            Four pillars. One purpose: forge a stronger you.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {programs.map((program, i) => (
            <div
              key={program.name}
              className="group glow-border rounded-2xl p-8 bg-steel/50 hover:bg-steel/80 transition-all duration-500"
            >
              <div className="text-4xl mb-6">{program.icon}</div>
              <h3 className="text-lg font-bold mb-3">{program.name}</h3>
              <p className="text-white/50 text-sm leading-relaxed mb-6">
                {program.description}
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-2 text-ember text-sm font-medium hover:gap-3 transition-all"
              >
                Learn More &rarr;
              </a>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
