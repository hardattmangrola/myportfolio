"use client";

import { useState, useEffect } from "react";

function normalizeHash(raw: string) {
  const hash = raw.replace("#", "") || "hero";
  return hash === "services" ? "about" : hash;
}

export function useHash() {
  const [hash, setHash] = useState("hero");

  useEffect(() => {
    setHash(normalizeHash(window.location.hash));

    const handleHashChange = () => {
      setHash(normalizeHash(window.location.hash));
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return hash;
}
