"use client";

import { ExternalLink, Globe } from "lucide-react";

const GithubIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

type Props = {
  title: string;
  description: string;
  date: string;
  tags?: string[];
  image?: string;
  github?: string;
  live?: string;
};

export default function ProjectCard({
  title,
  description,
  date,
  tags = [],
  image,
  github,
  live,
}: Props) {
  return (
    <div className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/20 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600 hover:bg-neutral-900/50">
      <div className="relative h-44 w-full bg-neutral-800 sm:h-48">
        {image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover opacity-85 transition-opacity group-hover:opacity-100"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-neutral-800 to-neutral-900 text-neutral-600">
            <ExternalLink size={40} className="opacity-30" />
          </div>
        )}
      </div>

      <div className="flex flex-grow flex-col p-5">
        <div className="mb-2 flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white transition-colors sm:text-xl">
              {title}
            </h3>
            <p className="mt-0.5 font-mono text-[10px] tracking-wide text-neutral-500 uppercase">
              {date}
            </p>
          </div>
          {live && (
            <div className="flex shrink-0 items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-green-500"></span>
              </span>
              <span className="font-mono text-xs text-green-500">Live</span>
            </div>
          )}
        </div>

        <p className="mb-5 flex-grow text-sm leading-relaxed text-neutral-400">
          {description}
        </p>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-neutral-800/60 pt-4">
          <div className="flex flex-1 flex-wrap gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-blue-900/50 bg-blue-950/30 px-2 py-0.5 font-mono text-[10px] text-blue-300/80"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition hover:text-white"
                aria-label={`${title} live demo`}
              >
                <Globe size={18} />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-500 transition hover:text-white"
                aria-label={`${title} GitHub repository`}
              >
                <GithubIcon size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
