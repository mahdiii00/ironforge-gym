"use client";

import SectionWrapper from "./SectionWrapper";

const trainers = [
  {
    initials: "AK",
    name: "Alex K.",
    specialty: "Strength Coach",
    years: 8,
    gradient: "from-amber-500 to-rose-500",
  },
  {
    initials: "SM",
    name: "Sara M.",
    specialty: "HIIT Specialist",
    years: 5,
    gradient: "from-emerald-500 to-cyan-500",
  },
  {
    initials: "OT",
    name: "Omar T.",
    specialty: "Boxing Coach",
    years: 10,
    gradient: "from-ember to-orange-500",
  },
];

export default function Trainers() {
  return (
    <SectionWrapper id="trainers" className="relative py-28">
      <div className="section-divider absolute inset-0 bg-steel/20" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-ember text-sm tracking-[0.3em] uppercase font-medium">
            Meet The Team
          </span>
          <h2 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl">
            ELITE <span className="text-gradient">TRAINERS</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto">
            World-class coaches dedicated to your transformation.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {trainers.map((trainer) => (
            <div
              key={trainer.name}
              className="glow-border rounded-2xl p-8 bg-steel/50 text-center group hover:bg-steel/80 transition-all duration-500"
            >
              <div
                className={`w-24 h-24 mx-auto rounded-full bg-gradient-to-br ${trainer.gradient} flex items-center justify-center text-2xl font-bold shadow-lg mb-6`}
              >
                {trainer.initials}
              </div>
              <h3 className="text-xl font-bold">{trainer.name}</h3>
              <p className="text-ember text-sm font-medium mt-1">
                {trainer.specialty}
              </p>
              <p className="text-white/40 text-sm mt-3">
                {trainer.years} years of experience
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
