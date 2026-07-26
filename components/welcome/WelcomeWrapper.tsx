"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import WelcomeAnimation from "./WelcomeAnimation";

const SESSION_KEY = "portfolio_welcomed";
const FALLBACK_TIMEOUT_MS = 4500;

export default function WelcomeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [showIntro, setShowIntro] = useState<boolean | null>(null);
  const [contentVisible, setContentVisible] = useState(false);
  const completedRef = useRef(false);

  const handleIntroComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    sessionStorage.setItem(SESSION_KEY, "true");
    setShowIntro(false);
    setContentVisible(true);

    // Land smoothly at the top / hero section
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  useEffect(() => {
    // Skip animation if user prefers reduced motion
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Skip animation if already seen this session
    const alreadySeen = sessionStorage.getItem(SESSION_KEY) === "true";

    if (prefersReduced || alreadySeen) {
      handleIntroComplete();
      return;
    }

    setShowIntro(true);

    const fallbackTimer = window.setTimeout(() => {
      handleIntroComplete();
    }, FALLBACK_TIMEOUT_MS);

    return () => window.clearTimeout(fallbackTimer);
  }, [handleIntroComplete]);

  // Avoid hydration mismatch — render dark background placeholder on first frame
  if (showIntro === null) {
    return (
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-[#09090b] z-[9999]"
      />
    );
  }

  return (
    <>
      {showIntro && <WelcomeAnimation onComplete={handleIntroComplete} />}
      <div
        className={`welcome-content ${contentVisible ? "welcome-content--visible" : ""}`}
      >
        {children}
      </div>
    </>
  );
}
