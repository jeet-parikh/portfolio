"use client";

import { useEffect, useState } from "react";
import { REPLAY } from "./entrance";
import { Arrow } from "./parts";
import { Title } from "./title";

const EMAIL = "jeet.parikh@yale.edu";

export function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <section className="frame" id="contact" aria-labelledby="contact-title">
      <div className="contact">
        <Title
          id="contact-title"
          className="contact-title"
          lines={["Say hello"]}
        />
        <div className="contact-row">
          <p className="contact-mail">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
          <button
            type="button"
            className="pill"
            onClick={() =>
              navigator.clipboard
                ?.writeText(EMAIL)
                .then(() => setCopied(true))
                .catch(() => {})
            }
          >
            {/* Both labels share one cell, so the button never changes width. */}
            <span className="swap" data-on={copied}>
              <span aria-hidden={copied}>Copy email</span>
              <span aria-hidden={!copied}>Copied</span>
            </span>
          </button>
          <output className="sr-only">{copied ? "Email copied" : ""}</output>
        </div>
        <footer>
          <span>© {new Date().getFullYear()} Jeet Parikh</span>
          <button
            type="button"
            className="text-link"
            onClick={() => dispatchEvent(new Event(REPLAY))}
          >
            Replay the entrance
          </button>
          <span className="contact-links">
            <a
              className="text-link"
              href="https://github.com/jeet-parikh"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <Arrow />
            </a>
            <a
              className="text-link"
              href="https://www.linkedin.com/in/parikhjeet"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <Arrow />
            </a>
          </span>
        </footer>
      </div>
    </section>
  );
}
