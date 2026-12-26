import type { ReactNode } from "react";
import { publicSrc } from "@/lib/base-path";
import { Check } from "./parts";

// What each product does, one beat at a time. The people and readings are made up;
// the steps, plants and disease text follow the real products.

interface Playhead {
  step: number;
  beat: number;
}

// Scenes share one cell, so the screen never changes size between them.
function Scene({ on, children }: { on: boolean; children: ReactNode }) {
  return (
    <div className="scene" data-on={on}>
      {children}
    </div>
  );
}

/* ymeets ------------------------------------------------------------------ */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
// When each person is free: a string per day, half hours from 1:00 to 4:30.
const PEOPLE = [
  ["You", ["00111000", "01111000", "00001110", "11000011", "11100000"]],
  ["Maya", ["00011100", "00110000", "00111100", "00000111", "11000000"]],
  ["Sam", ["11000110", "00111110", "00001111", "11100000", "01110000"]],
  ["Priya", ["00001111", "01110000", "00011100", "00000110", "11110000"]],
  ["Leo", ["00111000", "00111100", "00000011", "01100011", "00000000"]],
] as const;
const SLOTS = [0, 1, 2, 3, 4, 5, 6, 7];
// October 2026 starts on a Thursday, so the 12th to the 16th is a school week.
const BLANKS = ["sun", "mon", "tue", "wed"];
const DATES = Array.from({ length: 31 }, (_, i) => i + 1);

export function MeetScreen({ step, beat }: Playhead) {
  const here =
    step === 0
      ? 0
      : step === 1
        ? Math.min(PEOPLE.length, Math.floor((beat + 1) / 2))
        : PEOPLE.length;
  const best = step === 2;
  return (
    <>
      <Scene on={step === 0}>
        <div className="scene-row">
          <p className="scene-big">Club meeting</p>
          <p>October</p>
        </div>
        <div className="month">
          {BLANKS.map((day) => (
            <span key={day} />
          ))}
          {DATES.map((n) => (
            <span
              key={n}
              data-on={step > 0 || (n >= 12 && n <= 16 && beat >= n - 10)}
              data-in={n >= 12 && n <= 16}
            >
              {n}
            </span>
          ))}
        </div>
        <p className="scene-chip" data-on={beat >= 7 || step > 0}>
          Link copied. Send it to the group.
        </p>
      </Scene>
      <Scene on={step > 0}>
        <div className="names">
          {PEOPLE.map(([name], i) => (
            <span key={name} data-on={i < here}>
              {name}
            </span>
          ))}
        </div>
        <div className="week">
          <span />
          {DAYS.map((day) => (
            <span key={day}>{day}</span>
          ))}
          {SLOTS.map((slot) => [
            <span key={`t${slot}`}>
              {slot % 2 === 0 && `${1 + slot / 2} PM`}
            </span>,
            ...DAYS.map((day, d) => (
              <i
                key={`${day}${slot}`}
                data-free={
                  PEOPLE.slice(0, here).filter(
                    ([, free]) => free[d][slot] === "1",
                  ).length
                }
                data-best={best && d === 1 && slot === 2}
              />
            )),
          ])}
        </div>
        <div className="scene-row scene-foot">
          <p className="scene-big scene-brand">
            {best ? "Tuesday at 2:00" : `${here} of 5 in`}
          </p>
          <p className="scene-button" data-on={best && beat >= 3}>
            Add to calendar
          </p>
        </div>
      </Scene>
    </>
  );
}

/* PlantVision ------------------------------------------------------------- */

const PLANTS = ["Apple", "Corn", "Grape", "Peach", "Potato", "Tomato"];

export function LeafScreen({ step, beat }: Playhead) {
  const picked = step > 0 || beat >= 4;
  const src = publicSrc("/work/leaf-placeholder.webp");
  // The sweep starts a moment after the photo appears.
  const scan = step === 2 ? "done" : step === 1 && beat >= 3 ? "on" : "off";
  return (
    <>
      <Scene on={step === 0}>
        <p className="scene-big">What are you growing?</p>
        <ul className="plants">
          {PLANTS.map((plant) => (
            <li key={plant} data-on={picked && plant === "Tomato"}>
              {plant}
            </li>
          ))}
        </ul>
        <p className="scene-wide">Not sure? Work it out for me</p>
      </Scene>
      <Scene on={step > 0}>
        <div className="result" data-open={step === 2}>
          <div className="result-photo" data-scan={scan}>
            {/* biome-ignore-start lint/performance/noImgElement: static export */}
            <img src={src} alt="" />
            <img className="result-lit" src={src} alt="" />
            {/* biome-ignore-end lint/performance/noImgElement: static export */}
          </div>
          <div className="result-text">
            <div>
              <p>Tomato</p>
              <p className="scene-big">Early blight</p>
              <dl>
                <div data-on={step === 2 && beat >= 2}>
                  <dt>What it is</dt>
                  <dd>
                    A fungus. Small brown spots that grow into rings, mostly on
                    older leaves.
                  </dd>
                </div>
                <div data-on={step === 2 && beat >= 4}>
                  <dt>What to do</dt>
                  <dd>
                    Trim off the sick leaves, keep the rest dry, and plant
                    something else there next year.
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </Scene>
    </>
  );
}

/* Kare -------------------------------------------------------------------- */

const FORM = [
  { label: "Track", options: ["Blood pressure"], pick: 0, at: 1 },
  { label: "Answer with", options: ["Yes or no", "A number"], pick: 1, at: 3 },
  {
    label: "How often",
    options: ["Daily", "Weekly", "Monthly"],
    pick: 0,
    at: 5,
  },
  { label: "Remind me", options: ["6:30 PM"], pick: 0, at: 7 },
];
const LOG = [
  { name: "Lunch meds", value: "Taken", at: 2 },
  { name: "Blood pressure", value: "122 / 79", at: 4 },
  { name: "Walk", value: "2 miles", at: 6 },
];
// Top and bottom readings. The last one is today's.
const READINGS = [
  { day: "Sat", high: 119, low: 76 },
  { day: "Mon", high: 124, low: 90 },
  { day: "Tue", high: 132, low: 91 },
  { day: "Wed", high: 122, low: 79 },
];

export function CareScreen({ step, beat }: Playhead) {
  const allowed = step === 2 && beat >= 4;
  const logged = LOG.filter(
    ({ at }) => step === 2 || (step === 1 && beat >= at),
  );
  return (
    <>
      <Scene on={step === 0}>
        <p className="scene-big">Something new</p>
        <dl className="form">
          {FORM.map(({ label, options, pick, at }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                {options.map((option, i) => (
                  <span
                    key={option}
                    data-on={(step > 0 || beat >= at) && i === pick}
                  >
                    {option}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
        <p className="scene-button" data-on={step > 0 || beat >= 9}>
          Save
        </p>
      </Scene>
      <Scene on={step === 1}>
        <div className="scene-row">
          <p className="scene-big">Hello, Bob</p>
          <p>{logged.length} of 3 logged</p>
        </div>
        <ul className="log">
          {LOG.map((item) => {
            const on = logged.includes(item);
            return (
              <li key={item.name}>
                <Check on={on} />
                <strong>{item.name}</strong>
                <span data-on={on}>{item.value}</span>
              </li>
            );
          })}
        </ul>
        <p className="scene-chip" data-on={logged.length === 3}>
          All done for today.
        </p>
      </Scene>
      <Scene on={step === 2}>
        <div className="ask">
          <p>
            <strong>Jess</strong> would like to see how you’re doing.
          </p>
          <p className="scene-button" data-on>
            {allowed ? "Accepted" : "Accept"}
          </p>
        </div>
        <div className="trend" data-on={allowed}>
          <p>What Jess sees: blood pressure</p>
          <div>
            {READINGS.map(({ day, high, low }, i) => (
              <span key={day}>
                <i
                  style={
                    {
                      "--high": high,
                      "--low": low,
                      transitionDelay: `${i * 90}ms`,
                    } as React.CSSProperties
                  }
                />
                <b>
                  {high}/{low}
                </b>
                {day}
              </span>
            ))}
          </div>
        </div>
      </Scene>
    </>
  );
}
