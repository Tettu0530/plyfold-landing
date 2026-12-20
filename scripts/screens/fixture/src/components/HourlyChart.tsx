import type { HourlyPoint } from "../lib/forecast";

const WIDTH = 320;
const HEIGHT = 96;

export function HourlyChart({ points }: { points: HourlyPoint[] }) {
  if (points.length < 2) return null;
  const temps = points.map((p) => p.temp);
  const min = Math.min(...temps);
  const span = Math.max(...temps) - min || 1;
  const step = WIDTH / (points.length - 1);
  const path = points
    .map((p, i) => `${i ? "L" : "M"}${i * step},${HEIGHT - ((p.temp - min) / span) * HEIGHT}`)
    .join(" ");
  return (
    <svg className="hourly" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label="Temperature, next 12 hours">
      <path d={path} fill="none" stroke="currentColor" strokeWidth={2} />
    </svg>
  );
}
