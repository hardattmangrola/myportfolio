"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { EXPERIENCES, type Experience } from "@/data/portfolio";

function ExperienceRow({ exp }: { exp: Experience }) {
  const [isExpanded, setIsExpanded] = useState(Boolean(exp.defaultExpanded));
  const isSvgLogo = exp.logo.endsWith(".svg");
  // const tags = [...(exp.technologies ?? []), ...(exp.softSkills ?? [])];

  return (
    <div className="transition-all">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        aria-expanded={isExpanded}
        className={`group flex w-full items-stretch gap-3.5 rounded-xl border p-3.5 text-left transition-all ${
          isExpanded
            ? "border-neutral-600/80 bg-neutral-900/40"
            : "border-transparent bg-transparent hover:border-neutral-800 hover:bg-neutral-900/30"
        }`}
      >
        {/* Left accent bar */}
        <span
          aria-hidden="true"
          className="w-[3px] shrink-0 self-stretch rounded-full"
          style={{ backgroundColor: exp.accentColor }}
        />

        {/* Company / Club Logo */}
        <div
          className={`relative h-11 w-11 shrink-0 self-center overflow-hidden rounded-xl border border-neutral-700/80 bg-white ${
            isSvgLogo ? "p-1.5" : ""
          }`}
        >
          <Image
            src={exp.logo}
            alt={`${exp.company} logo`}
            fill
            className={isSvgLogo ? "object-contain p-1.5" : "object-cover"}
            sizes="44px"
          />
        </div>

        {/* Title, role, period + details toggle */}
        <div className="min-w-0 flex-1">
          <h3 className="text-base leading-snug font-semibold text-white sm:text-[17px]">
            {exp.company}
          </h3>
          <p className="mt-0.5 text-sm text-neutral-300">{exp.role}</p>

          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            {exp.period && (
              <span className="text-neutral-500">
                {exp.period}
                {exp.location ? ` · ${exp.location}` : ""}
              </span>
            )}
            <span className="inline-flex items-center gap-0.5 font-medium text-blue-400 transition group-hover:text-blue-300">
              {isExpanded ? (
                <>
                  <span>Hide details</span>
                  <ChevronDown size={14} />
                </>
              ) : (
                <>
                  <span>View details</span>
                  <ChevronRight size={14} />
                </>
              )}
            </span>
          </div>
        </div>
      </button>

      {/* Expanded Details */}
      {isExpanded && (
        <div className="px-4 pt-4 pb-2 sm:pl-6">
          <ul className="space-y-3">
            {exp.bullets.map((bullet) => (
              <li
                key={bullet}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-neutral-400"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* {tags.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-blue-900/50 bg-blue-950/30 px-2.5 py-0.5 font-mono text-[10px] text-blue-300/80"
                >
                  {tag}
                </span>
              ))}
            </div>
          )} */}

          {exp.links && exp.links.length > 0 && (
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              {exp.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    link.primary
                      ? "inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-medium text-white transition hover:bg-blue-500"
                      : "inline-flex items-center gap-1.5 rounded-full border border-neutral-700 bg-neutral-900/70 px-3.5 py-1.5 text-xs font-medium text-neutral-200 transition hover:border-neutral-500 hover:bg-neutral-800 hover:text-white"
                  }
                >
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function Experience() {
  const workExperiences = EXPERIENCES.filter((e) => e.category === "work");
  const clubExperiences = EXPERIENCES.filter((e) => e.category === "club");

  return (
    <section
      id="experience"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <div className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
        <Briefcase size={14} />
        <span>// EXPERIENCE</span>
      </div>

      <h2 className="mb-3 font-serif text-3xl font-light tracking-tight text-white sm:text-4xl">
        Work & Leadership
      </h2>
      <p className="mb-10 max-w-2xl text-sm text-neutral-400">
        Internships, on-campus leadership, and the teams I&apos;ve helped build.
      </p>

      <div className="space-y-10">
        <div>
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
            // Work Experience
          </p>
          <div className="space-y-3">
            {workExperiences.map((exp) => (
              <ExperienceRow key={`${exp.company}-${exp.role}`} exp={exp} />
            ))}
          </div>
        </div>

        <div>
          <p className="mb-4 font-mono text-[11px] tracking-[0.2em] text-neutral-500 uppercase">
            // Clubs & Leadership
          </p>
          <div className="space-y-3">
            {clubExperiences.map((exp) => (
              <ExperienceRow key={`${exp.company}-${exp.role}`} exp={exp} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
