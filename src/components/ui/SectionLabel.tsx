import type { ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
}

export default function SectionLabel({ children }: SectionLabelProps) {
  return (
    <span className="inline-block text-[0.7rem] font-semibold uppercase tracking-[0.15em] text-[#e50914] bg-[rgba(229,9,20,0.1)] border border-[rgba(229,9,20,0.25)] px-4 py-1.5 rounded-full mb-4">
      {children}
    </span>
  );
}
