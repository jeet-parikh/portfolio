// The JP mark, redrawn from public/brand/jp-concept.png. Every cut through
// it sits at 44 degrees, which is the angle the rest of the site borrows.
export const MARK_PIECES = [
  "M504 305H678L595 385.2V700L504 787.9Z",
  "M290 685H387V827H501.6L595 736.8V864L536 921H290Z",
  "M713 306L905 443A158 158 0 0 1 975 577A152 152 0 0 1 823 729H715V921H574.4L622 875V712.1L706 631H819A54 54 0 0 0 847 528L715 436V585.2L622 675V393.9Z",
];

export function Mark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="290 305 685 616"
      fill="currentColor"
      aria-hidden="true"
    >
      {MARK_PIECES.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
