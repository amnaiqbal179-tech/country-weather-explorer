export default function Loading() {
  return (
    <main className="max-w-5xl mx-auto p-8">
      <div className="animate-pulse space-y-8">
        
        {/* Title Placeholder */}
        <div className="h-10 w-72 rounded bg-gray-200"></div>

        {/* Indicators Section Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-24 rounded-xl bg-gray-200"></div>
          <div className="h-24 rounded-xl bg-gray-200"></div>
        </div>

        {/* General Info Skeleton */}
        <div className="rounded-xl border p-6 space-y-4">
          <div className="h-6 w-32 rounded bg-gray-200 mb-4"></div>
          <div className="h-5 w-64 rounded bg-gray-200"></div>
          <div className="h-5 w-56 rounded bg-gray-200"></div>
          <div className="h-5 w-60 rounded bg-gray-200"></div>
          <div className="h-5 w-48 rounded bg-gray-200"></div>
        </div>

        {/* Weather Section Skeleton */}
        <div className="rounded-xl border p-6 space-y-4">
          <div className="h-6 w-40 rounded bg-gray-200 mb-4"></div>
          <div className="h-5 w-full rounded bg-gray-200"></div>
          <div className="h-5 w-full rounded bg-gray-200"></div>
        </div>

      </div>
    </main>
  );
}