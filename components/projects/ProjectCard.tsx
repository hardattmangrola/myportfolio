"use client";

import { LucideIcon, ExternalLink, Globe } from "lucide-react";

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
  Icon: LucideIcon;
  tags?: string[];
  image?: string;
  github?: string;
  live?: string;
};

export default function ProjectCard({ title, description, Icon, tags = ["Next.js", "TypeScript"], image, github, live }: Props) {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/20 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600 hover:bg-neutral-900/50 overflow-hidden">
      {/* Top Image Placeholder */}
      <div className="h-48 w-full bg-neutral-800 relative">
        {image ? (
           // eslint-disable-next-line @next/next/no-img-element
          <img src={image} alt={title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-600 bg-gradient-to-br from-neutral-800 to-neutral-900">
             <Icon size={48} className="opacity-30" />
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl font-bold text-white transition-colors">
            {title}
          </h3>
          {live && (
            <div className="flex items-center gap-2">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono text-green-500">Live</span>
            </div>
          )}
        </div>

        <p className="text-sm leading-relaxed text-neutral-400 mb-6 flex-grow">
          {description}
        </p>

        <div className="flex items-end justify-between pt-4 border-t border-neutral-800/60 mt-auto">
          <div className="flex flex-wrap gap-2 flex-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-neutral-800 bg-neutral-900/80 px-2 py-1 text-xs text-neutral-400 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-3 ml-4">
            {live && (
              <a href={live} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition">
                <Globe size={18} />
              </a>
            )}
            {github && (
              <a href={github} target="_blank" rel="noopener noreferrer" className="text-neutral-500 hover:text-white transition">
                <GithubIcon size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

