"use client";

import { PROJECTS } from "@/data/portfolio";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <div className="mb-8 flex items-center justify-between">
        <p className="font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
          // FEATURED PROJECTS
        </p>

        <a
          href="https://github.com/hardattmangrola"
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-xs text-blue-400 transition hover:underline"
        >
          View All on GitHub →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {PROJECTS.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            date={project.date}
            tags={project.tags}
            image={project.image}
            github={project.github}
            live={project.live}
          />
        ))}
      </div>
    </section>
  );
}
