import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import NeonButton from './NeonButton';
import { cn } from '../utils/cn';

const TaskInput = ({ onAdd }) => {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState('medium');

  const priorities = [
    { value: 'low', color: 'green', label: 'Low' },
    { value: 'medium', color: 'yellow', label: 'Med' },
    { value: 'high', color: 'pink', label: 'High' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd({ text: text.trim(), priority, completed: false });
    setText('');
  };

  return (
    <motion.div 
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2 }}
      className="glass-card p-6 mb-8 mt-8 max-w-3xl mx-auto relative z-10"
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="relative">
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a new neon task..."
            className="w-full bg-black/40 border border-[#00f3ff]/30 text-white px-4 py-3 rounded-lg outline-none focus:border-[#00f3ff] focus:shadow-[0_0_15px_rgba(0,243,255,0.3)] transition-all placeholder-white/40 font-medium"
          />
        </div>
        
        <div className="flex flex-wrap items-center justify-between gap-4 mt-2">
          <div className="flex gap-3">
            {priorities.map((p) => (
              <button
                key={p.value}
                type="button"
                onClick={() => setPriority(p.value)}
                className={cn(
                  'px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider transition-all border',
                  priority === p.value 
                    ? `bg-${p.color}-500/20 border-${p.color}-500 text-white neon-shadow-${p.color}` 
                    : 'border-white/10 text-white/50 hover:border-white/30 hover:text-white'
                )}
                style={{
                  borderColor: priority === p.value ? `var(--color-neon-${p.color})` : undefined,
                  color: priority === p.value ? '#fff' : undefined,
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          
          <NeonButton type="submit" color="cyan" className="flex items-center gap-2">
            <Plus size={18} />
            Add Task
          </NeonButton>
        </div>
      </form>
    </motion.div>
  );
};

export default TaskInput;
