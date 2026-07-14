"use client";

import Link from "next/link";
import { Country } from "@/types/country";

interface Props {
  country: Country;
}

export default function CountryCard({ country }: Props) {
  return (
    <Link href={`/countries/${country.id.toLowerCase()}`}>
      <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg transition-all duration-300 hover:border-blue-500/50 hover:shadow-blue-500/10 hover:-translate-y-1">
        
        {/* Header with Name and ISO Code */}
        <div className="flex justify-between items-start mb-5">
          <h2 className="text-xl font-bold text-white leading-tight">
            {country.name}
          </h2>
          <span className="bg-blue-900/40 text-blue-300 text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wider">
            {country.iso2Code}
          </span>
        </div>

        {/* Details Section */}
        <div className="space-y-3 text-sm">
          <DetailRow label="Capital" value={country.capitalCity || "N/A"} />
          <DetailRow label="Region" value={country.region?.value || "N/A"} />
          <DetailRow label="Income" value={country.incomeLevel?.value || "N/A"} />
        </div>

        {/* Footer Action */}
        <div className="mt-6 pt-4 border-t border-slate-800 text-blue-400 font-semibold text-sm flex items-center gap-1 hover:gap-2 transition-all">
          View Details <span className="text-lg">→</span>
        </div>
      </div>
    </Link>
  );
}

// Sub-component for clean layout
function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}:</span>
      <span className="text-slate-200 truncate ml-2 text-right">{value}</span>
    </div>
  );
}