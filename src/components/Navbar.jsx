import React from 'react';
import { Layers } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center"
    >
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-[#00f3ff]/20 to-[#b026ff]/20 neon-shadow-cyan">
          <Layers className="text-[#00f3ff]" size={24} />
        </div>
        <h1 className="text-2xl font-black tracking-widest uppercase neon-text-cyan">
          Neon<span className="text-white neon-text-purple">Task</span>
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        {/* We can add profile or settings icons here later */}
        <div className="w-8 h-8 rounded-full border border-white/20 bg-white/5 flex items-center justify-center backdrop-blur-md">
           <span className="text-xs font-bold text-[#b026ff]">UX</span>
        </div>
      </div>
    </motion.nav>
  );
};

export default Navbar;
