"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Briefcase } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

gsap.registerPlugin(ScrollTrigger);

const skillTagClass =
  "rounded-full border border-blue-900/50 bg-blue-950/30 px-2 py-0.5 font-mono text-[9px] text-blue-300/80";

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
    const items = gsap.utils.toArray<HTMLElement>(".timeline-item");
    const lastItem = items[items.length - 1];

    const refresh = () => ScrollTrigger.refresh();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progress,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: timeline,
            start: "top 70%",
            endTrigger: lastItem ?? timeline,
            end: "bottom 70%",
            scrub: true,
            invalidateOnRefresh: true,
            ...scrollerOptions,
          },
        }
      );

      items.forEach((item) => {
        gsap.from(item, {
          opacity: 0,
          y: 32,
          duration: 0.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 92%",
            toggleActions: "play none none reverse",
            ...scrollerOptions,
          },
        });
      });

      refresh();
    }, section);

    const resizeObserver = new ResizeObserver(() => refresh());
    resizeObserver.observe(timeline);
    if (scroller) resizeObserver.observe(scroller);

    window.addEventListener("load", refresh);

    return () => {
      window.removeEventListener("load", refresh);
      resizeObserver.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="border-b border-neutral-800 p-6 sm:p-8 md:p-10 lg:p-12"
    >
      <div className="mb-8 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-neutral-500 uppercase">
        <Briefcase size={14} />
        <span>// EXPERIENCE</span>
      </div>

      <h2 className="mb-3 font-serif text-3xl font-light tracking-tight text-white sm:text-4xl">
        Work & Leadership
      </h2>
      <p className="mb-10 max-w-2xl text-sm text-neutral-400">
        Internships, on-campus leadership, and the teams I&apos;ve helped build.
      </p>

      <div
        ref={timelineRef}
        className="relative mx-auto max-w-4xl pb-6 pl-8 md:pl-0"
      >
        {/* Track line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-4 w-px bg-neutral-800 md:left-1/2 md:-translate-x-1/2"
        />

        {/* Progress line */}
        <div
          ref={progressRef}
          aria-hidden="true"
          className="absolute top-0 left-4 h-full w-[3px] origin-top scale-y-0 rounded-full bg-[#1e3a8a] md:left-1/2 md:-translate-x-1/2"
        />

        <div className="space-y-12 sm:space-y-14">
          {EXPERIENCES.map((exp, index) => {
            const isLeft = index % 2 === 0;

            return (
              <div
                key={`${exp.company}-${exp.role}`}
                className={`timeline-item relative grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8 ${
                  isLeft
                    ? ""
                    : "md:[&>*:first-child]:order-2 md:[&>*:last-child]:order-1"
                }`}
              >
                <div className={isLeft ? "md:pr-5" : "md:pl-5"}>
                  <article
                    className={`rounded-xl border border-neutral-800/70 bg-neutral-900/40 p-4 transition hover:border-neutral-700 hover:bg-neutral-900/60 ${
                      isLeft
                        ? "md:ml-auto md:max-w-sm"
                        : "md:mr-auto md:max-w-sm"
                    }`}
                  >
                    {/* Header with logo */}
                    <div
                      className={`mb-3 flex items-start gap-3 ${
                        isLeft ? "md:flex-row-reverse md:text-right" : ""
                      }`}
                    >
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-neutral-700 bg-white">
                        <Image
                          src={exp.logo}
                          alt={`${exp.company} logo`}
                          fill
                          className="object-cover"
                          sizes="40px"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <div
                          className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${
                            isLeft ? "md:justify-end" : ""
                          }`}
                        >
                          <h3 className="text-sm font-semibold text-white sm:text-base">
                            {exp.role}
                          </h3>
                          {exp.period && (
                            <span className="rounded-full border border-neutral-700 bg-neutral-900 px-2 py-0.5 font-mono text-[9px] tracking-wide text-neutral-400 uppercase">
                              {exp.period}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-xs font-medium text-blue-400">
                          {exp.company}
                        </p>
                        {exp.location && (
                          <p className="mt-0.5 text-[11px] text-neutral-500">
                            {exp.location}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Single highlight */}
                    <p
                      className={`text-xs leading-relaxed text-neutral-400 sm:text-sm ${
                        isLeft ? "md:text-right" : "md:text-left"
                      }`}
                    >
                      {exp.highlight}
                    </p>

                    {/* Skills & technologies */}
                    {exp.technologies?.length || exp.softSkills?.length ? (
                      <div
                        className={`mt-3 flex flex-wrap gap-1.5 ${
                          isLeft ? "md:justify-end" : "md:justify-start"
                        }`}
                      >
                        {exp.technologies?.map((tech) => (
                          <span key={tech} className={skillTagClass}>
                            {tech}
                          </span>
                        ))}
                        {exp.softSkills?.map((skill) => (
                          <span key={skill} className={skillTagClass}>
                            {skill}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </article>
                </div>

                <div className="hidden md:block" aria-hidden="true" />

                {/* Timeline dot */}
                <div
                  aria-hidden="true"
                  className="absolute top-5 left-4 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-[#1e3a8a] bg-[#0e0e0e] md:left-1/2"
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
