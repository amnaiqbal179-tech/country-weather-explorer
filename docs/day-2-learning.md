# Day 2 Learning - Country & Weather Explorer

## React Hooks

React Hooks are built-in functions that allow functional components to use React features such as state and lifecycle methods without writing class components.

---

## useState

The `useState` hook is used to create and manage state inside a component.

### Example

```tsx
const [count, setCount] = useState(0);
```

It returns:

- Current state value
- Function to update the value

I used useState for:

- Counter
- Search Input
- Filters
- API Loading
- Error Messages

---

## useEffect

The `useEffect` hook runs side effects inside a component.

Example uses:

- API Calling
- Timer
- Synchronizing URL parameters

Example:

```tsx
useEffect(() => {
  loadCountries();
}, []);
```

---

## Dependency Array

The dependency array tells React when the effect should run.

Example:

```tsx
useEffect(() => {
  console.log(search);
}, [search]);
```

This effect only runs when `search` changes.

---

## Cleanup Function

Cleanup is used to stop timers or subscriptions.

Example:

```tsx
useEffect(() => {
  const timer = setInterval(() => {
    setSeconds((prev) => prev + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

---

## useSearchParams

The `useSearchParams` hook is used to read values from the URL.

Example:

```
/countries?search=pakistan
```

I used it to:

- Read search value
- Read region filter
- Read income filter

---

## useRouter

The `useRouter` hook is used for navigation and updating URL search parameters.

Example:

```tsx
router.replace("/countries?search=pakistan");
```

---

## Route Params vs Search Params

### Route Params

Route params are part of the URL path.

Example:

```
/countries/PK
```

Here `PK` is the route parameter.

---

### Search Params

Search params appear after `?`.

Example:

```
/countries?search=pakistan&region=South Asia
```

These are used for filtering and searching.

---

## APIs Used

### World Bank Country API

Used for:

- Country Name
- Region
- Income Level
- Capital
- Latitude
- Longitude

---

### World Bank Indicator API

Used for:

- Population
- GDP

Indicators:

- SP.POP.TOTL
- NY.GDP.MKTP.CD

---

### Open-Meteo API

Used for:

- Temperature
- Wind Speed
- Wind Direction
- Weather Code
- Day/Night Status

---

## Problems Faced

During development I faced several issues:

- API response mismatch
- Undefined properties
- Dynamic routing errors
- TypeScript interface mismatch
- Weather API JSON parsing issue
- Missing values for aggregate regions

---

## Solutions

I solved these problems by:

- Creating proper TypeScript interfaces
- Using optional checks
- Adding loading, error and empty states
- Handling API failures using try/catch
- Using reusable components
- Validating API responses before rendering

---

## What I Learned

During Day 2 I learned:

- React Hooks
- useState
- useEffect
- URL Search Parameters
- Dynamic Routing
- API Integration
- TypeScript Interfaces
- Error Handling
- Reusable Components
- Next.js App Router