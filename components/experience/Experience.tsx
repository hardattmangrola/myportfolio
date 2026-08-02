"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;
    const progress = progressRef.current;

    if (!section || !timeline || !progress) return;

    const scroller = section.closest(
      "[data-scroll-container]"
    ) as HTMLElement | null;
    const scrollerOptions = scroller ? { scroller } : {};

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 75%",
            end: "bottom 25%",
            scrub: true,
            ...scrollerOptions,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>(".timeline-item").forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 48,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 90%",
            toggleActions: "play none none reverse",
            ...scrollerOptions,
          },
        });
      });

      ScrollTrigger.refresh();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <div className="mb-12 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
        <Briefcase size={14} />
        <span>// EXPERIENCE</span>
      </div>

      <h2 className="mb-4 font-serif text-3xl font-light tracking-tight text-white sm:text-4xl">
        Work & Leadership
      </h2>
      <p className="mb-14 max-w-2xl text-sm leading-relaxed text-neutral-400 sm:text-base">
        A scroll through internships, on-campus leadership, and the teams
        I&apos;ve helped build.
      </p>

      <div
        ref={timelineRef}
        className="relative mx-auto max-w-4xl pb-8 pl-8 md:pl-0"
      >
        {/* Track line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-4 w-px bg-neutral-800 md:left-1/2 md:-translate-x-1/2"
        />

        {/* Progress line — dark blue, fills on scroll */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute top-0 left-4 h-full w-[3px] origin-top scale-y-0 rounded-full bg-[#1e3a8a] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-16 sm:space-y-20">
          {EXPERIENCES.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={`${exp.company}-${exp.role}`}
                className={`timeline-item relative grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-10 ${
                  isLeft
                    ? ""
                    : "md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1"
                }`}
              >
                {/* Card side */}
                <div
                  className={
                    isLeft ? "md:pr-6 md:text-right" : "md:pl-6 md:text-left"
                  }
                >
                  <article
                    className={`rounded-2xl border border-neutral-800/70 bg-neutral-900/40 p-5 transition hover:border-neutral-700 hover:bg-neutral-900/60 sm:p-6 ${
                      isLeft
                        ? "md:ml-auto md:max-w-md"
                        : "md:mr-auto md:max-w-md"
                    }`}
                  >
                    <div
                      className={`mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      <h3 className="text-base font-semibold text-white sm:text-lg">
                        {exp.role}
                      </h3>
                      {exp.period && (
                        <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2.5 py-0.5 font-mono text-[10px] tracking-wide text-neutral-400 uppercase">
                          {exp.period}
                        </span>
                      )}
                    </div>

                    <p className="text-sm font-medium text-blue-400">
                      {exp.company}
                    </p>
                    {exp.location && (
                      <p className="mt-1 text-xs text-neutral-500">
                        {exp.location}
                      </p>
                    )}

                    <ul
                      className={`mt-4 space-y-2.5 text-sm leading-relaxed text-neutral-400 ${
                        isLeft ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      {exp.highlights.map((highlight) => (
                        <li
                          key={highlight}
                          className={`flex gap-2 ${isLeft ? "md:flex-row-reverse" : ""}`}
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-blue-700" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {exp.technologies && exp.technologies.length > 0 && (
                      <div
                        className={`mt-5 flex flex-wrap gap-2 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-neutral-800 bg-neutral-950/60 px-2.5 py-1 font-mono text-[10px] text-neutral-400"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </article>
                </div>

                {/* Empty side for alternating layout */}
                <div className="hidden md:block" aria-hidden="true" />

                {/* Center dot */}
                <div
                  aria-hidden="true"
                  className="absolute top-6 left-4 z-10 h-3.5 w-3.5 -translate-x-1/2 rounded-full border-2 border-[#1e3a8a] bg-[#0e0e0e] md:left-1/2"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
