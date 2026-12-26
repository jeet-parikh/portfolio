"use client";

import { useEffect, useRef, useState } from "react";

const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "life", label: "Life" },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [slot, setSlot] = useState({ x: 0, w: 0 });
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    // The current section is the last one whose top has passed mid-screen.
    const read = () => {
      frame = 0;
      let current: string | null = null;
      for (const { id } of links) {
        const top = document.getElementById(id)?.getBoundingClientRect().top;
        if (top !== undefined && top < innerHeight * 0.5) current = id;
      }
      setActive(current);
    };
    const queue = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", queue);
      removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    const measure = () => {
      const el = nav.current?.querySelector<HTMLElement>(`[href="#${active}"]`);
      if (el) setSlot({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    document.fonts?.ready.then(measure);
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [active]);

  return (
    <nav ref={nav} className="nav" aria-label="Main">
      <span
        className="nav-slot"
        data-on={active !== null}
        style={{ transform: `translateX(${slot.x}px)`, width: slot.w }}
        aria-hidden="true"
      />
      {links.map(({ id, label }) => (
        <a
          key={id}
          href={`#${id}`}
          aria-current={active === id ? "true" : undefined}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}
