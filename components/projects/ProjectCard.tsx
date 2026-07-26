"use client";

import { LucideIcon, ExternalLink } from "lucide-react";

type Props = {
  title: string;
  description: string;
  Icon: LucideIcon;
  tags?: string[];
};

export default function ProjectCard({ title, description, Icon, tags = ["Next.js", "TypeScript"] }: Props) {
  return (
    <div className="group relative flex flex-col justify-between rounded-2xl border border-neutral-800 bg-neutral-900/20 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-neutral-600 hover:bg-neutral-900/50">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-200 group-hover:border-neutral-700 group-hover:text-white">
            <Icon size={22} />
          </div>

          <ExternalLink size={18} className="text-neutral-600 transition group-hover:text-neutral-300" />
        </div>

        <h3 className="mb-2 text-xl font-medium text-white group-hover:text-blue-300 transition-colors">
          {title}
        </h3>

        <p className="mb-6 text-sm leading-relaxed text-neutral-400">
          {description}
        </p>
      </div>

      <div className="flex flex-wrap gap-2 pt-2 border-t border-neutral-800/60">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-md border border-neutral-800 bg-neutral-900/80 px-2.5 py-1 text-xs text-neutral-400 font-mono"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
