"use client";

import { Country } from "@/types/country";
import CountryCard from "./CountryCard";

interface Props {
  countries: Country[];
}

export default function CountryGrid({ countries }: { countries: Country[] }) {
  // Agar countries na hon toh user ko message dikhayein
  if (countries.length === 0) {
    return (
      <div className="mt-12 text-center text-slate-400">
        <p>No countries found matching your criteria.</p>
      </div>
    );
  }

  return (
    // Responsive grid: 1 col (mobile), 2 cols (tablet), 4 cols (desktop)
    <div className="mt-10 grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-4">
      {countries.map((country) => (
        <CountryCard
          key={country.iso2Code}
          country={country}
        />
      ))}
    </div>
  );
}