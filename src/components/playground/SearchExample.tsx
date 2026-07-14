"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

import Input from "@/components/Input";

export default function SearchExample() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");

  // Read value from URL when page loads
  useEffect(() => {
    const currentSearch = searchParams.get("search") || "";
    setSearch(currentSearch);
  }, [searchParams]);

  // Update URL whenever input changes
  function handleSearch(value: string) {
    setSearch(value);

    const params = new URLSearchParams(searchParams.toString());

    if (value.trim() === "") {
      params.delete("search");
    } else {
      params.set("search", value);
    }

    router.replace(`${pathname}?${params.toString()}`, {
  scroll: false,
});
  }

  return (
    <div className="rounded-xl border border-gray-300 p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold">
        Experiment 5 — Search Parameters
      </h2>

      <Input
        value={search}
        onChange={handleSearch}
        placeholder="Search anything..."
      />

      <p className="mt-5 text-lg">
        Current Search:
        <span className="ml-2 font-bold text-blue-600">
          {search || "None"}
        </span>
      </p>

      <p className="mt-3 text-sm text-gray-500">
        The search value is stored in the URL.
      </p>
    </div>
  );
}