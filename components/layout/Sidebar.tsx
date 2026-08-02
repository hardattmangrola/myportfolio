"use client";

import Image from "next/image";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { useHash } from "@/hooks/useHash";

export default function Sidebar() {
  const hash = useHash();
  return (
    <aside className="hidden h-full shrink-0 overflow-hidden border-r border-neutral-800 p-6 xl:flex xl:flex-col xl:justify-between 2xl:p-8">
      <div>
        <a
          href="#hero"
          className="mb-4 block text-2xl font-bold tracking-tight text-white transition hover:opacity-80 2xl:text-3xl"
        >
          {PERSONAL_INFO.initials}
        </a>

        <h2 className="text-2xl leading-none font-light text-white 2xl:text-3xl">
          Hi,
        </h2>

        <div className="my-4 w-[120px] overflow-hidden rounded-xl border border-neutral-700 bg-neutral-900/50 2xl:w-[130px]">
          <Image
            src="/me.jpg"
            alt="Hardatt Mangrola"
            width={130}
            height={130}
            className="h-auto w-full object-cover"
            priority
          />
        </div>

        <h2 className="text-2xl leading-tight font-light text-white 2xl:text-3xl">
          I'm
          <br />
          <span className="font-bold text-white">
            {PERSONAL_INFO.shortName}
            <br />
            Mangrola.
          </span>
        </h2>
      </div>

      <div className="mt-6">
        <nav className="space-y-3 font-mono text-sm text-neutral-400">
          {NAV_LINKS.map((link) => {
            const isActive = hash === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`block transition-all hover:translate-x-1 ${
                  isActive ? "font-medium text-blue-500" : "hover:text-white"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <p className="mt-8 font-mono text-xs text-neutral-600">
          © {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.name}
        </p>
      </div>
    </aside>
  );
}
