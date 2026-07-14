export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-[90vh] max-w-7xl flex-col items-center justify-center px-6 text-center">
      <h1 className="mb-6 text-5xl font-bold text-blue-700">
        🌍 Global Country & Weather Explorer
      </h1>

      <p className="max-w-2xl text-lg text-gray-600">
        Explore countries around the world, view detailed information,
        population, GDP, and live weather using the World Bank API and
        Open-Meteo API.
      </p>
    </main>
  );
}