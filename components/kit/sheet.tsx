"use client";

import { type ReactNode, useEffect, useRef } from "react";

export function Close({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="close" onClick={onClick}>
      Close
      <svg viewBox="0 0 12 12" aria-hidden="true">
        <path d="M2 2L10 10M10 2L2 10" />
      </svg>
    </button>
  );
}

// A modal dialog that keeps the page still behind it and gives focus back.
export function Sheet({
  title,
  note,
  onClose,
  children,
}: {
  title: string;
  note: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    const before = document.activeElement as HTMLElement | null;
    el?.showModal();
    document.documentElement.dataset.locked = "";
    // A click on the backdrop lands on the dialog itself.
    const outside = (e: MouseEvent) => {
      if (e.target === el) el?.close();
    };
    el?.addEventListener("click", outside);
    return () => {
      el?.removeEventListener("click", outside);
      delete document.documentElement.dataset.locked;
      before?.focus({ preventScroll: true });
    };
  }, []);

  const close = () => dialog.current?.close();

  return (
    <dialog
      ref={dialog}
      className="sheet"
      aria-labelledby="sheet-title"
      onClose={onClose}
    >
      <div className="sheet-in">
        <header>
          <h2 className="sheet-title" id="sheet-title">
            {title}
          </h2>
          <p>{note}</p>
          <Close onClick={close} />
        </header>
        {children}
      </div>
    </dialog>
  );
}
