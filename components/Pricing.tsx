"use client";

import SectionWrapper from "./SectionWrapper";

const plans = [
  {
    name: "Starter",
    price: "2,500",
    period: "DA/month",
    desc: "Gym access, locker",
    popular: false,
    features: [
      "Full gym access",
      "Locker & shower",
      "Basic equipment",
      "Open hours access",
    ],
  },
  {
    name: "Pro",
    price: "4,500",
    period: "DA/month",
    desc: "All classes, personal program",
    popular: true,
    features: [
      "Everything in Starter",
      "Unlimited classes",
      "Personal program",
      "Nutrition guide",
      "Priority support",
    ],
  },
  {
    name: "Elite",
    price: "7,000",
    period: "DA/month",
    desc: "Everything + personal trainer",
    popular: false,
    features: [
      "Everything in Pro",
      "1-on-1 personal trainer",
      "Custom meal plan",
      "Monthly body scan",
      "VIP locker & towel",
    ],
  },
];

export default function Pricing() {
  return (
    <SectionWrapper id="pricing" className="relative py-28">
      <div className="absolute inset-0 bg-gradient-to-b from-iron via-steel/20 to-iron" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-ember text-sm tracking-[0.3em] uppercase font-medium">
            Investment
          </span>
          <h2 className="mt-4 font-heading text-4xl sm:text-5xl md:text-6xl">
            CHOOSE YOUR <span className="text-gradient">PLAN</span>
          </h2>
          <p className="mt-4 text-white/50 max-w-lg mx-auto">
            No hidden fees. Cancel anytime.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto items-start">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative glow-border rounded-2xl p-8 transition-all duration-500 ${
                plan.popular
                  ? "bg-steel/80 border-ember/40 scale-105 md:scale-110"
                  : "bg-steel/50 hover:bg-steel/80"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-ember text-white text-xs font-bold rounded-full uppercase tracking-wider">
                  Most Popular
                </span>
              )}

              <div className="text-center mb-8">
                <h3 className="text-lg font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-heading text-ember">
                    {plan.price}
                  </span>
                  <span className="text-white/40 text-sm">{plan.period}</span>
                </div>
                <p className="text-white/40 text-sm mt-2">{plan.desc}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-3 text-sm text-white/70"
                  >
                    <span className="text-ember shrink-0">&#10003;</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#cta"
                className={`block text-center py-3 rounded-xl font-semibold text-sm tracking-wider uppercase transition-all ${
                  plan.popular
                    ? "bg-ember hover:bg-ember-dark text-white shadow-lg shadow-ember/20"
                    : "border border-white/20 hover:border-ember/50 text-white/80 hover:text-white"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
