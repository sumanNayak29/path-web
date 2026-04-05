import type { ReactNode } from 'react';

interface ButtonProps {
  variant?: 'primary' | 'ghost';
  href?: string;
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  fullWidth?: boolean;
}

export default function Button({
  variant = 'primary',
  href,
  children,
  onClick,
  type = 'button',
  className = '',
  fullWidth = false,
}: ButtonProps) {
  const base = [
    'inline-flex items-center justify-center gap-2',
    'font-semibold text-sm rounded-xl',
    'px-6 py-3',
    'transition-all duration-200',
    'cursor-pointer select-none',
    fullWidth ? 'w-full' : '',
    className,
  ].join(' ');

  const styles: Record<string, string> = {
    primary:
      'bg-gradient-to-br from-[#e50914] to-[#b00710] text-white hover:opacity-90 hover:-translate-y-px active:scale-95',
    ghost:
      'bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.12)] text-white hover:bg-[rgba(255,255,255,0.1)] hover:-translate-y-px active:scale-95',
  };

  if (href) {
    return (
      <a href={href} className={`${base} ${styles[variant]}`}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
}
