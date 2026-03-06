"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function HomeLenisScroll() {
  useEffect(() => {
    const previousScrollBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = "auto";

    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.075,
      duration: 1.15,
      smoothWheel: true,
      wheelMultiplier: 0.85,
      touchMultiplier: 1,
    });

    return () => {
      document.documentElement.style.scrollBehavior = previousScrollBehavior;
      lenis.destroy();
    };
  }, []);

  return null;
}
