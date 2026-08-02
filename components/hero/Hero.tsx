"use client";

import { ArrowRight, FileText, Mail } from "lucide-react";
import { PERSONAL_INFO, SOCIALS } from "@/data/portfolio";
import { GitHubCalendar } from "react-github-calendar";
import VisitorCounter from "./VisitorCounter";

function GitHubIcon({ size = 18 }: { size?: number }) {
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

function LinkedInIcon({ size = 18 }: { size?: number }) {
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

function YouTubeIcon({ size = 18 }: { size?: number }) {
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
      <path d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}

function XIcon({ size = 18 }: { size?: number }) {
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

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      {/* Status + visitor count */}
      <div className="mb-6 flex items-start justify-between gap-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span>Available for internships & roles</span>
        </div>
        <VisitorCounter />
      </div>

      <p className="mb-4 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
        // INTRO
      </p>

      {/* Main Hero Headline */}
      <h1 className="max-w-4xl text-3xl leading-tight font-semibold tracking-tight text-white sm:text-4xl md:text-5xl lg:text-5xl">
        {PERSONAL_INFO.heroTitle}
      </h1>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-black transition-all hover:bg-neutral-200 active:scale-[0.98]"
        >
          View projects
          <ArrowRight size={16} />
        </a>

        <a
          href={PERSONAL_INFO.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 rounded-full border border-neutral-700 bg-neutral-900/50 px-5 py-2.5 text-sm font-medium text-white transition-all hover:border-neutral-500 hover:bg-neutral-800 active:scale-[0.98]"
        >
          <FileText size={16} className="text-neutral-400" />
          Resume
        </a>

        {/* Social Icons */}
        <div className="ml-auto flex items-center gap-3 pt-2 sm:pt-0">
          {SOCIALS.map((social) => {
            const renderIcon = () => {
              switch (social.platform.toLowerCase()) {
                case "github":
                  return <GitHubIcon size={18} />;
                case "youtube":
                  return <YouTubeIcon size={18} />;
                case "linkedin":
                  return <LinkedInIcon size={18} />;
                case "x":
                  return <XIcon size={18} />;
                default:
                  return <Mail size={18} />;
              }
            };

            return (
              <a
                key={social.platform}
                href={social.url}
                target={social.platform !== "Email" ? "_blank" : undefined}
                rel={
                  social.platform !== "Email"
                    ? "noopener noreferrer"
                    : undefined
                }
                className="flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition hover:border-neutral-600 hover:text-white"
                aria-label={social.platform}
              >
                {renderIcon()}
              </a>
            );
          })}
        </div>
      </div>

      {/* Github Contribution Graph */}
      <div className="mt-12 border-t border-neutral-800/80 pt-8">
        <p className="mb-6 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
          // Github Contributions
        </p>
        <div
          className="no-scrollbar flex justify-center overflow-x-auto rounded-2xl border border-neutral-800 bg-neutral-900/20 p-4 sm:p-6"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="min-w-fit">
            <GitHubCalendar
              username="hardattmangrola"
              colorScheme="dark"
              fontSize={12}
              blockSize={11}
              blockMargin={4}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
