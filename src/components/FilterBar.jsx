import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const FilterBar = ({ filter, setFilter }) => {
  const filters = ['all', 'pending', 'completed'];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="flex justify-center gap-4 mb-8 relative z-10"
    >
      <div className="glass-card p-1 flex gap-1">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "relative px-6 py-2 rounded-xl text-sm font-bold uppercase tracking-wider transition-all duration-300",
              filter === f ? "text-white" : "text-white/40 hover:text-white/80"
            )}
          >
            {filter === f && (
              <motion.div
                layoutId="active-filter"
                className="absolute inset-0 bg-[#00f3ff]/20 border border-[#00f3ff] rounded-xl neon-shadow-cyan"
                initial={false}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative z-10">{f}</span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default FilterBar;
