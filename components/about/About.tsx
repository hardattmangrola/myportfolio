"use client";

import { SERVICES } from "@/data/portfolio";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <p className="mb-6 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
        // ABOUT ME
      </p>

      <h2 className="mb-6 text-2xl font-medium tracking-tight text-white sm:text-3xl">
        Passionate about crafting clean systems & intuitive software.
      </h2>

      <div className="space-y-4 text-base leading-relaxed text-neutral-300 sm:text-lg sm:leading-8">
        <p>
          I&apos;m a final-year Computer Science student who enjoys building
          scalable backend systems, solving challenging algorithmic problems,
          and exploring AI integration into everyday tools.
        </p>
        <p className="text-sm text-neutral-400 sm:text-base">
          My focus is on writing maintainable, efficient code using modern web
          stacks and clean architecture principles. Whether it&apos;s database
          optimization or crafting responsive user interfaces, I pay attention
          to every detail.
        </p>
      </div>

      <p className="mt-10 mb-6 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
        // WHAT I DO
      </p>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-neutral-800 bg-neutral-900/30 p-5 transition-all duration-300 hover:border-neutral-600 hover:bg-neutral-900/60"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-white transition-colors group-hover:border-neutral-700 group-hover:text-blue-400">
                <Icon size={22} />
              </div>

              <h3 className="mt-4 text-base font-medium text-white">
                {item.title}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
