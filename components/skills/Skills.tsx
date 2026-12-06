"use client";

import { useState } from "react";
import {
  SKILL_FILTERS,
  SKILLS_LIST,
  type SkillCategory,
} from "@/data/portfolio";

function SkillIcon({
  slug,
  iconUrl,
  name,
}: {
  slug?: string;
  iconUrl?: string;
  name: string;
}) {
  const [failed, setFailed] = useState(false);
  const src = iconUrl ?? (slug ? `https://cdn.simpleicons.org/${slug}` : null);

  if (!src || failed) {
    return (
      <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded bg-neutral-800 text-[9px] font-bold text-neutral-400 uppercase">
        {name.charAt(0)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      width={16}
      height={16}
      className="h-4 w-4 shrink-0 object-contain"
      onError={() => setFailed(true)}
    />
  );
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState<"all" | SkillCategory>(
    "all"
  );

  const filteredSkills =
    activeFilter === "all"
      ? SKILLS_LIST
      : SKILLS_LIST.filter((skill) => skill.category === activeFilter);

  return (
    <section
      id="skills"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <div className="mb-8 flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-3xl font-light tracking-tight text-white sm:text-4xl">
          Skills & Technologies
        </h2>
        <span className="shrink-0 font-mono text-sm text-neutral-500">
          (05)
        </span>
      </div>

      <div className="mb-8 flex flex-wrap items-center gap-2">
        {SKILL_FILTERS.map((filter) => {
          const isActive = activeFilter === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActiveFilter(filter.id)}
              className={`rounded-full border px-4 py-1.5 font-mono text-xs transition ${
                isActive
                  ? "border-white bg-white text-black"
                  : "border-neutral-700 bg-transparent text-neutral-300 hover:border-neutral-500 hover:text-white"
              }`}
            >
              {filter.label}
            </button>
          );
        })}

        <span className="ml-auto hidden font-mono text-[11px] text-neutral-600 sm:inline">
          ( click to filter )
        </span>
      </div>

      <div className="flex flex-wrap gap-3">
        {filteredSkills.map((skill) => (
          <div
            key={skill.name}
            className="flex items-center gap-2.5 rounded-full border border-dashed border-neutral-700/80 bg-neutral-900/30 px-4 py-2 transition hover:border-neutral-500 hover:bg-neutral-900/60"
          >
            <SkillIcon
              slug={skill.icon}
              iconUrl={skill.iconUrl}
              name={skill.name}
            />
            <span className="font-mono text-sm text-neutral-200">
              {skill.name}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
