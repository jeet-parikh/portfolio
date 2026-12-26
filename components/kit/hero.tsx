import { publicSrc } from "@/lib/base-path";
import { Mark } from "./mark";

const BACK_BAND = "M560 672.9L912 333H1700";
const FRONT_BAND = "M-300 800H250L468 589.5H1700";

function Band({ d, className }: { d: string; className: string }) {
  return (
    <svg
      className={`band ${className}`}
      viewBox="0 0 1400 860"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <path d={d} pathLength={1} strokeWidth="58" opacity=".3" />
      <path d={d} pathLength={1} strokeWidth="34" opacity=".18" />
      <path d={d} pathLength={1} strokeWidth="12" opacity=".2" />
    </svg>
  );
}

function Name() {
  return (
    <div className="line">
      <p className="greeting">Hi, I’m</p>
      <div className="words">
        <span className="rise">
          <span>Jeet</span>
        </span>
        <span className="rise">
          <span>Parikh</span>
        </span>
      </div>
    </div>
  );
}

export function Hero() {
  const portrait = publicSrc("/home/portrait-casual.webp");
  return (
    <div className="frame">
      <header
        className="stage"
        style={{ "--portrait": `url(${portrait})` } as React.CSSProperties}
      >
        <h1 className="sr-only">Hi, I’m Jeet Parikh</h1>

        <Band d={BACK_BAND} className="band-back" />

        {/* biome-ignore lint/performance/noImgElement: it shares its exact box with a CSS mask */}
        <img
          className="portrait-cut"
          src={portrait}
          width={1440}
          height={1965}
          alt="Jeet Parikh, smiling, in a black quarter-zip"
          fetchPriority="high"
        />

        {/* The name twice: brand on the wall, then page color wherever it crosses the portrait. */}
        <div aria-hidden="true">
          <Name />
          <div className="flip">
            <Name />
          </div>
        </div>
        <Band d={FRONT_BAND} className="band-front" />

        <div className="stage-top">
          <a className="home" href="#top" aria-label="Jeet Parikh, home">
            <Mark />
          </a>
          <ul className="social">
            <li>
              <a
                href="https://github.com/jeet-parikh"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com/in/parikhjeet"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <p className="note stage-note">
          I study engineering at Yale and like building things with people.
          Lately that’s ymeets and the Yale Computer Society.
        </p>
      </header>
    </div>
  );
}
