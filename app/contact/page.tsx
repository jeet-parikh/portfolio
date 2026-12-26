"use client";

import { useEffect } from "react";

export default function ContactRedirect() {
  useEffect(() => {
    window.location.replace(
      `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/#contact`,
    );
  }, []);

  return (
    <main className="redirect">
      <a href={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/#contact`}>
        Continue
      </a>
    </main>
  );
}
