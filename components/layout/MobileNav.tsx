"use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { useHash } from "@/hooks/useHash";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const hash = useHash();

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between border-b border-neutral-800 bg-[#0e0e0e]/90 px-5 py-4 backdrop-blur-md xl:hidden">
      <a href="#hero" className="text-2xl font-bold tracking-tight text-white">
        {PERSONAL_INFO.initials}
      </a>

      <button
        onClick={toggleMenu}
        aria-label="Toggle Navigation Menu"
        className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900/80 text-neutral-300 transition hover:border-neutral-700 hover:text-white"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-[65px] z-50 flex flex-col justify-between border-b border-neutral-800 bg-[#0e0e0e]/95 p-6 backdrop-blur-xl transition-all duration-300">
          <nav className="space-y-4">
            <p className="mb-4 font-mono text-xs tracking-widest text-neutral-500 uppercase">
              // NAVIGATION
            </p>
            {NAV_LINKS.map((link) => {
              const isActive = hash === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={closeMenu}
                  className={`flex items-center justify-between rounded-xl border p-3.5 text-base font-medium transition ${
                    isActive
                      ? "border-blue-500/50 bg-blue-500/10 text-blue-400"
                      : "border-neutral-800/50 bg-neutral-900/30 text-neutral-200 hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
                  }`}
                >
                  <span>{link.label}</span>
                  <ArrowUpRight
                    size={16}
                    className={isActive ? "text-blue-400" : "text-neutral-500"}
                  />
                </a>
              );
            })}
          </nav>

          <div className="border-t border-neutral-800 pt-6">
            <p className="text-xs text-neutral-500">
              © {PERSONAL_INFO.copyrightYear} {PERSONAL_INFO.name}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
