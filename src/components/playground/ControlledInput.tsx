"use client";

import { useState } from "react";
import Button from "@/components/Button";
import Input from "@/components/Input";

export default function ControlledInput() {
  const [name, setName] = useState("");

  return (
    <div className="rounded-xl border border-gray-300 p-6 shadow-md">
      <h2 className="mb-4 text-2xl font-semibold">
        Experiment 2 — Controlled Input
      </h2>

      <Input
        value={name}
        onChange={setName}
        placeholder="Enter your name..."
      />

      <p className="mt-5 text-lg">
        Hello,{" "}
        <span className="font-bold text-blue-600">
          {name || "Guest"}
        </span>
      </p>

      <div className="mt-5">
        <Button
          className="bg-red-600 hover:bg-red-700"
          onClick={() => setName("")}
        >
          Clear
        </Button>
      </div>
    </div>
  );
}