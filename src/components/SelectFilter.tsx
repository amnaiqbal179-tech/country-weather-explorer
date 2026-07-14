interface SelectFilterProps {
  value: string;
  onChange: (value: string) => void;
  options: string[];
}

export default function SelectFilter({
  value,
  onChange,
  options,
}: SelectFilterProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 outline-none"
    >
      <option value="">Select Category</option>

      {options.map((option) => (
        <option
          key={option}
          value={option}
        >
          {option}
        </option>
      ))}
    </select>
  );
}