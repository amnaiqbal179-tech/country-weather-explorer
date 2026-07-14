"use client";

import Input from "@/components/Input";

interface CountrySearchProps {
  value: string;
  onChange: (value: string) => void;
}

export default function CountrySearch({
  value,
  onChange,
}: CountrySearchProps) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        Search Country
      </label>

      <Input
        value={value}
        onChange={onChange}
        placeholder="Search by country name..."
      />
    </div>
  );
}