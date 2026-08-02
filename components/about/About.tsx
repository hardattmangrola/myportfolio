"use client";

import { PERSONAL_INFO } from "@/data/portfolio";
import { User, Code, Terminal, Sparkles } from "lucide-react";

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
          I'm a second-year Computer Science student who enjoys building
          scalable backend systems, solving challenging algorithmic problems,
          and exploring AI integration into everyday tools.
        </p>
        <p className="text-sm text-neutral-400 sm:text-base">
          My focus is on writing maintainable, efficient code using modern web
          stacks and clean architecture principles. Whether it's database
          optimization or crafting responsive user interfaces, I pay attention
          to every detail.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-4">
          <Code className="mb-2 h-5 w-5 text-blue-400" />
          <h3 className="text-sm font-medium text-white">Full-Stack Stack</h3>
          <p className="mt-1 text-xs text-neutral-400">
            Next.js, React, Node, C++
          </p>
        </div>
        <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-4">
          <Terminal className="mb-2 h-5 w-5 text-emerald-400" />
          <h3 className="text-sm font-medium text-white">Problem Solving</h3>
          <p className="mt-1 text-xs text-neutral-400">
            Data Structures & Algorithms
          </p>
        </div>
        <div className="rounded-xl border border-neutral-800/80 bg-neutral-900/40 p-4">
          <Sparkles className="mb-2 h-5 w-5 text-purple-400" />
          <h3 className="text-sm font-medium text-white">Clean Architecture</h3>
          <p className="mt-1 text-xs text-neutral-400">
            SOLID, Modular & Scalable
          </p>
        </div>
      </div>
    </section>
  );
}
