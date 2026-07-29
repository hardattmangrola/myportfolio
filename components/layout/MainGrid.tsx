"use client";

import Hero from "../hero/Hero";
import About from "../about/About";
import Services from "../services/Services";
import Projects from "../projects/Projects";
import Skills from "../skills/Skills";
import RightSidebar from "./RightSidebar";
import { useHash } from "@/hooks/useHash";

export default function MainGrid() {
  const hash = useHash();

  const renderContent = () => {
    switch (hash) {
      case "about":
        return <About />;
      case "services":
        return <Services />;
      case "projects":
        return <Projects />;
      case "skills":
        return <Skills />;
      case "hero":
      default:
        return <Hero />;
    }
  };
  return (
    <div className="flex-1 min-w-0">
      {renderContent()}
      <div className="block xl:hidden mt-12">
        <RightSidebar isMobile={true} />
      </div>
    </div>
  );
}
