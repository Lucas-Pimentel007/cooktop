import type { ReactNode } from 'react';

interface CtaButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  type?: 'button' | 'submit';
}

export function scrollToPlans(): void {
  const el = document.getElementById('planos');
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export function CtaButton({
  children,
  onClick,
  className = '',
  type = 'button',
}: CtaButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#1B8733] px-6 py-4 text-center text-sm sm:text-base font-bold uppercase tracking-wide text-white shadow-[0_8px_24px_rgba(27,135,51,0.35)] transition-all duration-150 hover:bg-[#16722B] hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#B5ED3D]/70 cursor-pointer min-h-[52px] ${className}`}
    >
      {children}
    </button>
  );
}
