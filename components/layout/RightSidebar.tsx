"use client";

import { SOCIALS } from "@/data/portfolio";
import { Mail } from "lucide-react";

function GitHubIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M9 19c-4.3 1.3-4.3-2.5-6-3" />
      <path d="M15 22v-3.9a3.2 3.2 0 0 0-.9-2.5c3-.3 6.2-1.4 6.2-6.4a4.9 4.9 0 0 0-1.3-3.4 4.5 4.5 0 0 0-.1-3.3s-1.1-.3-3.5 1.3a12 12 0 0 0-6.3 0C6.1 2.2 5 2.5 5 2.5a4.5 4.5 0 0 0-.1 3.3 4.9 4.9 0 0 0-1.3 3.4c0 5 3.2 6.1 6.2 6.4a3.2 3.2 0 0 0-.9 2.5V22" />
    </svg>
  );
}

function LinkedInIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6.94 8.5a1.56 1.56 0 1 0 0-3.12 1.56 1.56 0 0 0 0 3.12Z" />
      <path d="M5.5 9.8h2.88V18H5.5z" />
      <path d="M10.7 9.8h2.76v1.14h.04c.38-.72 1.32-1.48 2.72-1.48 2.91 0 3.45 1.92 3.45 4.4V18H17.3v-7.2c0-1.72-.03-3.93-2.39-3.93-2.4 0-2.77 1.87-2.77 3.8V18H10.7z" />
    </svg>
  );
}

function XIcon({ size = 22 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 5h2l-6.4 7.3L21 19h-4.8l-3.7-4.8L7.8 19H5.8l6.9-7.8L3 5h4.9l3.4 4.5L18 5Z" />
    </svg>
  );
}

const getSocialIcon = (platform: string) => {
  switch (platform.toLowerCase()) {
    case "github":
      return GitHubIcon;
    case "linkedin":
      return LinkedInIcon;
    case "twitter":
    case "x":
      return XIcon;
    case "email":
    default:
      return Mail;
  }
};

export default function RightSidebar({
  isMobile = false,
}: {
  isMobile?: boolean;
}) {
  return (
    <aside
      className={`${
        isMobile
          ? "block border-t border-neutral-800 p-6 sm:p-8 xl:hidden"
          : "hidden h-full shrink-0 overflow-hidden border-l border-neutral-800 p-6 sm:p-8 xl:flex xl:flex-col xl:justify-center 2xl:p-10"
      }`}
    >
      {/* Contact Section */}
      <section id="contact">
        <p className="mb-4 font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
          // CONTACT
        </p>
        <p className="mb-4 text-sm leading-relaxed text-neutral-400">
          Open to tech internships, software engineering roles, and open source
          collaboration.
        </p>
        <div className="flex flex-wrap items-center gap-3">
          {SOCIALS.map((social) => {
            const Icon = getSocialIcon(social.platform);
            return (
              <a
                key={social.platform}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-neutral-700 bg-neutral-900 text-neutral-400 transition hover:border-neutral-500 hover:bg-neutral-800 hover:text-white"
                title={social.platform}
              >
                <Icon size={22} />
              </a>
            );
          })}
        </div>
      </section>
    </aside>
  );
}
