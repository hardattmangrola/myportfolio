"use client";

import { useEffect } from "react";
import Hero from "../hero/Hero";
import About from "../about/About";
import Services from "../services/Services";
import Projects from "../projects/Projects";
import Experience from "../experience/Experience";
import Skills from "../skills/Skills";
import RightSidebar from "./RightSidebar";
import { useHash } from "@/hooks/useHash";

export default function MainGrid() {
  const hash = useHash();

  useEffect(() => {
    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      ScrollTrigger.refresh();
    });
  }, [hash]);

  const renderContent = () => {
    switch (hash) {
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "projects":
        return <Projects />;
      case "experience":
        return <Experience />;
      case "skills":
        return <Skills />;
      case "hero":
      default:
        return <Hero />;
    }
  };
  return (
    <div className="relative min-w-0 flex-1 xl:h-full xl:min-h-0">
      <div
        data-scroll-container
        className="no-scrollbar xl:h-full xl:overflow-x-hidden xl:overflow-y-auto"
      >
        {renderContent()}
        <div className="mt-12 block xl:hidden">
          <RightSidebar isMobile={true} />
        </div>
      </div>
    </div>
  );
}
