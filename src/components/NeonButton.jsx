import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../utils/cn';

const NeonButton = ({ children, onClick, color = 'cyan', className, type = 'button' }) => {
  const neonClasses = {
    cyan: 'neon-shadow-cyan text-white hover:text-[#00f3ff]',
    purple: 'neon-shadow-purple text-white hover:text-[#b026ff]',
    pink: 'neon-shadow-pink text-white hover:text-[#ff007f]',
    green: 'neon-shadow-green text-white hover:text-[#00ff66]',
    yellow: 'neon-shadow-yellow text-white hover:text-[#ffea00]',
  };

  return (
    <motion.button
      type={type}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        'relative px-6 py-2 rounded-full font-bold uppercase tracking-wider transition-colors duration-300',
        'glass-card overflow-hidden',
        neonClasses[color],
        className
      )}
    >
      <span className="relative z-10">{children}</span>
      <div className={cn(
        "absolute inset-0 opacity-20 hover:opacity-40 transition-opacity duration-300",
        {
          'bg-[#00f3ff]': color === 'cyan',
          'bg-[#b026ff]': color === 'purple',
          'bg-[#ff007f]': color === 'pink',
          'bg-[#00ff66]': color === 'green',
          'bg-[#ffea00]': color === 'yellow',
        }
      )} />
    </motion.button>
  );
};

export default NeonButton;
