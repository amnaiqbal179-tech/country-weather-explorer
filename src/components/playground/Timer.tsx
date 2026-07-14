"use client";

import { useEffect, useState } from "react";

export default function Timer() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl border border-gray-300 p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold">
        Experiment 3 — useEffect Timer
      </h2>

      <p className="text-lg">
        You have stayed on this page for:
      </p>

      <h3 className="mt-3 text-4xl font-bold text-green-600">
        {seconds} Seconds
      </h3>

      <p className="mt-4 text-gray-500">
        This timer updates every second using useEffect().
      </p>
    </div>
  );
}