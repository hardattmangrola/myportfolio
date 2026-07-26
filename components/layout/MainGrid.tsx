"use client";

import Hero from "../hero/Hero";
import About from "../about/About";
import Services from "../services/Services";
import Projects from "../projects/Projects";
import RightSidebar from "./RightSidebar";

export default function MainGrid() {
  return (
    <div className="flex-1 min-w-0">
      <Hero />
      <About />
      <Services />
      <Projects />
      <RightSidebar isMobile={true} />
    </div>
  );
}
