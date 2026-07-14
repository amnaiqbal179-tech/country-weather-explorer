# 🌍 Country & Weather Explorer

A responsive Country & Weather Explorer built using **Next.js App Router**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Features

- Browse countries
- Search countries
- Filter by region
- Filter by income level
- URL search parameters
- Dynamic country details
- Population (World Bank Indicator API)
- GDP (World Bank Indicator API)
- Current Weather (Open-Meteo API)
- Loading State
- Error State
- Retry Button
- Empty State
- Responsive Design
- Reusable Components

---

## 🛠 Tech Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS

---

## APIs Used

### World Bank Country API

Provides:

- Country Name
- Region
- Income Level
- Capital
- Latitude
- Longitude

### World Bank Indicator API

Indicators:

- Population
- GDP

### Open-Meteo API

Provides:

- Temperature
- Wind Speed
- Weather Code
- Day/Night Status

---

## Project Routes

- `/`
- `/playground`
- `/countries`
- `/countries/[code]`

---

## Playground Experiments

- useState Counter
- Controlled Input
- useEffect Timer
- Public API Calling
- Search Parameters
- Multiple Search Parameters

---

## Reusable Components

- Navbar
- CountryCard
- CountryGrid
- IndicatorCard
- LoadingState
- ErrorState
- EmptyState
- CountrySearch
- CountryFilters

---

## Installation

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Open:

```
http://localhost:3000
```

---

## Project Structure

```text
src/
 ├── app/
 ├── components/
 ├── lib/
 ├── types/

docs/
 └── day-2-learning.md
```

---

## Learning Documentation

The project includes:

```
docs/day-2-learning.md
```

which explains:

- React Hooks
- useState
- useEffect
- useSearchParams
- useRouter
- APIs Used
- Problems Faced
- Solutions
- Learning Outcomes

---

## Author

**Amna Iqbal**