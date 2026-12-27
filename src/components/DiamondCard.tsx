import { ArrowUpRight } from 'lucide-react';
import DiamondImage from './DiamondImage';
import { Link } from 'react-router-dom';
import type { Diamond } from '../types';

export default function DiamondCard({ diamond }: { diamond: Diamond }) {
  return (
    <Link
      to={`/inventory/${diamond.id}`}
      className="group block bg-white dark:bg-[#141414] border border-[#d4af37]/30 hover:border-[#d4af37] hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
    >
      <div className="relative overflow-hidden bg-[#080808] h-52 flex items-center justify-center">

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#d4af3725,transparent_70%)]" />

        <span className={`absolute z-20 top-4 left-4 text-xs font-bold rounded-md uppercase tracking-widest px-3 py-2 ${
          diamond.status === 'available'
            ? 'bg-[#d4af37] text-black'
            : 'bg-[#b5122b] text-white'
        }`}>
          {diamond.status === 'sold' ? 'SOLD' : 'AVAILABLE'}
        </span>

        <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
        <DiamondImage shape={diamond.shape} color={diamond.color} />
        </div>

        <ArrowUpRight
          size={20}
          className="absolute bottom-4 right-4 text-[#d4af37]"
        />
      </div>

      <div className="p-6">
        <p className="text-blue-500 text-[10px] uppercase tracking-[0.2em] mb-2">
          Collection No. {String(diamond.id).padStart(3, '0')}
        </p>

        <h2 className="text-2xl font-serif mb-4">
          {diamond.carat} ct {diamond.shape}
        </h2>

        <div className="grid grid-cols-3 gap-2 border-y border-[#d4af37]/20 py-4 text-center">
          {[
            ['Color', diamond.color],
            ['Clarity', diamond.clarity],
            ['Cut', diamond.cut],
          ].map(([label, value]) => (
            <div key={label}>
              <p className="text-[10px] uppercase text-slate-500 dark:text-slate-400">
                {label}
              </p>
              <p className="text-sm font-semibold mt-1">{value}</p>
            </div>
          ))}
        </div>

        <p className="text-2xl font-serif text-blue-500 mt-5">
          ${diamond.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
}