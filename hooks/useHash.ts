"use client";

import { useState, useEffect } from "react";

export function useHash() {
  const [hash, setHash] = useState("hero");

  useEffect(() => {
    const currentHash = window.location.hash.replace("#", "") || "hero";
    setHash(currentHash);

    const handleHashChange = () => {
      setHash(window.location.hash.replace("#", "") || "hero");
    };

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return hash;
}
