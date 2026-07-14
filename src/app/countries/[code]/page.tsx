import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getCountry,
  getWeather,
  getIndicator,
} from "@/lib/api";

import IndicatorCard from "@/components/IndicatorCard";

interface Props {
  params: Promise<{ code: string }>;
}

export default async function CountryDetails({
  params,
}: Props) {
  const { code } = await params;

  const [country, population, gdp] = await Promise.all([
    getCountry(code),
    getIndicator(code, "SP.POP.TOTL"),
    getIndicator(code, "NY.GDP.MKTP.CD"),
  ]);

  if (!country) {
    notFound();
  }

  let weather = null;

  try {
    weather = await getWeather(
      country.latitude,
      country.longitude
    );
  } catch {
    weather = null;
  }

  return (
    <main className="max-w-5xl mx-auto p-8 text-white">

      {/* Back Button */}

      <Link
        href="/countries"
        className="inline-block mb-6 rounded-lg bg-blue-600 px-5 py-2 hover:bg-blue-700 transition"
      >
        ← Back to Countries
      </Link>

      {/* Heading */}

      <h1 className="text-4xl font-bold mb-8">
        {country.name}
      </h1>

      {/* Indicator Cards */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">

        <IndicatorCard
          title="Population"
          value={
            population
              ? population.toLocaleString()
              : "Data Unavailable"
          }
        />

        <IndicatorCard
          title="GDP (USD)"
          value={
            gdp
              ? `$${(gdp / 1_000_000_000).toFixed(
                  2
                )} Billion`
              : "Data Unavailable"
          }
        />

      </div>

      {/* General Information */}

      <div className="bg-slate-900 border border-slate-700 rounded-xl p-6 space-y-3 shadow-sm">

        <h2 className="text-blue-400 font-semibold mb-2">
          General Information
        </h2>

        <p>
          <span className="text-slate-400">
            ISO Code:
          </span>{" "}
          {country.iso2Code}
        </p>

        <p>
          <span className="text-slate-400">
            Capital:
          </span>{" "}
          {country.capitalCity || "N/A"}
        </p>

        <p>
          <span className="text-slate-400">
            Region:
          </span>{" "}
          {country.region.value}
        </p>

        <p>
          <span className="text-slate-400">
            Income:
          </span>{" "}
          {country.incomeLevel.value}
        </p>

        <p>
          <span className="text-slate-400">
            Latitude:
          </span>{" "}
          {country.latitude}
        </p>

        <p>
          <span className="text-slate-400">
            Longitude:
          </span>{" "}
          {country.longitude}
        </p>

      </div>

      {/* Weather */}

      <div className="mt-8 bg-slate-900 border border-slate-700 rounded-xl p-6">

        <h2 className="text-2xl font-bold mb-4">
          Current Weather
        </h2>

        {weather?.current_weather ? (
          <div className="grid md:grid-cols-2 gap-4">

            <p>
              🌡 Temperature:
              {" "}
              {weather.current_weather.temperature}°C
            </p>

            <p>
              💨 Wind Speed:
              {" "}
              {weather.current_weather.windspeed} km/h
            </p>

            <p>
              🌤 Weather Code:
              {" "}
              {weather.current_weather.weathercode}
            </p>

            <p>
              🌙 Day / Night:
              {" "}
              {weather.current_weather.is_day === 1
                ? "Day"
                : "Night"}
            </p>

            <p>
              🧭 Wind Direction:
              {" "}
              {weather.current_weather.winddirection}°
            </p>

            <p>
              🕒 Time:
              {" "}
              {weather.current_weather.time}
            </p>

          </div>
        ) : (
          <p className="italic text-slate-400">
            Weather information is not available.
          </p>
        )}

      </div>

    </main>
  );
}