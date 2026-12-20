import { describe, upcoming, type Forecast } from "../lib/forecast";
import { HourlyChart } from "./HourlyChart";

export function CityCard({ forecast, hour }: { forecast: Forecast; hour: number }) {
  return (
    <div className="card">
      <h2>{forecast.city}</h2>
      <p>{describe(forecast)}</p>
      <HourlyChart points={upcoming(forecast, hour)} />
    </div>
  );
}
