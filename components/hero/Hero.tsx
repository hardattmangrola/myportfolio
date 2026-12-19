"use client";

import { ArrowRight, FileText, Mail } from "lucide-react";
import {
  INTRO_FACTS,
  PERSONAL_INFO,
  SOCIALS,
  type IntroFact,
} from "@/data/portfolio";
import { GitHubCalendar } from "react-github-calendar";

function GitHubIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 98 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        className="transition-colors duration-200 group-hover:fill-[#a855f7] group-hover:stroke-[#a855f7]"
        d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"
      />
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
      <path
        className="transition-colors duration-200 group-hover:fill-[#0A66C2] group-hover:stroke-[#0A66C2]"
        d="M6.94 8.5a1.56 1.56 0 1 0 0-3.12 1.56 1.56 0 0 0 0 3.12Z"
      />
      <path
        className="transition-colors duration-200 group-hover:fill-[#0A66C2] group-hover:stroke-[#0A66C2]"
        d="M5.5 9.8h2.88V18H5.5z"
      />
      <path
        className="transition-colors duration-200 group-hover:fill-[#0A66C2] group-hover:stroke-[#0A66C2]"
        d="M10.7 9.8h2.76v1.14h.04c.38-.72 1.32-1.48 2.72-1.48 2.91 0 3.45 1.92 3.45 4.4V18H17.3v-7.2c0-1.72-.03-3.93-2.39-3.93-2.4 0-2.77 1.87-2.77 3.8V18H10.7z"
      />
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
      <path
        className="transition-colors duration-200 group-hover:fill-[#FF0000] group-hover:stroke-[#FF0000]"
        d="M2.5 17a24.1 24.1 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.6 49.6 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.1 24.1 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.6 49.6 0 0 1-16.2 0A2 2 0 0 1 2.5 17"
      />
      <path
        className="transition-colors duration-200 group-hover:fill-white group-hover:stroke-white"
        d="m10 15 5-3-5-3z"
      />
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
      <path
        className="transition-colors duration-200 group-hover:fill-[#38bdf8] group-hover:stroke-[#38bdf8]"
        d="M18 5h2l-6.4 7.3L21 19h-4.8l-3.7-4.8L7.8 19H5.8l6.9-7.8L3 5h4.9l3.4 4.5L18 5Z"
      />
    </svg>
  );
}

const SOCIAL_HOVER_STYLES: Record<string, string> = {
  email: "hover:border-amber-400/70 hover:bg-amber-400/15 hover:text-amber-400",
  github:
    "hover:border-[#a855f7]/70 hover:bg-[#a855f7]/15 hover:text-[#a855f7]",
  youtube:
    "hover:border-[#FF0000]/70 hover:bg-[#FF0000]/15 hover:text-[#FF0000]",
  linkedin:
    "hover:border-[#0A66C2]/80 hover:bg-[#0A66C2]/15 hover:text-[#0A66C2]",
  x: "hover:border-[#38bdf8]/70 hover:bg-[#38bdf8]/15 hover:text-[#38bdf8]",
};

function IntroFactCard({ fact }: { fact: IntroFact }) {
  return (
    <article
      className="flex min-h-[192px] w-[258px] shrink-0 flex-col justify-between rounded-2xl p-4 text-neutral-950 shadow-[0_12px_30px_-14px_rgba(0,0,0,0.7)] transition-transform duration-300 hover:-translate-y-1 sm:w-[290px] sm:p-5"
      style={{ backgroundColor: fact.bg }}
    >
      <div>
        <p className="font-mono text-[10px] font-medium tracking-wide text-neutral-950/75">
          {fact.index} / {fact.tag}
        </p>
        <h2 className="mt-2 text-base leading-[1.15] font-extrabold tracking-tight text-neutral-950 uppercase sm:text-lg">
          {fact.title}
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-neutral-950/80">
          {fact.description}
        </p>
      </div>

      <div className="mt-4 flex items-end gap-5 border-t border-neutral-950/15 pt-2.5">
        {fact.stats.map((stat) => (
          <div key={stat.label}>
            <p className="text-[10px] font-medium text-neutral-950/70">
              {stat.label}
            </p>
            <p className="mt-0.5 text-sm font-extrabold tracking-tight text-neutral-950">
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </article>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      {/* Status badge */}
      <div className="mb-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5 text-xs text-emerald-400">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500"></span>
          </span>
          <span>Available for internships & roles</span>
        </div>
      </div>

      <h1 className="sr-only">
        {PERSONAL_INFO.name} — {PERSONAL_INFO.role}
      </h1>

      <p className="mb-4 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
        // INTRO
      </p>

      {/* Marquee of Colored Fact Blocks */}
      <div className="hero-tunnel-container relative w-full overflow-hidden py-2">
        <div className="overflow-hidden">
          <div className="hero-marquee-track py-1">
            <div className="flex shrink-0 gap-4 pr-4">
              {INTRO_FACTS.map((fact) => (
                <IntroFactCard key={fact.index} fact={fact} />
              ))}
            </div>
            <div aria-hidden="true" className="flex shrink-0 gap-4 pr-4">
              {INTRO_FACTS.map((fact) => (
                <IntroFactCard key={`${fact.index}-dup`} fact={fact} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="mt-8 flex flex-wrap items-end gap-4">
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
        <div className="ml-auto flex flex-col items-center pt-2 sm:pt-0">
          <div className="mb-1.5 flex flex-col items-center text-neutral-400">
            <span className="font-serif text-base leading-none tracking-wide italic">
              My socials
            </span>
            <svg
              width="32"
              height="24"
              viewBox="0 0 36 28"
              fill="none"
              aria-hidden="true"
              className="mt-0.5 text-neutral-500"
            >
              <path
                d="M12 2C19 7 22 15 20 24"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <path
                d="M15 19.5L20 25L25.5 19.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map((social) => {
              const key = social.platform.toLowerCase();
              const hoverStyle =
                SOCIAL_HOVER_STYLES[key] ??
                "hover:border-neutral-500 hover:text-white";

              const renderIcon = () => {
                switch (key) {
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
                  className={`group flex h-9 w-9 items-center justify-center rounded-full border border-neutral-800 text-neutral-400 transition-all duration-200 ${hoverStyle}`}
                  aria-label={social.platform}
                >
                  {renderIcon()}
                </a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Github Contribution Graph */}
      <div className="mt-12 border-t border-neutral-800/80 pt-8">
        <p className="mb-6 font-mono text-xs tracking-[0.3em] text-neutral-500 uppercase">
          // Github Contributions
        </p>
        <div className="github-calendar w-full">
          <GitHubCalendar
            username="hardattmangrola"
            colorScheme="dark"
            fontSize={12}
            blockSize={11}
            blockMargin={3}
            blockRadius={2}
            showMonthLabels={false}
            showColorLegend={false}
            labels={{
              totalCount: "{{count}} contributions in the last year.",
            }}
          />
        </div>
      </div>
    </section>
  );
}
