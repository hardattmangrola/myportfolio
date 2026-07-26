"use client";

import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";

export default function Sidebar() {
  return (
    <aside className="hidden xl:flex xl:flex-col justify-between border-r border-neutral-800 p-8 2xl:p-10 sticky top-0 h-screen overflow-y-auto">
      <div>
        <a href="#hero" className="mb-10 block text-4xl 2xl:text-5xl font-bold tracking-tight text-white hover:opacity-80 transition">
          {PERSONAL_INFO.initials}
        </a>

        <h2 className="text-4xl 2xl:text-5xl leading-none font-light text-white">
          Hi,
          <br />
          I'm
          <br />
          <span className="font-bold text-white">
            {PERSONAL_INFO.shortName}
            <br />
            Mangrola.
          </span>
        </h2>

        <p className="mt-8 leading-7 text-sm 2xl:text-base text-neutral-400 font-mono">
          Computer Science Student.
          <br />
          Problem Solver.
          <br />
          Tech Enthusiast.
        </p>
      </div>

      <div>
        <nav className="space-y-4 font-mono text-sm text-neutral-400">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className="block transition-all hover:text-white hover:translate-x-1"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="mt-12 text-xs text-neutral-600 font-mono">
          © {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.name}
        </p>
      </div>
    </aside>
  );
}
