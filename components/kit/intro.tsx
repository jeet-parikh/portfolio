import { MARK_PIECES } from "./mark";

// The view box is centered on the point where the mark's cuts cross, so the
// screen can split along the same line.
const VIEW = "208.5 266 800 880";
const PIVOT = "608.5px 706px";
const GHOSTS = [1, 2, 3, 4];

function Drawing() {
  return (
    <svg className="intro-mark" viewBox={VIEW} aria-hidden="true">
      <g className="intro-guides">
        <path pathLength={1} d="M-400 1679.9L1617 -267.9" />
        <path pathLength={1} d="M608.5 -400V1800" />
        <path pathLength={1} d="M-600 921H1800" />
        <path pathLength={1} d="M-600 305H1800" />
      </g>
      {GHOSTS.map((n) => (
        <g
          key={n}
          className="intro-ghost"
          style={{ transformOrigin: PIVOT, "--n": n } as React.CSSProperties}
        >
          {MARK_PIECES.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
      ))}
      <g className="intro-lines">
        {MARK_PIECES.map((d) => (
          <path key={d} d={d} pathLength={1} />
        ))}
      </g>
      <g className="intro-solid">
        {MARK_PIECES.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
    </svg>
  );
}

// Pure CSS, so it starts with the first paint instead of waiting for React.
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-half intro-a">
        <Drawing />
      </div>
      <div className="intro-half intro-b">
        <Drawing />
      </div>
      <div className="intro-cut" />
      <p className="intro-word intro-tl">Jeet Parikh</p>
      <p className="intro-word intro-br">Click to skip</p>
      <p className="intro-angle" />
    </div>
  );
}
