"use client";

import { SERVICES } from "@/data/portfolio";

export default function Services() {
  return (
    <section
      id="services"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <p className="mb-6 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
        // WHAT I DO
      </p>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {SERVICES.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-neutral-800 bg-neutral-900/30 p-6 transition-all duration-300 hover:border-neutral-600 hover:bg-neutral-900/60"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-white transition-colors group-hover:border-neutral-700 group-hover:text-blue-400">
                <Icon size={24} />
              </div>

              <h3 className="mt-5 text-lg font-medium text-white">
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
