"use client";

import { useEffect } from "react";

export default function AboutRedirect() {
  useEffect(() => {
    window.location.replace(`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/#top`);
  }, []);

  return (
    <main className="redirect">
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/#top`}>Continue</a>
    </main>
  );
}
