import type { ReactNode } from 'react';

interface Props {
  title: string;
  value: string | number;
  icon: ReactNode;
}

export default function StatCard({ title, value, icon }: Props) {
  return (
    <div className="relative overflow-hidden bg-[#101010] text-white border border-[#d4af37]/40 p-7 shadow-lg hover:border-[#d4af37] transition-all duration-300">

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#850d20] via-[#d4af37] to-[#850d20]" />

      <div className="flex items-center justify-between gap-3">
        <p className="text-xs uppercase tracking-widest text-[#d4af37]">
          {title}
        </p>

        <div className="p-3 border border-[#d4af37]/30 rounded-full text-[#d4af37]">
          {icon}
        </div>
      </div>

      <p className="text-4xl font-serif mt-6">
        {value}
      </p>

      <div className="w-12 h-px bg-[#d4af37] mt-5" />
    </div>
  );
}