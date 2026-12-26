"use client";

import { Fragment, type ReactNode, useEffect, useState } from "react";
import { Intro } from "./intro";

export const REPLAY = "jp:replay";
const skip = () => {
  document.documentElement.dataset.intro = "skip";
};

// Remounting the children is what restarts their CSS animations.
export function Entrance({ children }: { children: ReactNode }) {
  const [run, setRun] = useState(0);

  useEffect(() => {
    const replay = () => {
      window.scrollTo({ top: 0, behavior: "instant" });
      delete document.documentElement.dataset.intro;
      setRun((n) => n + 1);
    };
    window.addEventListener(REPLAY, replay);
    window.addEventListener("keydown", skip);
    return () => {
      window.removeEventListener(REPLAY, replay);
      window.removeEventListener("keydown", skip);
    };
  }, []);

  return (
    <Fragment key={run}>
      <div onPointerDown={skip}>
        <Intro />
      </div>
      {children}
    </Fragment>
  );
}
