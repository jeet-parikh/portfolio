"use client";

import { useState } from "react";
import { experience } from "@/data/experience";
import { Wordmark } from "./brands";
import { Title } from "./title";

// One strip is always open. Pointing at another opens it; so does a tap, or
// Enter from the keyboard.
export function Experience() {
  const [open, setOpen] = useState<string>(experience[0].id);

  return (
    <section
      className="section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <Title id="experience-title" lines={["Experience"]} />
      <ul className="strips" data-reveal="cut">
        {experience.map((job) => {
          const isOpen = open === job.id;
          return (
            <li
              key={job.id}
              className={`strip strip-${job.id}`}
              data-open={isOpen}
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setOpen(job.id);
              }}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`job-${job.id}`}
                  onClick={() => setOpen(job.id)}
                >
                  <Wordmark id={job.id} />
                  <span className="strip-year">{job.year}</span>
                </button>
              </h3>
              <div className="strip-more" id={`job-${job.id}`}>
                <div>
                  <div className="strip-body">
                    <p>{job.summary}</p>
                    <p className="strip-meta">
                      {job.title}
                      <br />
                      {job.dates}
                    </p>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
