import { MARK_PIECES } from "./mark";

// Centered on the point where the mark's cuts cross, so the screen can split
// along the same line.
const VIEW = "208.5 266 800 880";

function Drawing({ kind }: { kind: "solid" | "lines" }) {
  return (
    <svg
      className={`intro-mark intro-${kind}`}
      viewBox={VIEW}
      aria-hidden="true"
    >
      {MARK_PIECES.map((d) => (
        <path key={d} d={d} pathLength={1} />
      ))}
    </svg>
  );
}

// Pure CSS, so it starts with the first paint instead of waiting for React.
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-half intro-a">
        <Drawing kind="solid" />
      </div>
      <div className="intro-half intro-b">
        <Drawing kind="solid" />
      </div>
      <div className="intro-draft">
        <i />
        <i />
        <i />
        <i />
        <i />
        <Drawing kind="lines" />
      </div>
      <div className="intro-cut" />
      <p className="intro-word intro-tl">Jeet Parikh</p>
      <p className="intro-word intro-br">Click to skip</p>
    </div>
  );
}
