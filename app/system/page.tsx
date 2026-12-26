import Link from "next/link";
import { MARK_PIECES } from "@/components/kit/mark";
import { Arrow, Pill, ProjectTile } from "@/components/kit/parts";
import { projects } from "@/data/projects";
import { contrast, palette } from "@/lib/palette";

// A working reference, not a page for visitors.
export const metadata = { title: "Design system", robots: { index: false } };

const ymeets = projects.find((p) => p.id === "ymeets");
const plantvision = projects.find((p) => p.id === "plantvision");

const roles = [
  { key: "page", label: "Page", on: "ink" },
  { key: "stone", label: "Stone", on: "ink" },
  { key: "brand", label: "Brand", on: "page" },
  { key: "accent", label: "Accent", on: "ink" },
  { key: "ink", label: "Ink", on: "page" },
] as const;

const outline = MARK_PIECES.map((d) => <path key={d} d={d} />);
const VIEW = "208.5 266 800 880";

function Steps() {
  return (
    <ol className="steps">
      <li>
        <div className="step">
          <svg viewBox={VIEW} aria-hidden="true">
            <path
              opacity=".35"
              d="M-400 1679.9L1617 -267.9M608.5 -600V2000M-600 921H1800M-600 305H1800"
            />
            <path d={MARK_PIECES[0]} />
            <path d={MARK_PIECES[1]} />
          </svg>
        </div>
        <p>0.0s. Guides, then the outline.</p>
      </li>
      <li>
        <div className="step">
          <svg viewBox={VIEW} aria-hidden="true">
            {[12, 24, 34].map((r) => (
              <g key={r} opacity=".35" transform={`rotate(${r} 608.5 706)`}>
                {outline}
              </g>
            ))}
            <g>{outline}</g>
          </svg>
        </div>
        <p>0.5s. Copies turn while the angle counts to 44°.</p>
      </li>
      <li>
        <div className="step">
          <svg viewBox={VIEW} aria-hidden="true">
            <g fill="currentColor" stroke="none">
              {outline}
            </g>
            <path
              stroke="var(--accent)"
              strokeWidth="2"
              d="M-400 1679.9L1617 -267.9"
            />
          </svg>
        </div>
        <p>1.4s. Lines turn solid. The cut runs through.</p>
      </li>
      <li>
        <div className="step" style={{ background: "var(--stone)" }}>
          <svg viewBox={VIEW} aria-hidden="true">
            <g fill="var(--ink)" stroke="none">
              <path d="M-900 1900L-900 -900H2000V-1000L-400 1400Z" />
              <path d="M2300 -500V2600H-700L2300 -300Z" />
            </g>
          </svg>
        </div>
        <p>1.8s. The screen splits on that line and the page arrives.</p>
      </li>
    </ol>
  );
}

export default function SystemPage() {
  return (
    <main className="sys">
      <header className="sys-head">
        <h1 className="title">Design system</h1>
        <p>The parts we agree on before building pages.</p>
        <Link className="pill pill-solid" href="/?intro">
          See it on the homepage
          <Arrow />
        </Link>
      </header>

      <section aria-labelledby="s-cut">
        <div>
          <h2 className="sub" id="s-cut">
            The 44° cut
          </h2>
          <p>
            The cuts through the JP mark share one angle. The bands, the image
            corners, and the entrance all reuse it.
          </p>
        </div>
        <div className="angle">
          <svg
            viewBox="0 200 1300 820"
            role="img"
            aria-label="The JP mark with its shared 44 degree cut lines extended"
          >
            <g fill="currentColor">{outline}</g>
            <g stroke="var(--accent)" strokeWidth="2.5" fill="none">
              <path d="M-100 1390.3L1500 -154.8" />
              <path d="M242 1149L1320 108" opacity=".55" />
              <path d="M-150 1183.5L1300 -216.8" opacity=".55" />
            </g>
          </svg>
        </div>
      </section>

      <section aria-labelledby="s-color">
        <div>
          <h2 className="sub" id="s-color">
            Color
          </h2>
          <p>
            Stone and brand do the work. Accent is for moments only: the cut
            line, focus rings, one active thing at a time.
          </p>
        </div>
        <ul className="chips">
          {roles.map((r) => (
            <li
              key={r.key}
              style={{ background: palette[r.key], color: palette[r.on] }}
            >
              {r.label}
              <br />
              {palette[r.key]}
              {r.key === "brand" && (
                <>
                  <br />
                  {contrast(palette.brand, palette.stone).toFixed(1)}:1 on stone
                </>
              )}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="s-type">
        <div>
          <h2 className="sub" id="s-type">
            Type
          </h2>
          <p>
            Two faces. Big Shoulders Black says it, Spline Sans Mono explains
            it. Nothing is set smaller than 13px.
          </p>
        </div>
        <dl className="specimens">
          <div>
            <dt>Title, 72 to 160px</dt>
            <dd className="title">Hi, I’m Jeet</dd>
          </div>
          <div>
            <dt>Subhead, 26 to 36px</dt>
            <dd className="sub" style={{ color: "var(--ink)" }}>
              Yale Computer Society
            </dd>
          </div>
          <div>
            <dt>Note, 13px capitals. Two or three lines at most.</dt>
            <dd className="note" style={{ maxWidth: "36ch" }}>
              8 products, 20,000+ users, 100+ student developers.
            </dd>
          </div>
          <div>
            <dt>Body, 15px. Anything longer than a note.</dt>
            <dd style={{ maxWidth: "62ch" }}>
              I led the ten of us who worked on it. We put it out, listened to
              what people asked for, and kept going.
            </dd>
          </div>
        </dl>
      </section>

      <section aria-labelledby="s-parts">
        <div>
          <h2 className="sub" id="s-parts">
            Parts
          </h2>
          <p>Hover them. A project image gives up its corner to the cut.</p>
        </div>
        <div className="parts">
          <div className="row">
            <Pill href="mailto:jeet.parikh@yale.edu" solid>
              Say hello
            </Pill>
            <Pill href="https://github.com/jeet-parikh">GitHub</Pill>
          </div>
          {ymeets && <ProjectTile project={ymeets} />}
          {plantvision && <ProjectTile project={plantvision} />}
        </div>
      </section>

      <section aria-labelledby="s-motion">
        <div>
          <h2 className="sub" id="s-motion">
            Entrance
          </h2>
          <p>
            Drawn, then built. Under three seconds, once per visit, and any
            click or key skips it.
          </p>
        </div>
        <Steps />
      </section>
    </main>
  );
}
