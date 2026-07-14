"use client";

interface Props {
  error: Error;
  reset: () => void;
}

export default function Error({
  error,
  reset,
}: Props) {
  return (
    <main className="max-w-xl mx-auto p-10 text-center">

      <h1 className="text-3xl font-bold text-red-600">
        Something went wrong
      </h1>

      <p className="mt-4 text-gray-600">
        {error.message}
      </p>

      <button
        onClick={reset}
        className="mt-6 rounded bg-blue-600 px-6 py-2 text-white hover:bg-blue-700"
      >
        Try Again
      </button>

    </main>
  );
}