import clsx from 'clsx';
import type { ReactNode } from 'react';

type CounterButtonProps = {
  onClick: () => void;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'danger';
  ariaLabel?: string;
};

export default function CounterButton({ onClick, children, variant = 'primary', ariaLabel }: CounterButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      className={clsx(
        'inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-150 active:scale-95 shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2',
        variant === 'primary' && 'bg-brand text-white hover:bg-brand-dark px-6 py-3 text-lg focus:ring-brand',
        variant === 'secondary' && 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50 px-6 py-3 text-lg focus:ring-slate-300',
        variant === 'danger' && 'bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 px-4 py-2 text-sm focus:ring-red-200',
      )}
    >
      {children}
    </button>
  );
}
