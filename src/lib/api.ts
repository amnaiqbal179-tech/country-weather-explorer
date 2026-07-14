import { Country } from "@/types/country";
import { WeatherResponse } from "@/types/weather";

const WB_BASE = "https://api.worldbank.org/v2";

/**
 * Fetch all countries
 */
export async function getCountries(): Promise<Country[]> {
  try {
    const res = await fetch(`${WB_BASE}/country?format=json&per_page=300`, {
      next: { revalidate: 3600 } // Cache data for 1 hour
    });
    if (!res.ok) throw new Error("Failed to fetch countries");
    const data = await res.json();
    return data[1] || [];
  } catch (error) {
    console.error("Error fetching countries:", error);
    return [];
  }
}

/**
 * Fetch specific country details
 */
export async function getCountry(code: string): Promise<Country | null> {
  try {
    const res = await fetch(`${WB_BASE}/country/${code}?format=json`);
    if (!res.ok) return null;
    const data = await res.json();
    return data[1]?.[0] ?? null;
  } catch {
    return null;
  }
}

/**
 * Fetch Indicator Data (Population: SP.POP.TOTL, GDP: NY.GDP.MKTP.CD)
 */
export async function getIndicator(code: string, indicatorId: string): Promise<number | null> {
  try {
    const res = await fetch(
      `${WB_BASE}/country/${code}/indicator/${indicatorId}?format=json&date=2023`,
      { next: { revalidate: 86400 } } // Cache for 24 hours
    );
    const data = await res.json();
    return data[1]?.[0]?.value ?? null;
  } catch {
    return null;
  }
}

/**
 * Fetch Current Weather
 */
export async function getWeather(latitude: string, longitude: string): Promise<WeatherResponse | null> {
  if (!latitude || !longitude) return null;

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
    );
    if (!res.ok) return null;
    return await res.json();
  } catch (error) {
    console.error("Error fetching weather:", error);
    return null;
  }
}