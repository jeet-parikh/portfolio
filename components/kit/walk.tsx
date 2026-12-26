"use client";

import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { CareScreen, LeafScreen, MeetScreen } from "./screens";

const BEAT = 420;
// How many beats each step runs, and the screen that plays them.
const shows = {
  ymeets: { beats: [10, 13, 12], Screen: MeetScreen },
  plantvision: { beats: [9, 11, 13], Screen: LeafScreen },
  kare: { beats: [12, 11, 13], Screen: CareScreen },
};

// The product, using itself. It loops while it is on screen; pressing a step
// jumps to it, and paused steps show how they end.
export function Walk({ id, steps }: Pick<Project, "id" | "steps">) {
  const { beats, Screen } = shows[id];
  const starts = beats.map((_, i) =>
    beats.slice(0, i).reduce((sum, n) => sum + n, 0),
  );
  const total = beats.reduce((sum, n) => sum + n, 0);

  const [tick, setTick] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef<HTMLElement>(null);
  const step = starts.findLastIndex((start) => tick >= start);

  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      if (!query.matches) return;
      setPlaying(false);
      setTick(total - 1);
    };
    settle();
    query.addEventListener("change", settle);
    return () => query.removeEventListener("change", settle);
  }, [total]);

  useEffect(() => {
    if (!root.current) return;
    const io = new IntersectionObserver(
      ([entry]) => setSeen(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!playing || !seen) return;
    const timer = setInterval(() => setTick((t) => (t + 1) % total), BEAT);
    return () => clearInterval(timer);
  }, [playing, seen, total]);

  return (
    <section
      ref={root}
      className={`walk walk-${id}`}
      aria-labelledby="walk-title"
    >
      <h2 className="sr-only" id="walk-title">
        How it works
      </h2>
      <div className="walk-steps">
        <ol>
          {steps.map(({ name, text }, i) => (
            <li key={name}>
              <button
                type="button"
                aria-current={step === i ? "step" : undefined}
                onClick={() =>
                  setTick(playing ? starts[i] : starts[i] + beats[i] - 1)
                }
              >
                <strong>{name}</strong>
                <span>{text}</span>
              </button>
            </li>
          ))}
        </ol>
        <button
          type="button"
          className="pill"
          onClick={() => setPlaying(!playing)}
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      {/* The steps say the same thing in words. */}
      <div className="walk-screen" aria-hidden="true">
        <Screen step={step} beat={tick - starts[step]} />
      </div>
    </section>
  );
}
