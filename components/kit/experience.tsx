"use client";

import {
  type CSSProperties,
  type PointerEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { experience } from "@/data/experience";
import { Wordmark } from "./brands";
import { Case } from "./case";
import { Title } from "./title";

const find = (id: string, selector: string) =>
  document.querySelector<HTMLElement>(`.strip-${id} ${selector}`);

// One strip is always open. Pointing at another opens it; so does a tap, or
// Enter from the keyboard. A job with `more` can then be clicked to fill the
// whole section, and Esc brings the row back.
export function Experience() {
  const [open, setOpen] = useState<string>(experience[0].id);
  const [full, setFull] = useState<string | null>(null);
  const [tall, setTall] = useState(0);
  const pointer = useRef({ x: -1, y: -1 });
  const tag = useRef<HTMLSpanElement>(null);

  const expand = (id: string) => {
    const el = find(id, ".case");
    const strip = el?.closest(".strip");
    if (!el || !strip) return;
    const height = el.offsetHeight;
    setTall(height);
    setOpen(id);
    setFull(id);
    // Bring all of it on screen, clear of the floating nav.
    const top = strip.getBoundingClientRect().top;
    const room = innerHeight - height;
    const want = Math.max(96, room / 2);
    if (top < 96 || top > room - 20) {
      scrollBy({ top: top - want, behavior: "smooth" });
    }
  };

  const close = useCallback(() => setFull(null), []);

  // Move focus with the view, and only after a real change.
  const was = useRef<string | null>(null);
  useEffect(() => {
    if (full) find(full, ".case-close")?.focus({ preventScroll: true });
    else if (was.current)
      find(was.current, ".strip-open")?.focus({ preventScroll: true });
    was.current = full;
  }, [full]);

  useEffect(() => {
    if (!full) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector("dialog[open]")) return;
      e.preventDefault();
      close();
    };
    const el = find(full, ".case");
    const size = new ResizeObserver(() => el && setTall(el.offsetHeight));
    if (el) size.observe(el);
    addEventListener("keydown", key);
    return () => {
      size.disconnect();
      removeEventListener("keydown", key);
    };
  }, [full, close]);

  // Only a pointer that really moved opens a strip. When the row closes up,
  // strips slide under a resting pointer and shouldn't react to it.
  const track = (e: PointerEvent<HTMLElement>, id: string) => {
    if (e.pointerType !== "mouse") return;
    const last = pointer.current;
    const moved = e.clientX !== last.x || e.clientY !== last.y;
    pointer.current = { x: e.clientX, y: e.clientY };
    if (tag.current) {
      tag.current.style.translate = `${e.clientX}px ${e.clientY}px`;
    }
    if (!full && moved) setOpen(id);
  };

  return (
    <section
      className="section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <Title id="experience-title" lines={["Experience"]} />
      <ul
        className="strips"
        data-reveal="cut"
        data-full={full !== null}
        data-used={tall > 0}
        style={{ "--tall": `${tall}px` } as CSSProperties}
      >
        {experience.map((job) => {
          const isOpen = open === job.id;
          const isFull = full === job.id;
          return (
            <li
              key={job.id}
              className={`strip strip-${job.id}`}
              data-open={isOpen}
              data-full={isFull}
              data-more={job.more ? "" : undefined}
              onPointerEnter={(e) => track(e, job.id)}
              onPointerMove={(e) => track(e, job.id)}
            >
              <h3 inert={full !== null}>
                <button
                  type="button"
                  className="strip-open"
                  aria-expanded={isOpen}
                  aria-controls={`job-${job.id}`}
                  onClick={() =>
                    isOpen && job.more ? expand(job.id) : setOpen(job.id)
                  }
                >
                  <Wordmark id={job.id} />
                  <span className="strip-year">{job.year}</span>
                  {isOpen && job.more && (
                    <span className="sr-only">{job.more.label}</span>
                  )}
                </button>
              </h3>
              <div
                className="strip-more"
                id={`job-${job.id}`}
                inert={full !== null}
              >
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
              {job.more && (
                <>
                  <div
                    className="strip-full"
                    id={`more-${job.id}`}
                    inert={!isFull}
                  >
                    <div>
                      <Case
                        job={job}
                        more={job.more}
                        ready={isOpen}
                        onClose={close}
                      />
                    </div>
                  </div>
                </>
              )}
            </li>
          );
        })}
      </ul>
      {/* Stands in for the cursor over a strip that can fill the row. */}
      <span className="strip-tag" ref={tag} aria-hidden="true">
        Open
      </span>
    </section>
  );
}
