"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GREETINGS } from "@/data/greetings";
import "./welcome-animation.css";

const GREETING_DURATION = 260; // ms per greeting
const FADE_OUT_DURATION = 500; // ms for curtain exit

interface WelcomeAnimationProps {
  onComplete: () => void;
}

export default function WelcomeAnimation({
  onComplete,
}: WelcomeAnimationProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [phase, setPhase] = useState<"greeting" | "fadeout" | "done">(
    "greeting"
  );
  const timeoutRef = useRef<number | NodeJS.Timeout | null>(null);
  const completedRef = useRef(false);

  const finishAnimation = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;

    setPhase("fadeout");
    timeoutRef.current = setTimeout(() => {
      setPhase("done");
      onComplete();
    }, FADE_OUT_DURATION);
  }, [onComplete]);

  useEffect(() => {
    if (phase !== "greeting") return;

    if (currentIndex >= GREETINGS.length - 1) {
      timeoutRef.current = window.setTimeout(
        finishAnimation,
        GREETING_DURATION
      );
      return;
    }

    timeoutRef.current = window.setTimeout(() => {
      setCurrentIndex((prev) => prev + 1);
    }, GREETING_DURATION);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [currentIndex, finishAnimation, phase]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  if (phase === "done") return null;

  const currentGreeting = GREETINGS[currentIndex] || GREETINGS[0];
  const progressPercent = ((currentIndex + 1) / GREETINGS.length) * 100;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{
        opacity: phase === "fadeout" ? 0 : 1,
        scale: phase === "fadeout" ? 1.05 : 1,
      }}
      transition={{
        duration: FADE_OUT_DURATION / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="welcome-overlay"
      aria-hidden="true"
    >
      {/* Background radial glow effect */}
      <div className="welcome-glow" />

      {/* Decorative ambient subtle background grid lines */}
      <div className="welcome-grid-bg" />

      <div className="welcome-center-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentGreeting.text}
            initial={{ opacity: 0, y: 14, scale: 0.94, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -14, scale: 1.04, filter: "blur(6px)" }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            lang={currentGreeting.lang}
            dir={currentGreeting.lang === "ar" ? "rtl" : "ltr"}
            className="welcome-greeting-wrapper"
          >
            <span className="welcome-greeting-text">
              {currentGreeting.text}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress Bar */}
      <div className="welcome-progress">
        <motion.div
          className="welcome-progress-bar"
          initial={{ width: "0%" }}
          animate={{ width: `${progressPercent}%` }}
          transition={{ duration: GREETING_DURATION / 1000, ease: "linear" }}
        />
      </div>
    </motion.div>
  );
}
