"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import { Country } from "@/types/country"; 
import { getCountries } from "@/lib/api";

import CountrySearch from "./CountrySearch";
import CountryFilters from "./CountryFilters";
import CountryGrid from "./CountryGrid";

import LoadingState from "@/components/LoadingState";
import ErrorState from "@/components/ErrorState";
import EmptyState from "@/components/EmptyState";

export default function CountriesPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [income, setIncome] = useState("");

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setRegion(searchParams.get("region") || "");
    setIncome(searchParams.get("income") || "");
  }, [searchParams]);

  function updateQuery(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (value.trim() === "") params.delete(key);
    else params.set(key, value);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  }

  async function loadCountries() {
    try {
      setLoading(true);
      setError("");
      const data = await getCountries();
      setCountries(data);
    } catch {
      setError("Failed to load countries.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCountries();
  }, []);

  const filteredCountries = useMemo(() => {
    return countries.filter((country) => {
      const matchesSearch = search === "" || country.name.toLowerCase().includes(search.toLowerCase());
      const matchesRegion = region === "" || country.region.value === region;
      const matchesIncome = income === "" || country.incomeLevel.value === income;
      return matchesSearch && matchesRegion && matchesIncome;
    });
  }, [countries, search, region, income]);

  return (
    // Yahan main container ko black background diya gaya hai
    <main className="min-h-screen bg-[#020617] text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-2 text-5xl font-black text-white tracking-tighter text-center">
          Explore Countries
        </h1>
        <p className="mb-10 text-center text-slate-400">
          Browse and query indicators sourced directly from the World Bank API.
        </p>

        {/* Filter Section Container */}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-lg space-y-6">
          <CountrySearch
            value={search}
            onChange={(value) => {
              setSearch(value);
              updateQuery("search", value);
            }}
          />
          <div className="border-t border-slate-800 pt-6">
            <CountryFilters
              region={region}
              income={income}
              onRegionChange={(value) => {
                setRegion(value);
                updateQuery("region", value);
              }}
              onIncomeChange={(value) => {
                setIncome(value);
                updateQuery("income", value);
              }}
            />
          </div>
        </div>

        {/* States Display */}
        {loading && <div className="mt-10"><LoadingState /></div>}
        {!loading && error && <div className="mt-10"><ErrorState message={error} onRetry={loadCountries} /></div>}
        {!loading && !error && filteredCountries.length === 0 && <div className="mt-10"><EmptyState /></div>}

        {!loading && !error && filteredCountries.length > 0 && (
          <CountryGrid countries={filteredCountries} />
        )}
      </div>
    </main>
  );
}