import { useState } from 'react';
import { motion } from 'motion/react';

interface FilterPillsProps {
  categories: string[];
  activeCategory: string;
  onChange: (category: string) => void;
}

export default function FilterPills({ categories, activeCategory, onChange }: FilterPillsProps) {
  return (
    <div className="flex flex-wrap gap-2 md:gap-3 justify-center mb-10 md:mb-14">
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`relative px-4 py-2 md:px-5 md:py-2.5 text-xs font-bold uppercase tracking-widest transition-colors duration-300 border ${
            activeCategory === cat
              ? 'text-white border-volt bg-volt/10'
              : 'text-concrete border-white/10 hover:border-white/30 hover:text-white'
          }`}
        >
          {activeCategory === cat && (
            <motion.div
              layoutId="activePill"
              className="absolute inset-0 border-2 border-volt bg-volt/10"
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            />
          )}
          <span className="relative z-10">{cat}</span>
        </button>
      ))}
    </div>
  );
}
