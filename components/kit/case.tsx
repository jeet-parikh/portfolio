"use client";

import { useRef, useState } from "react";
import type { Experience, More } from "@/data/experience";
import { publicSrc } from "@/lib/base-path";
import { Arrow } from "./parts";

// What a strip holds once it fills the section: a few numbers, the products,
// and a look at whichever one is picked.
export function Case({
  job,
  more,
  ready,
  onClose,
}: {
  job: Experience;
  more: More;
  /** Fetch the pictures now, rather than when they come on screen. */
  ready: boolean;
  onClose: () => void;
}) {
  const [picked, setPicked] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const waiting = useRef(-1);

  return (
    <div className="case">
      <button type="button" className="case-close" onClick={onClose}>
        Close <kbd>esc</kbd>
      </button>

      <div className="case-side">
        <dl className="case-stats">
          {more.stats.map((stat) => (
            <div key={stat.label}>
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
        <p className="case-role">
          {job.title}
          <br />
          {job.dates}
        </p>
      </div>

      <ul className="case-list">
        {more.products.map((product, i) => (
          <li key={product.name}>
            <button
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              // A short wait, so crossing the list on the way to the link
              // doesn't change what it points to. Moving, not entering: the
              // list also slides in under a pointer that is standing still.
              onPointerMove={(e) => {
                if (e.pointerType !== "mouse" || waiting.current === i) return;
                waiting.current = i;
                timer.current = setTimeout(() => setPicked(i), 90);
              }}
              onPointerLeave={() => {
                waiting.current = -1;
                clearTimeout(timer.current);
              }}
            >
              {product.name}
            </button>
          </li>
        ))}
      </ul>

      <div className="case-view">
        <div className="case-shots bite">
          {more.products.map((product, i) => (
            // biome-ignore lint/performance/noImgElement: static export, already sized
            <img
              key={product.name}
              src={publicSrc(product.image)}
              alt={i === picked ? `${product.name}, on screen` : ""}
              width={1320}
              height={825}
              loading={ready ? "eager" : "lazy"}
              data-on={i === picked}
            />
          ))}
        </div>
        {/* All share one cell, so the panel is always as tall as the longest. */}
        <div className="case-notes">
          {more.products.map((product, i) => {
            const external = product.href.startsWith("http");
            return (
              <div key={product.name} data-on={i === picked}>
                <p>
                  {product.text} <strong>{product.fact}.</strong>
                </p>
                <a
                  className="text-link"
                  href={external ? product.href : publicSrc(product.href)}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {product.link}
                  <Arrow />
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
