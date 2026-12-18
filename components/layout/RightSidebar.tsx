"use client";

import { useState, type ReactNode } from "react";
import {
  GitPullRequest,
  Music2,
  PenLine,
  Volume2,
  VolumeX,
} from "lucide-react";
import { BLOG, SPOTIFY, MERGED_PRS, CODING_PROFILES } from "@/data/portfolio";
import { useSound } from "@/components/sound/SoundProvider";

function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="mb-3 font-mono text-[10px] tracking-[0.2em] text-neutral-500 uppercase">
      {children}
    </p>
  );
}

function BrandIcon({
  slug,
  label,
  size = 18,
}: {
  slug: string;
  label: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded bg-neutral-800 text-[8px] font-bold text-neutral-400">
        {label.charAt(0)}
      </span>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`https://cdn.simpleicons.org/${slug}/ffffff`}
      alt=""
      width={size}
      height={size}
      className="h-[18px] w-[18px] shrink-0 object-contain opacity-80"
      onError={() => setFailed(true)}
    />
  );
}

export default function RightSidebar({
  isMobile = false,
}: {
  isMobile?: boolean;
}) {
  const { isMuted, toggleMute } = useSound();

  return (
    <aside
      className={`${
        isMobile
          ? "block border-t border-neutral-800 p-6 sm:p-8 xl:hidden"
          : "xl:no-scrollbar hidden h-full shrink-0 overflow-y-auto border-l border-neutral-800 p-5 sm:p-6 xl:block 2xl:p-8"
      }`}
    >
      <div className="space-y-6">
        {!isMobile && (
          <div className="flex items-center justify-start">
            <button
              type="button"
              data-sound-toggle
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute UI sounds" : "Mute UI sounds"}
              title={isMuted ? "Unmute UI sounds" : "Mute UI sounds"}
              className={`flex h-8 w-8 items-center justify-center rounded-full border transition ${
                isMuted
                  ? "border-neutral-800 bg-neutral-900/60 text-neutral-500 hover:border-neutral-600 hover:text-neutral-300"
                  : "border-neutral-700 bg-neutral-800/80 text-neutral-200 hover:border-neutral-500 hover:text-white"
              }`}
            >
              {isMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
            </button>
          </div>
        )}

        {/* Blogs */}
        <section>
          <SectionLabel>// Read my blogs</SectionLabel>
          <a
            href={BLOG.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-3 inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/40 px-3 py-2 text-sm text-neutral-300 transition hover:border-neutral-600 hover:text-white"
          >
            <BrandIcon slug="medium" label="Medium" />
            <span>{BLOG.platform}</span>
          </a>
          <p className="mb-1.5 font-mono text-[10px] tracking-wide text-neutral-600 uppercase">
            Latest article
          </p>
          <a
            href={BLOG.latest.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-start gap-2 text-sm leading-snug text-neutral-400 transition hover:text-white"
          >
            <PenLine
              size={14}
              className="mt-0.5 shrink-0 text-neutral-600 transition group-hover:text-blue-400"
            />
            <span className="line-clamp-3">{BLOG.latest.title}</span>
          </a>
        </section>

        {/* Spotify */}
        <section>
          <SectionLabel>// Let&apos;s swap our playlist</SectionLabel>
          <a
            href={SPOTIFY.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/40 px-3 py-2 text-sm text-neutral-300 transition hover:border-neutral-600 hover:text-white"
          >
            <BrandIcon slug="spotify" label="Spotify" />
            <span>Spotify</span>
            <Music2 size={14} className="ml-auto text-neutral-600" />
          </a>
        </section>

        {/* Open Source */}
        <section>
          <SectionLabel>// Open Source</SectionLabel>
          <p className="mb-3 text-[11px] text-neutral-500">Latest PR merged</p>
          <ul className="space-y-2">
            {MERGED_PRS.map((pr) => (
              <li key={pr.url}>
                <a
                  href={pr.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2.5 rounded-lg border border-neutral-800/80 bg-neutral-900/30 px-3 py-2 transition hover:border-neutral-600 hover:bg-neutral-900/60"
                  title={`${pr.name} ${pr.pr}`}
                >
                  <GitPullRequest
                    size={15}
                    className="shrink-0 text-green-500/80 transition group-hover:text-green-400"
                  />
                  <span className="min-w-0 flex-1 truncate font-mono text-[11px] text-neutral-300">
                    {pr.name}
                  </span>
                  <span className="shrink-0 font-mono text-[10px] text-neutral-500">
                    {pr.pr}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>

        {/* Coding Profiles */}
        <section id="contact">
          <SectionLabel>// Coding profiles</SectionLabel>
          <div className="grid grid-cols-2 gap-2">
            {CODING_PROFILES.map((profile) => (
              <a
                key={profile.name}
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 rounded-lg border border-neutral-800 bg-neutral-900/30 px-2.5 py-2 transition hover:border-neutral-600 hover:bg-neutral-900/60"
                title={profile.name}
              >
                <BrandIcon slug={profile.icon} label={profile.shortName} />
                <span className="font-mono text-[11px] text-neutral-300">
                  {profile.shortName}
                </span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </aside>
  );
}
