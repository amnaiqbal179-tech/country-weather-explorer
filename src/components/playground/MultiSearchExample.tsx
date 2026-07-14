"use client";

import { useEffect, useState } from "react";
import {
  usePathname,
  useRouter,
  useSearchParams,
} from "next/navigation";

import Input from "@/components/Input";
import SelectFilter from "@/components/SelectFilter";

export default function MultiSearchExample() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    setSearch(searchParams.get("search") || "");
    setCategory(searchParams.get("category") || "");
  }, [searchParams]);

  function updateParams(
    key: string,
    value: string
  ) {
    const params = new URLSearchParams(
      searchParams.toString()
    );

    if (value.trim() === "") {
      params.delete(key);
    } else {
      params.set(key, value);
    }

    router.replace(`${pathname}?${params.toString()}`, {
  scroll: false,
});
  }

  return (
    <div className="rounded-xl border border-gray-300 p-6 shadow-md">
      <h2 className="mb-6 text-2xl font-semibold">
        Experiment 6 — Multiple Search Parameters
      </h2>

      <div className="grid gap-4 md:grid-cols-2">
        <Input
          value={search}
          onChange={(value) => {
            setSearch(value);
            updateParams("search", value);
          }}
          placeholder="Search..."
        />

        <SelectFilter
          value={category}
          onChange={(value) => {
            setCategory(value);
            updateParams("category", value);
          }}
          options={[
            "Technology",
            "Science",
            "Education",
            "Business",
          ]}
        />
      </div>

      <div className="mt-6 space-y-2">
        <p>
          Search:
          <span className="ml-2 font-bold text-blue-600">
            {search || "None"}
          </span>
        </p>

        <p>
          Category:
          <span className="ml-2 font-bold text-green-600">
            {category || "None"}
          </span>
        </p>
      </div>
    </div>
  );
}