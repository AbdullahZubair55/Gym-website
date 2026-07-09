export function Marquee({
  items,
  className = "",
  reverse = false,
}: {
  items: string[];
  className?: string;
  reverse?: boolean;
}) {
  const row = [...items, ...items, ...items];
  return (
    <div className={`overflow-hidden ${className}`}>
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ animationDirection: reverse ? "reverse" : "normal" }}
      >
        {row.map((t, i) => (
          <span key={i} className="display mx-6 text-6xl md:text-8xl">
            {t}
            <span className="mx-6 text-primary">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
