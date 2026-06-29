"use client";

import SectionWrapper from "./SectionWrapper";

export default function Footer() {
  return (
    <SectionWrapper className="relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2 text-xl font-heading tracking-widest mb-4">
              <span className="text-ember text-2xl">🏋️</span>
              IRONFORGE
            </div>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              Elite training. Real results. No excuses. Forge your best self at
              Algiers&apos; premium urban gym.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {["Programs", "Trainers", "Pricing", "Join Now"].map(
                (item) => (
                  <li key={item}>
                    <a
                      href={`#${item.toLowerCase().replace(" ", "")}`}
                      className="text-white/40 hover:text-ember text-sm transition-colors"
                    >
                      {item}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Contact
            </h4>
            <ul className="space-y-2 text-white/40 text-sm">
              <li>42 Rue Didouche Mourad</li>
              <li>Algiers, Algeria</li>
              <li>+213 770 12 34 56</li>
              <li>info@ironforge.dz</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider mb-4">
              Hours
            </h4>
            <ul className="space-y-2 text-white/40 text-sm">
              <li>Mon – Fri: 6AM – 11PM</li>
              <li>Saturday: 7AM – 10PM</li>
              <li>Sunday: 8AM – 8PM</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-xs">
            &copy; {new Date().getFullYear()} IronForge. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Instagram", "Facebook", "YouTube", "TikTok"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-white/30 hover:text-ember text-xs uppercase tracking-wider transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
