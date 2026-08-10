const GRID = [8, 16, 24];

const DOT_COLORS = [
  "var(--teal)",
  "var(--gold)",
  "var(--burgundy)",
  "var(--gold)",
  "var(--teal)",
  "var(--gold)",
  "var(--burgundy)",
  "var(--gold)",
  "var(--teal)",
];

export default function LatticeMark({ className = "" }: { className?: string }) {
  const dots = GRID.flatMap((y) => GRID.map((x) => ({ x, y })));

  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      {GRID.map((pos) => (
        <line
          key={`v-${pos}`}
          x1={pos}
          y1={4}
          x2={pos}
          y2={28}
          stroke="var(--rule)"
          strokeWidth="1"
        />
      ))}
      {GRID.map((pos) => (
        <line
          key={`h-${pos}`}
          x1={4}
          y1={pos}
          x2={28}
          y2={pos}
          stroke="var(--rule)"
          strokeWidth="1"
        />
      ))}
      {dots.map(({ x, y }, i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={2} fill={DOT_COLORS[i]} />
      ))}
    </svg>
  );
}
