"use client";

import { Suspense } from "react";

import Counter from "@/components/playground/Counter";
import ControlledInput from "@/components/playground/ControlledInput";
import Timer from "@/components/playground/Timer";
import ApiExample from "@/components/playground/ApiExample";
import SearchExample from "@/components/playground/SearchExample";
import MultiSearchExample from "@/components/playground/MultiSearchExample";
import LoadingState from "@/components/LoadingState";

export default function PlaygroundPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-8 text-center text-4xl font-bold">
        React Playground
      </h1>

      <div className="space-y-10">
        <Counter />

        <ControlledInput />

        <Timer />

        <ApiExample />

        <Suspense fallback={<LoadingState />}>
          <SearchExample />
        </Suspense>

        <Suspense fallback={<LoadingState />}>
          <MultiSearchExample />
        </Suspense>
      </div>
    </main>
  );
}