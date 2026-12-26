export function Title({
  id,
  lines,
  className = "",
}: {
  id: string;
  lines: string[];
  className?: string;
}) {
  return (
    <h2 className={`title ${className}`} id={id} data-reveal="rise">
      {lines.map((line, i) => (
        <span className="lift" key={line}>
          <span style={{ transitionDelay: `${i * 80}ms` }}>
            {line}
            {i < lines.length - 1 && " "}
          </span>
        </span>
      ))}
    </h2>
  );
}
