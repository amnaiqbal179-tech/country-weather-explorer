"use client";

import { useState } from "react";
import Button from "@/components/Button";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div className="rounded-xl border border-gray-300 p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold">
        Experiment 1 — useState Counter
      </h2>

      <p className="mb-6 text-xl">
        Current Count:
        <span className="ml-2 font-bold text-blue-600">
          {count}
        </span>
      </p>

      <div className="flex flex-wrap gap-4">
        <Button onClick={() => setCount(count + 1)}>
          Increase
        </Button>

        <Button onClick={() => setCount(count - 1)}>
          Decrease
        </Button>

        <Button
          className="bg-red-600 hover:bg-red-700"
          onClick={() => setCount(0)}
        >
          Reset
        </Button>
      </div>
    </div>
  );
}