import { MARK_PIECES } from "./mark";

// The view box is centered on the point where the mark's cuts cross, so the
// screen can split along the same line.
const VIEW = "208.5 266 800 880";
const PIVOT = "608.5px 706px";

function Drawing() {
  return (
    <svg className="intro-mark" viewBox={VIEW} aria-hidden="true">
      <g className="intro-solid" style={{ transformOrigin: PIVOT }}>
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
    </div>
  );
}
