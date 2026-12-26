"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { BostonFlight } from "@/components/site/boston-flight";
import { TravelMap } from "@/components/site/travel-map";
import { type Photo, photos } from "@/data/photos";
import { visitedCountries } from "@/data/travel";
import { publicSrc } from "@/lib/base-path";
import { Close, Sheet } from "./sheet";
import { Title } from "./title";

// The collage. Slots are laid out in kit.css; the rest live in the viewer.
const collage = ["3157", "5170", "3815", "3501", "5553", "6151"];

type Morph = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => {
    finished: Promise<void>;
  };
};

// Swaps the DOM while the browser carries the photo from one place to the other.
function morph(update: () => void | Promise<void>, after?: () => void) {
  const doc = document as Morph;
  if (
    !doc.startViewTransition ||
    matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    void update();
    after?.();
    return;
  }
  doc
    .startViewTransition(update)
    .finished.catch(() => {})
    .then(after);
}

const loaded = (src: string) => {
  const img = new Image();
  img.src = src;
  return Promise.race([
    img.decode().catch(() => {}),
    new Promise<void>((done) => setTimeout(done, 350)),
  ]);
};

export function Life() {
  const [photo, setPhoto] = useState<number | null>(null);
  const [extra, setExtra] = useState<"map" | "game" | null>(null);
  const frames = useRef(new Map<string, HTMLButtonElement>());

  const show = async (index: number) => {
    const from = frames.current.get(photos[index].id);
    await loaded(publicSrc(photos[index].src));
    if (from) from.style.viewTransitionName = "photo";
    morph(() => {
      if (from) from.style.viewTransitionName = "";
      flushSync(() => setPhoto(index));
    });
  };

  const hide = useCallback((index: number) => {
    const to = frames.current.get(photos[index].id);
    morph(
      () => {
        flushSync(() => setPhoto(null));
        if (to) to.style.viewTransitionName = "photo";
      },
      () => {
        if (to) to.style.viewTransitionName = "";
      },
    );
  }, []);

  return (
    <section className="frame" id="life" aria-labelledby="life-title">
      <div className="life">
        <div className="collage">
          <Title
            id="life-title"
            className="life-title"
            lines={["Off the", "clock"]}
          />
          <p className="note life-note">
            I’m from Irvine, root for Boston, and travel whenever I can. These
            are from my camera roll.
          </p>
          {collage.map((id) => {
            const index = photos.findIndex((p) => p.id === id);
            const p = photos[index];
            return (
              <button
                key={id}
                ref={(el) => {
                  if (el) frames.current.set(id, el);
                  else frames.current.delete(id);
                }}
                type="button"
                className={`shot shot-${id}`}
                data-reveal="cut"
                aria-label={`Open photo. ${p.alt}`}
                onClick={() => show(index)}
                onPointerEnter={() => {
                  new Image().src = publicSrc(p.src);
                }}
              >
                <span className="bite">
                  {/* biome-ignore lint/performance/noImgElement: static export */}
                  <img
                    src={publicSrc(p.src)}
                    alt=""
                    width={p.width}
                    height={p.height}
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <svg viewBox="0 0 12 12" className="plus" aria-hidden="true">
                  <path d="M6 1.5V10.5M1.5 6H10.5" />
                </svg>
              </button>
            );
          })}
        </div>
        <div className="doors">
          <button type="button" className="door" onClick={() => show(0)}>
            <span className="door-name">All {photos.length} photos</span>
            <span className="door-note">Open them full screen.</span>
          </button>
          <button
            type="button"
            className="door"
            onClick={() => setExtra("map")}
          >
            <span className="door-name">Travel map</span>
            <span className="door-note">
              {visitedCountries.length} countries so far. Drag it around.
            </span>
          </button>
          <button
            type="button"
            className="door"
            onClick={() => setExtra("game")}
          >
            <span className="door-name">Boston Flight</span>
            <span className="door-note">
              A small game. Pick the Celtics or the Patriots.
            </span>
          </button>
        </div>
      </div>

      {photo !== null && (
        <Viewer index={photo} onMove={setPhoto} onClose={hide} />
      )}
      {extra === "map" && (
        <Sheet
          title="Travel map"
          note={`${visitedCountries.length} countries so far.`}
          onClose={() => setExtra(null)}
        >
          <TravelMap />
        </Sheet>
      )}
      {extra === "game" && (
        <Sheet
          title="Boston Flight"
          note="Get through the gates."
          onClose={() => setExtra(null)}
        >
          <BostonFlight />
        </Sheet>
      )}
    </section>
  );
}

function Viewer({
  index,
  onMove,
  onClose,
}: {
  index: number;
  onMove: (index: number) => void;
  onClose: (index: number) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const photo: Photo = photos[index];

  useLayoutEffect(() => {
    const el = dialog.current;
    const before = document.activeElement as HTMLElement | null;
    el?.showModal();
    document.documentElement.dataset.locked = "";
    return () => {
      // The page can't take focus back while the dialog is still modal.
      el?.close();
      delete document.documentElement.dataset.locked;
      before?.focus({ preventScroll: true });
    };
  }, []);

  const step = (by: number) => {
    const next = (index + by + photos.length) % photos.length;
    onMove(next);
    new Image().src = publicSrc(
      photos[(next + by + photos.length) % photos.length].src,
    );
  };

  return (
    <dialog
      ref={dialog}
      className="viewer"
      aria-label="Photos"
      onCancel={(e) => {
        e.preventDefault();
        onClose(index);
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      <figure>
        {/* biome-ignore lint/performance/noImgElement: static export */}
        <img
          key={photo.id}
          src={publicSrc(photo.src)}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          style={
            {
              "--ratio": photo.width / photo.height,
            } as React.CSSProperties
          }
        />
        <figcaption>
          <strong>{photo.place}</strong>
          <span>{photo.caption}</span>
        </figcaption>
      </figure>
      <div className="viewer-bar">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous photo"
        >
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M10.5 6H1.5M5 2.4L1.5 6L5 9.6" />
          </svg>
        </button>
        <span aria-live="polite">
          {index + 1} of {photos.length}
        </span>
        <button type="button" onClick={() => step(1)} aria-label="Next photo">
          <svg viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1.5 6H10.5M7 2.4L10.5 6L7 9.6" />
          </svg>
        </button>
      </div>
      <Close onClick={() => onClose(index)} />
    </dialog>
  );
}
