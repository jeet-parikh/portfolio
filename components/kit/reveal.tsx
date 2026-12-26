"use client";

import { useEffect } from "react";

// Nothing is hidden until this runs, and only things still below the fold wait.
// Each one plays once.
export function Reveal() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0)
            continue;
          entry.target.removeAttribute("data-wait");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    const waiting = document.querySelectorAll<HTMLElement>("[data-reveal]");
    for (const el of waiting) {
      if (el.getBoundingClientRect().top < innerHeight) continue;
      el.dataset.wait = "";
      io.observe(el);
    }
    return () => {
      io.disconnect();
      for (const el of waiting) el.removeAttribute("data-wait");
    };
  }, []);
  return null;
}
