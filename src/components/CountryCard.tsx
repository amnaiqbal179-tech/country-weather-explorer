"use client";

import Link from "next/link";
import { Country } from "@/types/country";

interface Props {
  country: Country;
}

export default function CountryCard({ country }: Props) {
  return (
    <Link href={`/countries/${country.iso2Code}`}>
      <div className="rounded-xl border p-5 shadow hover:shadow-lg transition cursor-pointer">
        <h2 className="text-xl font-bold">
          {country.name}
        </h2>

        <p>
          <strong>ISO Code:</strong> {country.iso2Code}
        </p>

        <p>
          <strong>Capital:</strong>{" "}
          {country.capitalCity || "N/A"}
        </p>

        <p>
          <strong>Region:</strong>{" "}
          {country.region?.value || "N/A"}
        </p>

        <p>
          <strong>Income Level:</strong>{" "}
          {country.incomeLevel?.value || "N/A"}
        </p>
      </div>
    </Link>
  );
}