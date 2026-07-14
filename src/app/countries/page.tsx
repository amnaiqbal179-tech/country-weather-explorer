import { Suspense } from "react";
import CountriesPage from "@/components/countries/CountriesPage";
import LoadingState from "@/components/LoadingState";

export default function Page() {
  return (
    <main className="min-h-screen bg-[#020617] text-white p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-black mb-4 tracking-tighter">
          Explore Countries
        </h1>

        <p className="text-slate-400 mb-10 text-lg">
          Browse and query indicators sourced directly from the World Bank API.
        </p>

        <Suspense fallback={<LoadingState />}>
          <CountriesPage />
        </Suspense>
      </div>
    </main>
  );
}