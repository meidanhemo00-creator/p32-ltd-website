import type { CSSProperties } from "react";
import { experience } from "@/lib/content";

// Credibility beat: who built it, and where it has operated. Dark, editorial,
// numbered -- the proof that sits between the people (Team) and the close.
// Mirrors the investor deck's "Experience & Reach" slide.
export function Experience() {
  return (
    <section id="experience" className="p32-section bg-p32-black text-p32-white">
      <div className="p32-container">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-p32-signal md:text-sm">
          {experience.label}
        </p>

        <div className="mt-12 md:mt-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-p32-gray-600">
            {experience.experienceLabel}
          </p>
          <ol className="mt-6 border-t border-p32-gray-700">
            {experience.points.map((point, i) => (
              <li
                key={point}
                data-reveal="up"
                style={{ "--reveal-index": i } as CSSProperties}
                className="grid gap-3 border-b border-p32-gray-700 py-6 md:grid-cols-12 md:gap-10 md:py-8"
              >
                <span className="font-mono text-sm leading-[1.6] text-p32-signal md:col-span-1">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-balance text-lg font-medium leading-snug tracking-[-0.01em] md:col-span-11 md:text-2xl">
                  {point}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-16 md:mt-24" data-reveal="up">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-p32-gray-600">
            {experience.reachLabel}
          </p>
          <div className="mt-6 flex items-end gap-5">
            <span className="font-display text-7xl font-medium leading-[0.9] tracking-tight md:text-8xl">
              {experience.reachNumber}
            </span>
            <span className="mb-2 text-base text-p32-gray-300 md:mb-3 md:text-lg">
              {experience.reachCaption}
            </span>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-4">
            {experience.regions.map((region) => (
              <li
                key={region}
                className="border-t border-p32-gray-700 pt-3 font-mono text-sm text-p32-gray-300"
              >
                {region}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
