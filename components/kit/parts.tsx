import type { ReactNode } from "react";
import type { Project } from "@/data/projects";
import { publicSrc } from "@/lib/base-path";
import { previews } from "./previews";

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2 10L10 2.3M3.6 2H10.3V8.7" />
    </svg>
  );
}

export function Check({ on }: { on: boolean }) {
  return (
    <span className="check" data-on={on} aria-hidden="true">
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M2.2 6.4L4.9 9L9.8 3.2" />
      </svg>
    </span>
  );
}

export function Pill({
  href,
  solid,
  children,
}: {
  href: string;
  solid?: boolean;
  children: ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      className={solid ? "pill pill-solid" : "pill"}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
      <Arrow />
    </a>
  );
}

export const productHref = (id: Project["id"]) => publicSrc(`/work/${id}/`);

// The title is the link; it stretches over the whole tile.
export function ProjectTile({ project }: { project: Project }) {
  const Preview = previews[project.id];
  return (
    <article className={`tile tile-${project.id}`}>
      <div className="plate" data-reveal="cut" aria-hidden="true">
        <div className="bite plate-ground">
          <Preview />
        </div>
        <span className="corner">
          <Arrow />
        </span>
      </div>
      <h3 className="tile-title">
        <a href={productHref(project.id)}>{project.title}</a>
      </h3>
      <p className="tile-text">{project.line}</p>
    </article>
  );
}
