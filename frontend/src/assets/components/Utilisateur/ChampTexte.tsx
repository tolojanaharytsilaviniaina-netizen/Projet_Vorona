import type { ReactNode } from 'react';

interface Props {
  id: string;
  label: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  value: string;
  onChange: (valeur: string) => void;
  droite?: ReactNode;
}

export function ChampTexte({
  id, label, type = 'text', placeholder, autoComplete, value, onChange, droite,
}: Props) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-semibold text-oxford">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required
          className={`w-full rounded-lg border border-oxford/40 px-3 py-2 text-oxford outline-none focus:border-cardinal focus:ring-2 focus:ring-cardinal/30 ${
            droite ? 'pr-11' : ''
          }`}
        />
        {droite && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">{droite}</div>
        )}
      </div>
    </div>
  );
}