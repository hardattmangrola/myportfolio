"use client";

import { EXPERIENCES, SKILLS } from "@/data/portfolio";
import { Briefcase, Wrench } from "lucide-react";

export default function RightSidebar({ isMobile = false }: { isMobile?: boolean }) {
  return (
    <aside
      className={`p-6 sm:p-8 xl:p-10 ${
        isMobile
          ? "block xl:hidden border-t border-neutral-800"
          : "hidden xl:block border-l border-neutral-800 sticky top-0 h-screen overflow-y-auto"
      }`}
    >
      {/* Experience Section */}
      <section id="experience">
        <div className="flex items-center gap-2 mb-6 text-xs font-mono tracking-[0.2em] text-neutral-500 uppercase">
          <Briefcase size={14} />
          <span>// EXPERIENCE</span>
        </div>

        <div className="space-y-6">
          {EXPERIENCES.map((exp) => (
            <div key={exp.company} className="rounded-xl border border-neutral-800/60 bg-neutral-900/30 p-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white text-base">{exp.role}</h3>
                <span className="text-xs font-mono text-neutral-500">{exp.period}</span>
              </div>
              <p className="text-sm text-neutral-400 mt-1">{exp.company}</p>
              <p className="text-xs text-neutral-500 mt-2 leading-relaxed">{exp.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="mt-12">
        <div className="flex items-center gap-2 mb-6 text-xs font-mono tracking-[0.2em] text-neutral-500 uppercase">
          <Wrench size={14} />
          <span>// SKILLS</span>
        </div>

        <div className="space-y-4">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="group">
              <div className="flex justify-between text-sm">
                <span className="text-neutral-300 font-medium">{skill.name}</span>
                <span className="text-neutral-500 font-mono text-xs">{skill.percentage}%</span>
              </div>

              <div className="mt-2 h-[4px] w-full rounded-full bg-neutral-800/80 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-white transition-all duration-700 ease-out"
                  style={{ width: `${skill.percentage}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="mt-12 pt-8 border-t border-neutral-800/80">
        <p className="text-xs font-mono tracking-[0.2em] text-neutral-500 uppercase mb-4">
          // CONTACT
        </p>
        <p className="text-sm text-neutral-400 mb-4 leading-relaxed">
          Open to tech internships, software engineering roles, and open source collaboration.
        </p>
        <a
          href="mailto:hello@hardatt.dev"
          className="inline-flex w-full items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          Send Message →
        </a>
      </section>
    </aside>
  );
}
