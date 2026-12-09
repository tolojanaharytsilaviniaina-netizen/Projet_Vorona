import type { ButtonHTMLAttributes } from 'react';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
}

export function Button({ loading = false, disabled, className = '', children, ...props }: Props) {
  return (
    <button
      disabled={loading || disabled}
      className={`w-full rounded-xl bg-cardinal px-4 py-3 font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    >
      {loading ? 'Envoi en cours...' : children}
    </button>
  );
}