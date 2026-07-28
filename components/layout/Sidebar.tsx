"use client";

import Image from "next/image";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { useHash } from "@/hooks/useHash";

export default function Sidebar() {
  const hash = useHash();
  return (
    <aside className="hidden xl:flex xl:flex-col justify-between border-r border-neutral-800 p-8 2xl:p-10 sticky top-0 h-screen overflow-y-auto no-scrollbar">
      <div>
        <a href="#hero" className="mb-8 block text-4xl 2xl:text-5xl font-bold tracking-tight text-white hover:opacity-80 transition">
          {PERSONAL_INFO.initials}
        </a>

        <h2 className="text-4xl 2xl:text-5xl leading-none font-light text-white">
          Hi,
        </h2>

        <div className="my-6 rounded-2xl border border-neutral-700 overflow-hidden bg-neutral-900/50 w-[180px]">
          <Image
            src="/me.jpg"
            alt="Hardatt Mangrola"
            width={180}
            height={180}
            className="w-full h-auto object-cover"
            priority
          />
        </div>

        <h2 className="text-4xl 2xl:text-5xl leading-none font-light text-white">
          I'm
          <br />
          <span className="font-bold text-white">
            {PERSONAL_INFO.shortName}
            <br />
            Mangrola.
          </span>
        </h2>
      </div>

      <div>
        <nav className="space-y-4 font-mono text-sm text-neutral-400">
          {NAV_LINKS.map((link) => {
            const isActive = hash === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`block transition-all hover:translate-x-1 ${
                  isActive ? "text-blue-500 font-medium" : "hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <p className="mt-12 text-xs text-neutral-600 font-mono">
          © {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.name}
        </p>
      </div>
    </aside>
  );
}
