import type { SelectHTMLAttributes } from "react";

type Option = {
  value: string;
  label: string;
};

type SelectProps = {
  label: string;
  options?: Option[];
  error?: string;
} & SelectHTMLAttributes<HTMLSelectElement>;

export default function Select({
  label,
  options = [],
  error,
  children,
  ...props
}: SelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm font-medium text-slate-700">
        {label}
      </label>

      <select
        {...props}
        className={`
          px-3 py-2 border rounded-md bg-white
          focus:outline-none focus:ring-2 focus:ring-slate-400
          ${error ? "border-red-500" : "border-slate-300"}
        `}
      >
        <option value="">Selecione</option>

        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}

        {children}
      </select>

      {error && (
        <span className="text-xs text-red-600">
          {error}
        </span>
      )}
    </div>
  );
}
