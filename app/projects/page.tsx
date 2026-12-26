"use client";

import { useEffect } from "react";

export default function ProjectsRedirect() {
  useEffect(() => {
    window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/#work`);
  }, []);

  return (
    <main className="redirect">
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/#work`}>
        Continue to the work
      </a>
    </main>
  );
}
