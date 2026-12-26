import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { publicSrc } from "@/lib/base-path";
import { Check } from "./parts";

// Still pictures of each product for the homepage, drawn in the site's own type.
// Everything in them is sample data. The tile around them is one link.

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
// How many of seven people are free, by day then half hour.
const FREE = [
  [1, 2, 2, 3, 4, 3, 2, 1],
  [2, 3, 5, 5, 4, 2, 1, 1],
  [0, 1, 2, 4, 5, 5, 3, 2],
  [3, 3, 2, 1, 1, 2, 4, 4],
  [4, 4, 3, 2, 1, 0, 0, 1],
];

function MeetPreview() {
  return (
    <div className="meet">
      <div>
        <p>Best time</p>
        <p className="meet-time">
          Tue
          <br />
          2:00
        </p>
        <p>5 of 7 free</p>
      </div>
      <div className="meet-grid">
        {DAYS.map((name, day) => (
          <div key={name}>
            <span>{name}</span>
            {FREE[day].map((free, slot) => (
              <i
                // biome-ignore lint/suspicious/noArrayIndexKey: a fixed grid
                key={slot}
                data-best={day === 1 && slot === 2}
                style={
                  { "--heat": `${14 + free * 13}%` } as React.CSSProperties
                }
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function LeafPreview() {
  return (
    <div className="leaf">
      {/* biome-ignore lint/performance/noImgElement: static export */}
      <img
        src={publicSrc("/work/leaf-placeholder.webp")}
        alt=""
        loading="lazy"
      />
      <div>
        <p>Tomato</p>
        <p className="leaf-name">Early blight</p>
      </div>
    </div>
  );
}

const LOG = [
  ["Lunch meds", "Taken", true],
  ["Blood pressure", "122 / 79", true],
  ["Walk", "Not yet", false],
] as const;

function CarePreview() {
  return (
    <div className="care">
      <div>
        <div className="care-head">
          <p className="care-hello">Hello, Bob</p>
          <p>2 of 3 logged today</p>
        </div>
        <ul>
          {LOG.map(([name, value, done]) => (
            <li key={name}>
              <Check on={done} />
              <span>
                <strong>{name}</strong>
                {value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export const previews: Record<Project["id"], () => ReactNode> = {
  ymeets: MeetPreview,
  plantvision: LeafPreview,
  kare: CarePreview,
};
