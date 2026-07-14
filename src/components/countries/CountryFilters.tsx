"use client";

import SelectFilter from "@/components/SelectFilter";

interface CountryFiltersProps {
  region: string;
  income: string;

  onRegionChange: (value: string) => void;
  onIncomeChange: (value: string) => void;
}

const regions = [
  "",
  "East Asia & Pacific",
  "Europe & Central Asia",
  "Latin America & Caribbean",
  "Middle East & North Africa",
  "North America",
  "South Asia",
  "Sub-Saharan Africa",
];

const incomeLevels = [
  "",
  "High income",
  "Upper middle income",
  "Lower middle income",
  "Low income",
];

export default function CountryFilters({
  region,
  income,
  onRegionChange,
  onIncomeChange,
}: CountryFiltersProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div>
        <label className="mb-2 block text-sm font-medium">
          Region
        </label>

        <SelectFilter
          value={region}
          onChange={onRegionChange}
          options={regions.filter(Boolean)}
        />
      </div>

      <div>
        <label className="mb-2 block text-sm font-medium">
          Income Level
        </label>

        <SelectFilter
          value={income}
          onChange={onIncomeChange}
          options={incomeLevels.filter(Boolean)}
        />
      </div>
    </div>
  );
}