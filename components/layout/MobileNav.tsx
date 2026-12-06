"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X, ArrowUpRight, ArrowLeft } from "lucide-react";
import { NAV_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { useHash } from "@/hooks/useHash";

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const hash = useHash();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen((prev) => !prev);
  const closeMenu = () => setIsOpen(false);

  const menuOverlay =
    mounted && isOpen
      ? createPortal(
          <div
            className="fixed inset-0 z-[9998] xl:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
          >
            {/* Solid scrim — fully hides page content behind */}
            <div
              className="absolute inset-0 bg-[#09090b]"
              onClick={closeMenu}
              aria-hidden="true"
            />

            {/* Glass panel */}
            <div className="absolute inset-0 bg-[#0e0e0e] backdrop-blur-3xl" />

            <div className="relative flex h-full flex-col">
              {/* Overlay top bar with Back and Close buttons */}
              <div className="flex shrink-0 items-center justify-between border-b border-neutral-800 bg-[#0e0e0e] px-5 py-4">
                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Go back"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900 px-3 font-mono text-xs text-neutral-300 transition hover:border-neutral-700 hover:text-white"
                >
                  <ArrowLeft size={16} />
                  <span>Back</span>
                </button>

                <button
                  type="button"
                  onClick={closeMenu}
                  aria-label="Close Navigation Menu"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 transition hover:border-neutral-700 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex flex-1 flex-col justify-between overflow-y-auto px-6 py-8">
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
                            : "border-neutral-800 bg-neutral-900/80 text-neutral-200 hover:border-neutral-700 hover:bg-neutral-900 hover:text-white"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight
                          size={16}
                          className={
                            isActive ? "text-blue-400" : "text-neutral-500"
                          }
                        />
                      </a>
                    );
                  })}
                </nav>

                <div className="mt-8 border-t border-neutral-800 pt-6">
                  <p className="font-mono text-xs text-neutral-500">
                    Built with ❤️, ☕, and countless commits.
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <>
      <header
        className={`sticky top-0 flex items-center justify-between border-b border-neutral-800 bg-[#0e0e0e] px-5 py-4 xl:hidden ${
          isOpen ? "z-[9999]" : "z-40"
        }`}
      >
        <a
          href="#hero"
          onClick={closeMenu}
          className="text-2xl font-bold tracking-tight text-white"
        >
          {PERSONAL_INFO.initials}
        </a>

        <button
          onClick={toggleMenu}
          aria-label="Toggle Navigation Menu"
          aria-expanded={isOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-neutral-800 bg-neutral-900 text-neutral-300 transition hover:border-neutral-700 hover:text-white"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      {menuOverlay}
    </>
  );
}
