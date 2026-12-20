export interface Forecast {
  city: string;
  high: number;
  low: number;
  rain: number;
  hourly: HourlyPoint[];
}

export interface HourlyPoint {
  hour: number;
  temp: number;
  rain: number;
}

export async function fetchForecast(city: string): Promise<Forecast> {
  const res = await fetch(`/api/forecast?city=${encodeURIComponent(city)}&hourly=24`);
  if (!res.ok) throw new Error(`Forecast for ${city} failed: ${res.status}`);
  return res.json();
}

export function describe(f: Forecast): string {
  return `${f.city}: ${f.high}° / ${f.low}°`;
}

/** The next `hours` points, starting at the current hour */
export function upcoming(f: Forecast, from: number, hours = 12): HourlyPoint[] {
  const start = f.hourly.findIndex((p) => p.hour >= from);
  return start < 0 ? [] : f.hourly.slice(start, start + hours);
}
